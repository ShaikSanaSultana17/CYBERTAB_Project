import "dotenv/config";
import express from "express";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { GoogleGenAI, Type, ThinkingLevel } from "@google/genai";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const GEMINI_MODEL = process.env.GEMINI_MODEL || "gemini-4-hydrogen";
const MODEL_CANDIDATES = Array.from(
  new Set(
    [
      GEMINI_MODEL,
      "gemini-3.1-flash-lite",
      "gemini-2.5-flash",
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
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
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

async function generateWithFallback(
  ai: GoogleGenAI,
  params: {
    contents: unknown;
    config: Record<string, unknown>;
  }
) {
  let lastError: unknown;

  for (const model of MODEL_CANDIDATES) {
    const supportsThinkingLevel =
      model.startsWith("gemini-3") || model.startsWith("gemini-4");

    const requestConfig = supportsThinkingLevel
      ? { ...params.config, thinkingConfig: { thinkingLevel: ThinkingLevel.LOW } }
      : { ...params.config };

    try {
      return await ai.models.generateContent({
        model,
        contents: params.contents as never,
        config: requestConfig as never,
      });
    } catch (err) {
      lastError = err;
      if (isModelNotFoundError(err)) {
        console.warn(`[CyberTab] Model "${model}" unavailable (404), trying fallback.`);
        continue;
      }
      throw err;
    }
  }

  throw lastError;
}

function parseModelJsonResponse(rawText: string | undefined): Record<string, unknown> | null {
  if (!rawText) return null;
  let cleaned = rawText.trim();
  if (cleaned.startsWith("```")) {
    cleaned = cleaned.replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/, "").trim();
  }
  try {
    const parsed = JSON.parse(cleaned);
    if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
      return parsed as Record<string, unknown>;
    }
    return null;
  } catch {
    return null;
  }
}

function formatApiError(err: unknown): { status: number; message: string; code?: string } {
  const errObj = err as { status?: number; code?: string; message?: string } | null;
  const rawMessage = err instanceof Error ? err.message : String(err);
  const httpStatus = typeof errObj?.status === "number" ? errObj.status : undefined;

  console.error("[CyberTab AI Error]", {
    status: httpStatus,
    message: rawMessage.slice(0, 400),
  });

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
    rawMessage.includes("RESOURCE_EXHAUSTED") ||
    rawMessage.includes("429")
  ) {
    return {
      status: 429,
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
        const cleanedBase64 = body.image.base64.replace(/^data:image\/[a-z]+;base64,/, "");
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

      const response = await generateWithFallback(ai, {
        contents: { parts },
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

      const parsed = parseModelJsonResponse(response.text);
      if (!parsed) {
        throw new Error("Empty response from AI model.");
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
3. Use short paragraphs or simple numbered steps so it is easy to read on a phone screen.
4. When a user says they have lost money, shared an OTP, or clicked a scam link, give immediate practical Indian emergency steps:
   - Call the National Cybercrime Helpline 1930 immediately.
   - Report at the official government portal cybercrime.gov.in.
   - Contact their bank immediately to freeze/block the card, UPI, or account.
   - Save screenshots, transaction IDs (UTR), and caller numbers.
5. Never promise or guarantee that any unknown website, caller, or message is 100% safe.
6. Do not ask users to share sensitive personal passwords, full card numbers, or OTPs with you.`;

      const response = await generateWithFallback(ai, {
        contents: formattedContents,
        config: {
          systemInstruction,
        },
      });

      const reply = (response.text ?? "").trim();
      if (!reply) {
        throw new Error("Empty reply from AI model.");
      }

      res.json({ reply });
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

  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`CyberTab server running on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start CyberTab server:", err);
  process.exit(1);
});
