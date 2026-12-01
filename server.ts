import "dotenv/config";
import express from "express";
import http from "http";
import path from "path";
import { fileURLToPath } from "url";
import { GoogleGenAI, Type, ThinkingLevel, type FunctionDeclaration } from "@google/genai";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function resolvePort(): number {
  const envPort = Number(process.env.PORT);
  if (Number.isInteger(envPort) && envPort > 0) return envPort;
  const portIdx = process.argv.indexOf("--port");
  if (portIdx !== -1 && process.argv[portIdx + 1]) {
    const argPort = Number(process.argv[portIdx + 1]);
    if (Number.isInteger(argPort) && argPort > 0) return argPort;
  }
  return 3000;
}

const PORT = resolvePort();
const GEMINI_MODEL = process.env.GEMINI_MODEL || "gemini-3.5-flash-lite";
const MODEL_CANDIDATES = Array.from(
  new Set(
    [
      GEMINI_MODEL,
      "gemini-3.5-flash-lite",
      "gemini-3.1-flash-lite",
      "gemini-3.8-flash",
      "gemini-4-hydrogen",
    ].filter((m): m is string => Boolean(m && m.trim()))
  )
);

const ALLOWED_LANGUAGES: Record<string, string> = {
  en: "English",
  hi: "Hindi (Devanagari script, simple everyday words)",
  te: "Telugu (Telugu script, simple everyday words)",
  ur: "Urdu (Urdu Nastaliq/Arabic script, simple everyday words)",
  ta: "Tamil (Tamil script, simple everyday words)",
  kn: "Kannada (Kannada script, simple everyday words)",
  bn: "Bengali (Bengali script, simple everyday words)",
  gu: "Gujarati (Gujarati script, simple everyday words)",
  mr: "Marathi (Devanagari script, simple everyday words)",
  ml: "Malayalam (Malayalam script, simple everyday words)",
  pa: "Punjabi (Gurmukhi script, simple everyday words)",
};

const ALLOWED_IMAGE_MIMES = new Set(["image/png", "image/jpeg", "image/webp"]);
const MAX_TEXT_LENGTH = 8000;
const MAX_IMAGE_BYTES = 5 * 1024 * 1024;
const MAX_CHAT_TURNS = 20;
const MAX_CHAT_MSG_LENGTH = 2000;

function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
    throw new Error("GEMINI_API_KEY_MISSING");
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      timeout: MODEL_ATTEMPT_TIMEOUT_MS,
      retryOptions: {
        attempts: 1,
      },
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

const unavailableModels = new Set<string>();
const rateLimitedUntil = new Map<string, number>();

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function isModelNotFoundError(err: unknown): boolean {
  const errObj = err as { status?: number; message?: string } | null;
  const msg = err instanceof Error ? err.message : String(err);
  return (
    errObj?.status === 404 ||
    msg.includes("NOT_FOUND") ||
    msg.includes("is not found")
  );
}

const MODEL_ATTEMPT_TIMEOUT_MS = 12_000;
const FALLBACK_TOTAL_BUDGET_MS = 45_000;
const MODEL_COOLDOWN_TRANSIENT_MS = 45_000;
const MODEL_COOLDOWN_QUOTA_MS = 90_000;

function extractResponseText(response: {
  text?: string;
  candidates?: Array<{ content?: { parts?: Array<{ text?: string; thought?: boolean }> } }>;
}): string {
  const direct = (response.text ?? "").trim();
  if (direct) return direct;
  const parts = response.candidates?.[0]?.content?.parts;
  if (!Array.isArray(parts)) return "";
  return parts
    .filter((p) => !p.thought && typeof p.text === "string")
    .map((p) => p.text ?? "")
    .join("")
    .trim();
}

function isRetryableBusyError(err: unknown): boolean {
  const errObj = err as { status?: number; code?: string; name?: string; message?: string } | null;
  const msg = err instanceof Error ? err.message : String(err);
  return (
    errObj?.status === 429 ||
    errObj?.status === 500 ||
    errObj?.status === 502 ||
    errObj?.status === 503 ||
    errObj?.status === 504 ||
    errObj?.name === "AbortError" ||
    errObj?.code === "ETIMEDOUT" ||
    errObj?.code === "ECONNRESET" ||
    msg.includes("RESOURCE_EXHAUSTED") ||
    msg.includes("UNAVAILABLE") ||
    msg.includes("MODEL_ATTEMPT_TIMEOUT") ||
    msg.includes("EMPTY_MODEL_RESPONSE") ||
    msg.includes("INVALID_MODEL_JSON") ||
    msg.includes("aborted") ||
    msg.includes("fetch failed") ||
    msg.includes("429") ||
    msg.includes("503")
  );
}

function runWithAbortTimeout<T>(
  task: (signal: AbortSignal) => Promise<T>,
  timeoutMs: number
): Promise<T> {
  const controller = new AbortController();
  return new Promise<T>((resolve, reject) => {
    const timer = setTimeout(() => {
      controller.abort();
      reject(new Error("MODEL_ATTEMPT_TIMEOUT"));
    }, timeoutMs);
    task(controller.signal).then(
      (val) => {
        clearTimeout(timer);
        resolve(val);
      },
      (err) => {
        clearTimeout(timer);
        reject(err);
      }
    );
  });
}

async function generateWithFallback(
  ai: GoogleGenAI,
  params: {
    contents: unknown;
    config: Record<string, unknown>;
    validate?: (text: string | undefined) => boolean;
    validateResponse?: (response: Awaited<ReturnType<GoogleGenAI["models"]["generateContent"]>>) => boolean;
  }
) {
  let lastError: unknown;
  const maxPasses = 3;
  const startedAt = Date.now();

  for (let pass = 0; pass < maxPasses; pass++) {
    if (pass > 0) {
      if (Date.now() - startedAt > FALLBACK_TOTAL_BUDGET_MS) break;
      const baseDelay = pass === 1 ? 1000 : 2200;
      const backoffMs = baseDelay + Math.floor(Math.random() * 350);
      await sleep(backoffMs);
    }

    const now = Date.now();
    const activeModels = MODEL_CANDIDATES.filter((m) => !unavailableModels.has(m));
    const readyFirst = [
      ...activeModels.filter((m) => (rateLimitedUntil.get(m) ?? 0) <= now),
      ...activeModels
        .filter((m) => (rateLimitedUntil.get(m) ?? 0) > now)
        .sort((a, b) => (rateLimitedUntil.get(a) ?? 0) - (rateLimitedUntil.get(b) ?? 0)),
    ];

    for (const model of readyFirst) {
      if (Date.now() - startedAt > FALLBACK_TOTAL_BUDGET_MS) break;

      const thinkingLevel = model.startsWith("gemini-4")
        ? ThinkingLevel.LOW
        : undefined;

      try {
        const result = await runWithAbortTimeout((abortSignal) => {
          const requestConfig = thinkingLevel
            ? {
                ...params.config,
                abortSignal,
                thinkingConfig: { thinkingLevel },
              }
            : {
                ...params.config,
                abortSignal,
              };

          return ai.models.generateContent({
            model,
            contents: params.contents as never,
            config: requestConfig as never,
          });
        }, MODEL_ATTEMPT_TIMEOUT_MS);

        if (params.validate && !params.validate(extractResponseText(result))) {
          throw new Error("INVALID_MODEL_JSON");
        }
        if (params.validateResponse && !params.validateResponse(result)) {
          throw new Error("EMPTY_MODEL_RESPONSE");
        }
        rateLimitedUntil.delete(model);
        return result;
      } catch (err) {
        lastError = err;
        const errObj = err as { status?: number; message?: string } | null;
        const msg = err instanceof Error ? err.message : String(err);
        if (isModelNotFoundError(err)) {
          unavailableModels.add(model);
          continue;
        }
        if (isRetryableBusyError(err)) {
          const isQuota =
            errObj?.status === 429 ||
            msg.includes("RESOURCE_EXHAUSTED") ||
            msg.includes("429");
          rateLimitedUntil.set(
            model,
            Date.now() + (isQuota ? MODEL_COOLDOWN_QUOTA_MS : MODEL_COOLDOWN_TRANSIENT_MS)
          );
          continue;
        }
        throw err;
      }
    }
  }

  throw lastError ?? new Error("MODEL_ATTEMPT_TIMEOUT");
}

// CyberTab AI Agent Tool Declarations & Safe Local Executors
const AGENT_TOOLS: FunctionDeclaration[] = [
  {
    name: "inspectUrlSafety",
    description:
      "Safely inspect a suspicious URL or domain string in memory (without opening or fetching it) to identify link shorteners, lookalike banking/government brands, IP-based links, or risky domain endings.",
    parameters: {
      type: Type.OBJECT,
      properties: {
        urlOrDomain: {
          type: Type.STRING,
          description: "The URL or website address mentioned by the user.",
        },
      },
      required: ["urlOrDomain"],
    },
  },
  {
    name: "checkScamPatternDatabase",
    description:
      "Match a user's incident text against common Indian cyber scam patterns (UPI PIN/QR traps, Digital Arrest/Police/CBI impersonation, fake KYC/electricity alerts, AnyDesk/TeamViewer remote access, or task/job deposit scams).",
    parameters: {
      type: Type.OBJECT,
      properties: {
        text: {
          type: Type.STRING,
          description: "The incident description or suspicious message text.",
        },
      },
      required: ["text"],
    },
  },
  {
    name: "getOfficialSupportChannels",
    description:
      "Retrieve verified Indian government cybercrime helplines, reporting portals, and bank escalation instructions.",
    parameters: {
      type: Type.OBJECT,
      properties: {
        hasFinancialLoss: {
          type: Type.BOOLEAN,
          description: "True if money was deducted or transferred.",
        },
      },
      required: ["hasFinancialLoss"],
    },
  },
  {
    name: "buildVictimActionChecklist",
    description:
      "Generate a prioritized, step-by-step protection checklist based on the exact risks the user encountered.",
    parameters: {
      type: Type.OBJECT,
      properties: {
        moneyLost: { type: Type.BOOLEAN, description: "Whether money was lost." },
        sharedOtpOrPin: { type: Type.BOOLEAN, description: "Whether an OTP, PIN, or CVV was shared." },
        installedRemoteApp: {
          type: Type.BOOLEAN,
          description: "Whether a screen-sharing app like AnyDesk or TeamViewer was installed.",
        },
        clickedUnknownLink: { type: Type.BOOLEAN, description: "Whether a suspicious link was tapped." },
      },
      required: ["moneyLost", "sharedOtpOrPin", "installedRemoteApp", "clickedUnknownLink"],
    },
  },
];

function runInspectUrlSafety(urlOrDomain: string) {
  const raw = (urlOrDomain || "").trim();
  const normalized = /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;
  const findings: string[] = [];
  let host = raw.toLowerCase();

  try {
    const parsed = new URL(normalized);
    host = parsed.hostname.toLowerCase();
    if (raw.toLowerCase().startsWith("http://")) {
      findings.push("Uses unencrypted http:// instead of secure https://.");
    }
  } catch {
    findings.push("The link format looks unusual or malformed.");
  }

  const shorteners = ["bit.ly", "tinyurl.com", "cutt.ly", "rb.gy", "t.co", "is.gd", "shorturl.at"];
  if (shorteners.some((s) => host === s || host.endsWith(`.${s}`))) {
    findings.push(`Uses link shortener (${host}) which hides the real destination website.`);
  }

  if (/^\d{1,3}(\.\d{1,3}){3}$/.test(host)) {
    findings.push("Uses a raw IP address instead of a real company or bank domain name.");
  }

  const riskyTlds = [".xyz", ".top", ".click", ".tk", ".buzz", ".monster", ".loan"];
  if (riskyTlds.some((tld) => host.endsWith(tld))) {
    findings.push("Uses an uncommon domain ending frequently seen in temporary scam pages.");
  }

  const indianBrands = ["sbi", "hdfc", "icici", "axis", "pnb", "yono", "paytm", "phonepe", "gpay", "kyc", "uidai", "aadhaar", "epfo", "incometax", "trai", "bescom", "electricity"];
  const officialGov = host.endsWith(".gov.in") || host.endsWith(".nic.in");
  const matchedBrand = indianBrands.find((b) => host.includes(b));
  if (matchedBrand && !officialGov) {
    findings.push(
      `Contains keyword "${matchedBrand}" inside domain "${host}" — verify carefully because official government sites end in .gov.in or .nic.in.`
    );
  }

  if (findings.length === 0) {
    findings.push(
      `No obvious shortener or IP trick spotted in "${host}", but never trust unfamiliar links without verifying on the official app.`
    );
  }

  return {
    inspectedHost: host,
    openedExternally: false,
    findings,
  };
}

function runCheckScamPatternDatabase(text: string) {
  const lower = (text || "").toLowerCase();
  const matchedPatterns: Array<{ pattern: string; risk: string; explanation: string }> = [];

  if (/(upi|pin|qr|collect|cashback|refund|gpay|phonepe|paytm)/i.test(lower)) {
    matchedPatterns.push({
      pattern: "UPI / QR Code Payment Trap",
      risk: "High Risk",
      explanation: "Scammers ask victims to scan a QR code or enter their UPI PIN pretending they are sending money, when entering a PIN always deducts money.",
    });
  }
  if (/(digital arrest|\bcbi\b|\bpolice\b|\bncb\b|customs|\btrai\b|\bed\b|fedex|parcel|skype|video call|aadhaar.*crime|money laundering)/i.test(lower)) {
    matchedPatterns.push({
      pattern: "Impersonation / 'Digital Arrest' Threat",
      risk: "High Risk",
      explanation: "Indian Police, CBI, Customs, and TRAI never conduct 'Digital Arrests' on video calls or demand money transfers for verification.",
    });
  }
  if (/(kyc|pan card|account.*block|suspend|disconnect|electricity|power.*cut|bill.*fail|2 hours|tonight)/i.test(lower)) {
    matchedPatterns.push({
      pattern: "Urgent KYC / Utility Disconnection Threat",
      risk: "High Risk",
      explanation: "Fake urgency messages threaten disconnection or account blocking tonight to pressure victims into clicking phishing links.",
    });
  }
  if (/(anydesk|teamviewer|quicksupport|rustdesk|screen.?shar|remote)/i.test(lower)) {
    matchedPatterns.push({
      pattern: "Remote Screen-Sharing Trap",
      risk: "High Risk",
      explanation: "Screen-sharing apps let strangers view OTPs, banking passwords, and control your phone remotely.",
    });
  }
  if (/(part.?time|work from home|youtube|telegram|like.*video|registration fee|deposit.*earn|task)/i.test(lower)) {
    matchedPatterns.push({
      pattern: "Fake Job / Prepaid Task Offer",
      risk: "High Risk",
      explanation: "Genuine employers never ask for upfront registration fees or deposits to unlock payouts.",
    });
  }

  return {
    matchesFound: matchedPatterns.length,
    matchedPatterns,
  };
}

function runGetOfficialSupportChannels(hasFinancialLoss: boolean) {
  return {
    helpline: "1930 (National Cybercrime Helpline — 24x7, toll-free across India)",
    officialPortal: "https://cybercrime.gov.in (National Cyber Crime Reporting Portal)",
    telecomFraudPortal: "https://sancharsaathi.gov.in (Chakshu — report scam calls/SMS)",
    rbiPortal: "https://sachet.rbi.org.in (Report unauthorized financial schemes)",
    goldenHourAdvice: hasFinancialLoss
      ? "Call 1930 immediately within the first 1 to 2 hours and contact your bank to freeze your card/UPI/account. Keep UTR transaction numbers ready."
      : "Even if no money was lost, report suspicious numbers/links on cybercrime.gov.in or Chakshu to protect others.",
  };
}

function runBuildVictimActionChecklist(args: {
  moneyLost?: boolean;
  sharedOtpOrPin?: boolean;
  installedRemoteApp?: boolean;
  clickedUnknownLink?: boolean;
}) {
  const steps: string[] = [];
  if (args.installedRemoteApp) {
    steps.push("Turn off mobile data and Wi-Fi on your phone immediately, then uninstall AnyDesk / TeamViewer / QuickSupport.");
  }
  if (args.sharedOtpOrPin || args.moneyLost) {
    steps.push("Call your bank's official customer care immediately to block your debit/credit card, UPI ID, and netbanking.");
  }
  if (args.moneyLost) {
    steps.push("Call the National Cybercrime Helpline 1930 right away with your UPI Transaction ID (UTR), amount, and time.");
    steps.push("File a written complaint on https://cybercrime.gov.in and download/save the acknowledgement number.");
  }
  if (args.clickedUnknownLink) {
    steps.push("Do not enter any banking passwords or OTPs on the webpage; close the browser tab and clear browser history.");
  }
  steps.push("Take screenshots of messages, caller phone numbers, and transaction alerts, and inform a trusted family member.");
  return { prioritizedChecklist: steps };
}

function executeAgentTool(
  name: string,
  args: Record<string, unknown>
): {
  label: string;
  summary: string;
  meta?: { host?: string; count?: number };
  output: Record<string, unknown>;
} {
  switch (name) {
    case "inspectUrlSafety": {
      const target = String(args.urlOrDomain ?? "");
      const output = runInspectUrlSafety(target);
      return {
        label: "Inspected Link Safely",
        summary: `Checked "${output.inspectedHost}" in memory (link not opened): ${output.findings[0]}`,
        meta: { host: output.inspectedHost },
        output,
      };
    }
    case "checkScamPatternDatabase": {
      const output = runCheckScamPatternDatabase(String(args.text ?? ""));
      const summary =
        output.matchesFound > 0
          ? `Matched ${output.matchesFound} known scam pattern(s): ${output.matchedPatterns.map((p) => p.pattern).join(", ")}.`
          : "No exact keyword signature matched; evaluating context with AI reasoning.";
      return {
        label: "Checked Indian Scam Patterns",
        summary,
        meta: { count: output.matchesFound },
        output,
      };
    }
    case "getOfficialSupportChannels": {
      const output = runGetOfficialSupportChannels(Boolean(args.hasFinancialLoss));
      return {
        label: "Verified Official Helplines",
        summary: "Retrieved National Helpline 1930, cybercrime.gov.in, and bank freeze instructions.",
        output,
      };
    }
    case "buildVictimActionChecklist": {
      const output = runBuildVictimActionChecklist({
        moneyLost: Boolean(args.moneyLost),
        sharedOtpOrPin: Boolean(args.sharedOtpOrPin),
        installedRemoteApp: Boolean(args.installedRemoteApp),
        clickedUnknownLink: Boolean(args.clickedUnknownLink),
      });
      return {
        label: "Built Tailored Protection Checklist",
        summary: `Prepared ${output.prioritizedChecklist.length} prioritized safety steps for this incident.`,
        meta: { count: output.prioritizedChecklist.length },
        output,
      };
    }
    default:
      return {
        label: "Tool Check",
        summary: "Checked safety guidance.",
        output: { status: "unknown_tool" },
      };
  }
}

function parseModelJsonResponse(rawText: string | undefined): Record<string, unknown> | null {
  if (!rawText) return null;
  let cleaned = rawText.trim();
  if (cleaned.startsWith("```")) {
    cleaned = cleaned.replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/, "").trim();
  }
  const tryParseObject = (candidate: string): Record<string, unknown> | null => {
    try {
      const parsed = JSON.parse(candidate);
      if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
        return parsed as Record<string, unknown>;
      }
      return null;
    } catch {
      return null;
    }
  };

  const direct = tryParseObject(cleaned);
  if (direct) return direct;

  const firstBrace = cleaned.indexOf("{");
  const lastBrace = cleaned.lastIndexOf("}");
  if (firstBrace !== -1 && lastBrace > firstBrace) {
    return tryParseObject(cleaned.slice(firstBrace, lastBrace + 1));
  }
  return null;
}

function formatApiError(err: unknown): { status: number; message: string; code?: string } {
  const errObj = err as { status?: number; code?: string; message?: string } | null;
  const rawMessage = err instanceof Error ? err.message : String(err);
  const httpStatus = typeof errObj?.status === "number" ? errObj.status : undefined;

  if (isRetryableBusyError(err)) {
    console.warn("[CyberTab AI Busy]", {
      status: httpStatus ?? 503,
      message: rawMessage.slice(0, 200),
    });
  } else {
    console.error("[CyberTab AI Error]", {
      status: httpStatus,
      message: rawMessage.slice(0, 400),
    });
  }

  if (rawMessage === "GEMINI_API_KEY_MISSING") {
    return {
      status: 503,
      code: "GEMINI_API_KEY_MISSING",
      message:
        "AI service is not configured yet. Please check your Gemini API key in Settings > Secrets.",
    };
  }

  if (
    httpStatus === 403 ||
    rawMessage.includes("API_KEY_INVALID") ||
    rawMessage.includes("API key not valid") ||
    rawMessage.includes("PERMISSION_DENIED") ||
    rawMessage.includes("403")
  ) {
    return {
      status: 502,
      code: "API_KEY_INVALID",
      message:
        "The AI service could not verify the API key. Please check Settings > Secrets.",
    };
  }

  if (
    httpStatus === 404 ||
    rawMessage.includes("NOT_FOUND") ||
    rawMessage.includes("is not found")
  ) {
    return {
      status: 502,
      code: "MODEL_NOT_FOUND",
      message:
        "The configured AI model is unavailable right now. Please try again shortly.",
    };
  }

  if (
    httpStatus === 429 ||
    httpStatus === 503 ||
    httpStatus === 504 ||
    rawMessage.includes("RESOURCE_EXHAUSTED") ||
    rawMessage.includes("MODEL_ATTEMPT_TIMEOUT") ||
    rawMessage.includes("EMPTY_MODEL_RESPONSE") ||
    rawMessage.includes("INVALID_MODEL_JSON") ||
    rawMessage.includes("429")
  ) {
    return {
      status: 503,
      code: "RATE_LIMITED",
      message:
        "The AI service is temporarily busy. Please wait a few moments and try again.",
    };
  }

  if (httpStatus === 400 || rawMessage.includes("INVALID_ARGUMENT")) {
    return {
      status: 400,
      code: "INVALID_ARGUMENT",
      message:
        "The AI request could not be processed with the current parameters. Please try again.",
    };
  }

  return {
    status: 500,
    code: "INTERNAL_ERROR",
    message:
      "We could not complete the AI request right now. Please try again in a moment.",
  };
}

async function startServer() {
  const app = express();
  app.disable("x-powered-by");

  app.use((_req, res, next) => {
    res.setHeader("X-Content-Type-Options", "nosniff");
    res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
    next();
  });

  app.use(express.json({ limit: "8mb" }));

  app.get("/api/health", (_req, res) => {
    res.json({ status: "ok" });
  });

  app.post("/api/analyze-scam", async (req, res) => {
    try {
      const body = req.body ?? {};
      const langCode =
        typeof body.language === "string" && body.language in ALLOWED_LANGUAGES
          ? body.language
          : "en";
      const languageName = ALLOWED_LANGUAGES[langCode];

      const rawText = typeof body.text === "string" ? body.text.trim() : "";
      if (rawText.length > MAX_TEXT_LENGTH) {
        res.status(400).json({
          error: `Submitted text is too long. Please keep it under ${MAX_TEXT_LENGTH} characters.`,
        });
        return;
      }

      let validImage: { base64: string; mimeType: string } | null = null;
      if (body.image != null) {
        if (
          typeof body.image !== "object" ||
          typeof body.image.mimeType !== "string" ||
          typeof body.image.base64 !== "string"
        ) {
          res.status(400).json({ error: "Invalid image payload format." });
          return;
        }
        if (!ALLOWED_IMAGE_MIMES.has(body.image.mimeType)) {
          res.status(400).json({
            error: "Unsupported image format. Please upload a PNG, JPG, or WEBP screenshot.",
          });
          return;
        }
        const cleanedBase64 = body.image.base64
          .replace(/^data:image\/[a-z0-9.+-]+;base64,/i, "")
          .replace(/\s+/g, "");
        if (!/^[A-Za-z0-9+/=]+$/.test(cleanedBase64)) {
          res.status(400).json({ error: "Invalid image encoding." });
          return;
        }
        const decodedBytes = Buffer.byteLength(cleanedBase64, "base64");
        if (decodedBytes === 0 || decodedBytes > MAX_IMAGE_BYTES) {
          res.status(400).json({
            error: "Screenshot must be under 5 MB in size.",
          });
          return;
        }
        validImage = {
          base64: cleanedBase64,
          mimeType: body.image.mimeType,
        };
      }

      if (!rawText && !validImage) {
        res.status(400).json({
          error: "Please paste a suspicious message, URL, or upload a screenshot before analyzing.",
        });
        return;
      }

      const ai = getGeminiClient();

      const parts: Array<{ text: string } | { inlineData: { mimeType: string; data: string } }> = [];
      if (validImage) {
        parts.push({
          inlineData: {
            mimeType: validImage.mimeType,
            data: validImage.base64,
          },
        });
      }

      const promptText = rawText
        ? `Analyze the following message, URL, or text (and attached screenshot if present) for potential online scam indicators targeting Indian citizens:\n\n"""\n${rawText}\n"""`
        : "Analyze the attached screenshot carefully for potential online scam, phishing, UPI fraud, fake KYC, or impersonation indicators targeting Indian citizens.";

      parts.push({ text: promptText });

      const systemInstruction = `You are CyberTab's Scam Detection Analyst helping citizens in India, especially adults aged 50-60 who may be unfamiliar with technical jargon.

STRICT RULES:
1. Respond ENTIRELY in ${languageName}, EXCEPT the "riskLevel" field which MUST be strictly one of the exact English enum values: "High Risk", "Suspicious", or "Low Risk".
2. Use simple, warm, clear, jargon-free language. Explain technical tricks (like fake links, screen-sharing, or UPI collect requests) in plain everyday terms.
3. NEVER claim that any website, message, phone number, or screenshot is "completely safe", "100% safe", or "guaranteed safe". Even when returning "Low Risk", explicitly note that no obvious scam pattern was spotted in the text/image alone, and advise verifying independently through official bank apps or helplines.
4. Do NOT invent details that were not in the user's message or screenshot.
5. Keep warningSigns to 2-5 concise, easy-to-read points and safetyRecommendations to 3-5 practical steps (such as calling 1930 or checking official bank apps if fraud is suspected).
6. In disclaimerNote, clearly state in ${languageName} that AI analysis is for awareness and guidance only and cannot guarantee safety.`;

      let parsedResult: Record<string, unknown> | null = null;
      const response = await generateWithFallback(ai, {
        contents: { parts },
        validate: (text) => {
          parsedResult = parseModelJsonResponse(text);
          return parsedResult !== null;
        },
        config: {
          systemInstruction,
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              riskLevel: {
                type: Type.STRING,
                enum: ["High Risk", "Suspicious", "Low Risk"],
                description: "Risk classification: High Risk, Suspicious, or Low Risk.",
              },
              scamCategory: {
                type: Type.STRING,
                description: "Short plain-language scam category in the requested language.",
              },
              summary: {
                type: Type.STRING,
                description: "2-3 simple sentences summarizing what this message or image appears to be.",
              },
              warningSigns: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: "Simple list of red flags or observations in plain language.",
              },
              safetyRecommendations: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: "Practical, step-by-step safety recommendations.",
              },
              disclaimerNote: {
                type: Type.STRING,
                description: "Clear note that AI results are guidance only and never a guarantee of safety.",
              },
            },
            required: [
              "riskLevel",
              "scamCategory",
              "summary",
              "warningSigns",
              "safetyRecommendations",
              "disclaimerNote",
            ],
          },
        },
      });

      const parsed = parsedResult ?? parseModelJsonResponse(extractResponseText(response));
      if (!parsed) {
        throw new Error("INVALID_MODEL_JSON");
      }

      const allowedRisks = new Set(["High Risk", "Suspicious", "Low Risk"]);
      const riskLevel =
        typeof parsed.riskLevel === "string" && allowedRisks.has(parsed.riskLevel)
          ? parsed.riskLevel
          : "Suspicious";

      res.json({
        riskLevel,
        scamCategory: String(parsed.scamCategory ?? ""),
        summary: String(parsed.summary ?? ""),
        warningSigns: Array.isArray(parsed.warningSigns)
          ? parsed.warningSigns.map(String).slice(0, 6)
          : [],
        safetyRecommendations: Array.isArray(parsed.safetyRecommendations)
          ? parsed.safetyRecommendations.map(String).slice(0, 6)
          : [],
        disclaimerNote: String(parsed.disclaimerNote ?? ""),
      });
    } catch (err) {
      const formatted = formatApiError(err);
      res.status(formatted.status).json({ error: formatted.message });
    }
  });

  app.post("/api/chat", async (req, res) => {
    try {
      const body = req.body ?? {};
      const langCode =
        typeof body.language === "string" && body.language in ALLOWED_LANGUAGES
          ? body.language
          : "en";
      const languageName = ALLOWED_LANGUAGES[langCode];

      if (!Array.isArray(body.messages) || body.messages.length === 0) {
        res.status(400).json({ error: "Please enter a question to chat." });
        return;
      }

      const trimmedMessages = body.messages.slice(-MAX_CHAT_TURNS);
      const formattedContents: Array<{ role: "user" | "model"; parts: Array<{ text: string }> }> = [];

      for (const item of trimmedMessages) {
        if (
          !item ||
          (item.role !== "user" && item.role !== "assistant") ||
          typeof item.content !== "string"
        ) {
          res.status(400).json({ error: "Invalid chat message format." });
          return;
        }
        const text = item.content.trim();
        if (!text) continue;
        if (text.length > MAX_CHAT_MSG_LENGTH) {
          res.status(400).json({
            error: `Message is too long. Please keep each question under ${MAX_CHAT_MSG_LENGTH} characters.`,
          });
          return;
        }
        formattedContents.push({
          role: item.role === "assistant" ? "model" : "user",
          parts: [{ text }],
        });
      }

      if (
        formattedContents.length === 0 ||
        formattedContents[formattedContents.length - 1].role !== "user"
      ) {
        res.status(400).json({ error: "Please enter a question to send." });
        return;
      }

      const ai = getGeminiClient();

      const systemInstruction = `You are the CyberTab AI Cyber Safety Assistant, helping citizens in India—especially older adults aged 50-60 and first-time internet users—stay safe from online scams.

GUIDELINES:
1. Reply ENTIRELY in ${languageName}.
2. Keep explanations calm, respectful, reassuring, and easy to understand. Avoid complicated technical words; if you mention something like UPI PIN, OTP, or phishing, explain it in one simple everyday sentence.
3. Use short paragraphs or simple numbered steps in plain text (do NOT use markdown formatting like **, ###, or [text](url)) so it is easy to read on a phone screen.
4. When a user says they have lost money, shared an OTP, or clicked a scam link, give immediate practical Indian emergency steps:
   - Call the National Cybercrime Helpline 1930 immediately.
   - Report at the official government portal cybercrime.gov.in.
   - Contact their bank immediately to freeze/block the card, UPI, or account.
   - Save screenshots, transaction IDs (UTR), and caller numbers.
5. Never promise or guarantee that any unknown website, caller, or message is 100% safe.
6. Do not ask users to share sensitive personal passwords, full card numbers, or OTPs with you.`;

      const response = await generateWithFallback(ai, {
        contents: formattedContents,
        validateResponse: (resObj) => extractResponseText(resObj).length > 0,
        config: {
          systemInstruction,
        },
      });

      const reply = extractResponseText(response);
      if (!reply) {
        throw new Error("EMPTY_MODEL_RESPONSE");
      }

      res.json({ reply });
    } catch (err) {
      const formatted = formatApiError(err);
      res.status(formatted.status).json({ error: formatted.message });
    }
  });

  app.post("/api/agent", async (req, res) => {
    try {
      const body = req.body ?? {};
      const langCode =
        typeof body.language === "string" && body.language in ALLOWED_LANGUAGES
          ? body.language
          : "en";
      const languageName = ALLOWED_LANGUAGES[langCode];

      const situation = typeof body.situation === "string" ? body.situation.trim() : "";
      if (!situation) {
        res.status(400).json({ error: "Please describe what happened so the AI Agent can investigate." });
        return;
      }
      if (situation.length > MAX_CHAT_MSG_LENGTH) {
        res.status(400).json({
          error: `Description is too long. Please keep it under ${MAX_CHAT_MSG_LENGTH} characters.`,
        });
        return;
      }

      const flags = typeof body.flags === "object" && body.flags !== null ? body.flags : {};
      const moneyLost = Boolean(flags.moneyLost);
      const sharedOtpOrPin = Boolean(flags.sharedOtpOrPin);
      const installedRemoteApp = Boolean(flags.installedRemoteApp);
      const clickedUnknownLink = Boolean(flags.clickedUnknownLink);

      const ai = getGeminiClient();

      const agentPrompt = `User situation:
"""
${situation}
"""

Reported incident flags:
- Money already deducted/lost: ${moneyLost}
- Shared OTP, UPI PIN, or card details: ${sharedOtpOrPin}
- Installed remote screen-sharing app (AnyDesk/TeamViewer/etc.): ${installedRemoteApp}
- Clicked an unknown link: ${clickedUnknownLink}`;

      const systemInstruction = `You are the CyberTab AI Safety Investigation Agent helping Indian citizens (especially adults aged 50-60).

YOUR AGENT WORKFLOW:
1. On your first step, call ALL relevant tools together in a single batch:
   - Always call checkScamPatternDatabase on the user's situation text.
   - If any URL, website, or domain appears in the text, call inspectUrlSafety (never suggest opening the link).
   - Call buildVictimActionChecklist with the reported flags (or inferred risks from the text).
   - If money was lost, OTP was shared, or urgent reporting is needed, call getOfficialSupportChannels.
2. After receiving tool results, immediately provide a calm, clear, beginner-friendly final response ENTIRELY in ${languageName}.
3. Format the response in plain text with short headings and numbered steps (do NOT use markdown symbols like **, ###, or [text](url)). Never invent facts, and never claim any unknown link/message is 100% safe.`;

      const contents: Array<Record<string, unknown>> = [
        { role: "user", parts: [{ text: agentPrompt }] },
      ];
      const executedSteps: Array<{
        tool: string;
        label: string;
        summary: string;
        meta?: { host?: string; count?: number };
      }> = [];

      let finalReply = "";
      const maxTurns = 3;

      for (let turn = 0; turn < maxTurns; turn++) {
        const isFinalTurn = turn === maxTurns - 1 || (turn >= 1 && executedSteps.length > 0);
        const response = await generateWithFallback(ai, {
          contents,
          validateResponse: (resObj) => {
            if (isFinalTurn) {
              return extractResponseText(resObj).length > 0;
            }
            return (
              Boolean(resObj.functionCalls && resObj.functionCalls.length > 0) ||
              extractResponseText(resObj).length > 0
            );
          },
          config: isFinalTurn
            ? { systemInstruction }
            : {
                systemInstruction,
                tools: [{ functionDeclarations: AGENT_TOOLS }],
              },
        });

        const functionCalls = response.functionCalls;
        const modelContent = response.candidates?.[0]?.content;

        if (!functionCalls || functionCalls.length === 0 || isFinalTurn) {
          finalReply = extractResponseText(response);
          break;
        }

        if (modelContent) {
          contents.push(modelContent as Record<string, unknown>);
        }

        const functionResponses: Array<Record<string, unknown>> = [];
        for (const call of functionCalls) {
          const toolName = call.name ?? "";
          const toolArgs = (call.args ?? {}) as Record<string, unknown>;
          const executed = executeAgentTool(toolName, toolArgs);
          executedSteps.push({
            tool: toolName,
            label: executed.label,
            summary: executed.summary,
            ...(executed.meta ? { meta: executed.meta } : {}),
          });
          functionResponses.push({
            functionResponse: {
              id: call.id,
              name: toolName,
              response: executed.output,
            },
          });
        }

        contents.push({
          role: "user",
          parts: functionResponses,
        });
      }

      if (!finalReply) {
        throw new Error("EMPTY_MODEL_RESPONSE");
      }

      // Ensure deterministic safety checks run if the model answered directly on turn 0
      if (executedSteps.length === 0) {
        const patternCheck = executeAgentTool("checkScamPatternDatabase", { text: situation });
        executedSteps.push({
          tool: "checkScamPatternDatabase",
          label: patternCheck.label,
          summary: patternCheck.summary,
          ...(patternCheck.meta ? { meta: patternCheck.meta } : {}),
        });
        const urlMatch = situation.match(/(?:https?:\/\/)?(?:www\.)?[a-z0-9-]+(?:\.[a-z0-9-]+)+(?:\/[^\s]*)?/i);
        if (urlMatch?.[0]) {
          const urlCheck = executeAgentTool("inspectUrlSafety", { urlOrDomain: urlMatch[0] });
          executedSteps.push({
            tool: "inspectUrlSafety",
            label: urlCheck.label,
            summary: urlCheck.summary,
            ...(urlCheck.meta ? { meta: urlCheck.meta } : {}),
          });
        }
        const checklist = executeAgentTool("buildVictimActionChecklist", {
          moneyLost,
          sharedOtpOrPin,
          installedRemoteApp,
          clickedUnknownLink,
        });
        executedSteps.push({
          tool: "buildVictimActionChecklist",
          label: checklist.label,
          summary: checklist.summary,
          ...(checklist.meta ? { meta: checklist.meta } : {}),
        });
      }

      const urgencyLevel =
        moneyLost || sharedOtpOrPin || installedRemoteApp
          ? "Immediate Action"
          : clickedUnknownLink || executedSteps.some((s) => s.tool === "checkScamPatternDatabase")
          ? "Caution"
          : "Guidance";

      res.json({
        reply: finalReply,
        steps: executedSteps,
        urgencyLevel,
      });
    } catch (err) {
      const formatted = formatApiError(err);
      res.status(formatted.status).json({ error: formatted.message });
    }
  });

  // 404 handler for unknown /api routes
  app.use("/api", (_req, res) => {
    res.status(404).json({ error: "Endpoint not found." });
  });

  // Error-handling middleware for /api paths
  app.use((err: unknown, req: express.Request, res: express.Response, next: express.NextFunction) => {
    if (req.path.startsWith("/api")) {
      const errorObj = err as { type?: string; message?: string } | null;
      if (errorObj?.type === "entity.too.large") {
        res.status(413).json({ error: "Request payload is too large." });
        return;
      }
      if (errorObj?.type === "entity.parse.failed") {
        res.status(400).json({ error: "Invalid JSON in request body." });
        return;
      }
      res.status(500).json({
        error: "An unexpected error occurred while processing your request. Please try again.",
      });
      return;
    }
    next(err);
  });

  const httpServer = http.createServer(app);

  if (process.env.NODE_ENV !== "production") {
    let vitePromise: Promise<
      Awaited<ReturnType<(typeof import("vite"))["createServer"]>>
    > | null = null;

    const getVite = () => {
      if (!vitePromise) {
        vitePromise = import("vite").then(({ createServer }) =>
          createServer({
            plugins: [
              {
                name: "cybertab-disable-hmr-websocket",
                enforce: "post",
                transform(code, id) {
                  if (id.replace(/\\/g, "/").endsWith("/vite/dist/client/client.mjs")) {
                    const patched = code
                      .replace(
                        "transport.connect(createHMRHandler(handleMessage));",
                        "/* HMR WebSocket connection disabled */"
                      )
                      .replace(
                        "setupForwardConsoleHandler(transport, forwardConsole);",
                        "/* Forward console transport disabled */"
                      );
                    return { code: patched, map: null };
                  }
                },
              },
            ],
            server: {
              middlewareMode: true,
              hmr: false,
              ws: false,
              watch: null,
            },
            appType: "spa",
          })
        );
      }
      return vitePromise;
    };

    // Warm up Vite in the background so port 3000 binds immediately without timing out
    void getVite().catch((err) => {
      console.error("Failed to initialize Vite dev middleware:", err);
    });

    app.use(async (req, res, next) => {
      try {
        const vite = await getVite();
        vite.middlewares(req, res, next);
      } catch (err) {
        next(err);
      }
    });
  } else {
    const distPath = path.resolve(__dirname, "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  await new Promise<void>((resolve, reject) => {
    httpServer.once("error", reject);
    httpServer.listen(PORT, "0.0.0.0", () => {
      console.log(`CyberTab server running on http://localhost:${PORT}`);
      resolve();
    });
  });
}

startServer().catch((err) => {
  console.error("Failed to start CyberTab server:", err);
  process.exit(1);
});
