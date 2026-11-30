import {
  AlertOctagon,
  AlertTriangle,
  FilePlus2,
  ImagePlus,
  Info,
  Loader2,
  ShieldAlert,
  ShieldCheck,
  Trash2,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { TranslationPack } from "../i18n/translations";
import type {
  EvidenceSnapshot,
  LanguageCode,
  RiskLevel,
  ScamAnalysisResult,
} from "../types/cybertab";
import { ApiResponseError, readApiResponse } from "../utils/apiClient";
import { ComplaintGenerator } from "./ComplaintGenerator";

interface ScamDetectorProps {
  t: TranslationPack;
  language: LanguageCode;
  isRtl: boolean;
}

interface ImagePayload {
  base64: string;
  mimeType: string;
  fileName: string;
}

const ALLOWED_IMAGE_TYPES = new Set(["image/png", "image/jpeg", "image/webp"]);
const MAX_IMAGE_SIZE_BYTES = 5 * 1024 * 1024;
const TARGET_COMPRESSED_BASE64_CHARS = 450_000;

async function optimizeScreenshotDataUrl(
  dataUrl: string,
  originalMime: string
): Promise<{ dataUrl: string; base64: string; mimeType: string }> {
  const originalBase64 = dataUrl.split(",")[1] ?? "";
  if (originalBase64.length <= TARGET_COMPRESSED_BASE64_CHARS) {
    return { dataUrl, base64: originalBase64, mimeType: originalMime };
  }

  return await new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      try {
        const maxSide = 1400;
        const scale = Math.min(1, maxSide / Math.max(img.width || 1, img.height || 1));
        const width = Math.max(1, Math.round(img.width * scale));
        const height = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          resolve({ dataUrl, base64: originalBase64, mimeType: originalMime });
          return;
        }
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, width, height);
        ctx.drawImage(img, 0, 0, width, height);
        const compressedUrl = canvas.toDataURL("image/jpeg", 0.84);
        const compressedBase64 = compressedUrl.split(",")[1] ?? "";
        if (compressedBase64 && compressedBase64.length < originalBase64.length) {
          resolve({
            dataUrl: compressedUrl,
            base64: compressedBase64,
            mimeType: "image/jpeg",
          });
        } else {
          resolve({ dataUrl, base64: originalBase64, mimeType: originalMime });
        }
      } catch {
        resolve({ dataUrl, base64: originalBase64, mimeType: originalMime });
      }
    };
    img.onerror = () => {
      resolve({ dataUrl, base64: originalBase64, mimeType: originalMime });
    };
    img.src = dataUrl;
  });
}

function getRiskVisuals(riskLevel: RiskLevel) {
  if (riskLevel === "High Risk") {
    return {
      container: "border-red-300 bg-red-50 text-red-950",
      headingText: "text-red-900",
      Icon: AlertOctagon,
    };
  }
  if (riskLevel === "Suspicious") {
    return {
      container: "border-amber-300 bg-amber-50 text-amber-950",
      headingText: "text-amber-900",
      Icon: AlertTriangle,
    };
  }
  return {
    container: "border-cyan-300 bg-cyan-50 text-blue-950",
    headingText: "text-cyan-900",
    Icon: ShieldCheck,
  };
}

function formatLocalizedTimestamp(lang: LanguageCode): string {
  try {
    return new Date().toLocaleString(lang === "en" ? "en-IN" : `${lang}-IN`);
  } catch {
    return new Date().toLocaleString("en-IN");
  }
}

export function ScamDetector({ t, language, isRtl }: ScamDetectorProps) {
  const d = t.detector;
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [inputText, setInputText] = useState("");
  const [imagePreviewUrl, setImagePreviewUrl] = useState<string | null>(null);
  const [imagePayload, setImagePayload] = useState<ImagePayload | null>(null);

  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<ScamAnalysisResult | null>(null);
  const [evidenceSnapshot, setEvidenceSnapshot] = useState<EvidenceSnapshot | null>(
    null
  );
  const [showComplaintForm, setShowComplaintForm] = useState(false);

  const prevLanguageRef = useRef<LanguageCode>(language);
  const hasSubmittedRef = useRef<boolean>(false);
  const lastSubmittedRef = useRef<{ text: string; image: ImagePayload | null } | null>(
    null
  );
  const latestInputRef = useRef<{ text: string; image: ImagePayload | null }>({
    text: "",
    image: null,
  });
  const abortControllerRef = useRef<AbortController | null>(null);

  latestInputRef.current = {
    text: inputText.trim(),
    image: imagePayload,
  };

  const runScamAnalysis = async (
    textValue: string,
    imageValue: ImagePayload | null,
    targetLanguage: LanguageCode
  ) => {
    abortControllerRef.current?.abort();
    const controller = new AbortController();
    abortControllerRef.current = controller;

    setError(null);
    setResult(null);
    setEvidenceSnapshot(null);
    setShowComplaintForm(false);
    setIsAnalyzing(true);

    const requestBody = JSON.stringify({
      text: textValue,
      image: imageValue
        ? {
            base64: imageValue.base64,
            mimeType: imageValue.mimeType,
          }
        : null,
      language: targetLanguage,
    });

    const maxClientAttempts = 2;

    try {
      for (let attempt = 0; attempt < maxClientAttempts; attempt++) {
        if (controller.signal.aborted || abortControllerRef.current !== controller) {
          return;
        }

        if (attempt > 0) {
          await new Promise<void>((resolve) => {
            const timer = setTimeout(resolve, 900);
            controller.signal.addEventListener(
              "abort",
              () => {
                clearTimeout(timer);
                resolve();
              },
              { once: true }
            );
          });
          if (controller.signal.aborted || abortControllerRef.current !== controller) {
            return;
          }
        }

        try {
          const response = await fetch("/api/analyze-scam", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            signal: controller.signal,
            body: requestBody,
          });

          const analysis = await readApiResponse<ScamAnalysisResult>(
            response,
            "Unable to analyze the message right now. Please try again in a moment."
          );

          if (controller.signal.aborted || abortControllerRef.current !== controller) {
            return;
          }

          setResult(analysis);
          setEvidenceSnapshot({
            submittedText: textValue,
            imageFileName: imageValue?.fileName ?? null,
            analyzedAt: formatLocalizedTimestamp(targetLanguage),
            riskLevel: analysis.riskLevel,
            scamCategory: analysis.scamCategory,
          });
          return;
        } catch (attemptErr) {
          if (
            controller.signal.aborted ||
            (attemptErr instanceof DOMException && attemptErr.name === "AbortError")
          ) {
            return;
          }

          const isLastAttempt = attempt === maxClientAttempts - 1;
          const isTransientGateway =
            attemptErr instanceof ApiResponseError
              ? (!attemptErr.isJson && attemptErr.status !== 413) ||
                attemptErr.status >= 500 ||
                attemptErr.status === 429
              : attemptErr instanceof TypeError;

          if (!isLastAttempt && isTransientGateway) {
            continue;
          }

          if (attemptErr instanceof ApiResponseError && attemptErr.status === 413) {
            throw new Error(d.validationFileSize);
          }

          throw attemptErr;
        }
      }
    } catch (err) {
      if (
        controller.signal.aborted ||
        (err instanceof DOMException && err.name === "AbortError")
      ) {
        return;
      }
      if (abortControllerRef.current !== controller) {
        return;
      }
      setError(
        err instanceof Error
          ? err.message
          : "Network error while checking the message. Please try again."
      );
    } finally {
      if (abortControllerRef.current === controller) {
        setIsAnalyzing(false);
      }
    }
  };

  useEffect(() => {
    return () => {
      abortControllerRef.current?.abort();
    };
  }, []);

  useEffect(() => {
    if (prevLanguageRef.current === language) {
      return;
    }
    prevLanguageRef.current = language;

    // Immediately clear stale output/errors so old-language results never linger
    abortControllerRef.current?.abort();
    setResult(null);
    setEvidenceSnapshot(null);
    setError(null);
    setShowComplaintForm(false);

    if (!hasSubmittedRef.current) {
      setIsAnalyzing(false);
      return;
    }

    const current = latestInputRef.current;
    const toRun =
      current.text || current.image ? current : lastSubmittedRef.current;

    if (toRun && (toRun.text || toRun.image)) {
      lastSubmittedRef.current = toRun;
      void runScamAnalysis(toRun.text, toRun.image, language);
    } else {
      setIsAnalyzing(false);
    }
  }, [language]);

  const handleFileSelected = (file: File | undefined) => {
    if (!file) return;
    setError(null);

    if (!ALLOWED_IMAGE_TYPES.has(file.type)) {
      setError(d.validationFileType);
      return;
    }
    if (file.size > MAX_IMAGE_SIZE_BYTES) {
      setError(d.validationFileSize);
      return;
    }

    const reader = new FileReader();
    reader.onload = async () => {
      const rawDataUrl = typeof reader.result === "string" ? reader.result : "";
      if (!rawDataUrl) {
        setError(d.validationFileType);
        return;
      }
      const optimized = await optimizeScreenshotDataUrl(rawDataUrl, file.type);
      setImagePreviewUrl(optimized.dataUrl);
      setImagePayload({
        base64: optimized.base64,
        mimeType: optimized.mimeType,
        fileName: file.name,
      });
    };
    reader.readAsDataURL(file);
  };

  const handleRemoveImage = () => {
    setImagePreviewUrl(null);
    setImagePayload(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleClear = () => {
    abortControllerRef.current?.abort();
    hasSubmittedRef.current = false;
    lastSubmittedRef.current = null;
    setIsAnalyzing(false);
    setInputText("");
    handleRemoveImage();
    setError(null);
    setResult(null);
    setEvidenceSnapshot(null);
    setShowComplaintForm(false);
  };

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const trimmed = inputText.trim();
    if (!trimmed && !imagePayload) {
      setError(d.validationEmpty);
      return;
    }

    hasSubmittedRef.current = true;
    lastSubmittedRef.current = { text: trimmed, image: imagePayload };
    await runScamAnalysis(trimmed, imagePayload, language);
  };

  const riskVisuals = result ? getRiskVisuals(result.riskLevel) : null;

  return (
    <section
      id="scam-detector"
      dir={isRtl ? "rtl" : "ltr"}
      className="border-b border-slate-200 bg-slate-50/70"
    >
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-18 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="text-balance text-2xl font-extrabold tracking-tight text-blue-950 sm:text-3xl">
            {d.heading}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-700 sm:text-lg">
            {d.subheading}
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Submission Form */}
          <form
            onSubmit={handleAnalyze}
            className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 lg:col-span-7"
          >
            <div>
              <label
                htmlFor="scam-input-text"
                className="block text-base font-semibold text-blue-950"
              >
                {d.textLabel}
              </label>
              <textarea
                id="scam-input-text"
                rows={5}
                maxLength={8000}
                value={inputText}
                onChange={(e) => {
                  setInputText(e.target.value);
                  if (error) setError(null);
                }}
                placeholder={d.textPlaceholder}
                className="focus-ring mt-2 w-full rounded-xl border border-slate-300 bg-white p-4 text-base leading-relaxed text-slate-900 placeholder:text-slate-400"
              />
            </div>

            {/* Quick Example Buttons */}
            <div className="mt-4">
              <p className="text-xs font-semibold text-slate-600">{d.sampleHeading}</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {d.samples.map((sample, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      setInputText(sample.text);
                      setError(null);
                    }}
                    className="focus-ring min-h-[36px] rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-blue-900 hover:border-cyan-400 hover:bg-cyan-50/60 transition-colors cursor-pointer"
                  >
                    {sample.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Screenshot Upload */}
            <div className="mt-6 border-t border-slate-200 pt-6">
              <span className="block text-base font-semibold text-blue-950">
                {d.uploadLabel}
              </span>
              <p className="mt-0.5 text-sm text-slate-600">{d.uploadHint}</p>

              <input
                ref={fileInputRef}
                id="scam-screenshot-input"
                type="file"
                accept="image/png,image/jpeg,image/webp"
                onChange={(e) => handleFileSelected(e.target.files?.[0])}
                className="sr-only"
              />

              {!imagePreviewUrl ? (
                <div className="mt-3">
                  <label
                    htmlFor="scam-screenshot-input"
                    className="focus-ring inline-flex min-h-[46px] cursor-pointer items-center gap-2.5 rounded-xl border border-dashed border-slate-300 bg-slate-50 px-5 py-3 text-sm font-semibold text-blue-900 hover:border-blue-700 hover:bg-blue-50/50 transition-colors"
                  >
                    <ImagePlus className="h-5 w-5 text-cyan-700" aria-hidden="true" />
                    <span>{d.uploadButton}</span>
                  </label>
                </div>
              ) : (
                <div className="mt-3 flex flex-wrap items-center gap-4 rounded-xl border border-slate-200 bg-slate-50 p-3">
                  <img
                    src={imagePreviewUrl}
                    alt={d.uploadLabel}
                    className="h-20 w-28 rounded-lg border border-slate-200 object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-slate-900">
                      {imagePayload?.fileName}
                    </p>
                    <button
                      type="button"
                      onClick={handleRemoveImage}
                      className="focus-ring mt-2 inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-red-200 bg-white px-3 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-50 cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{d.removeImage}</span>
                    </button>
                  </div>
                </div>
              )}
            </div>

            {error && (
              <div
                role="alert"
                className="mt-5 rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-sm font-medium text-red-900"
              >
                {error}
              </div>
            )}

            {/* Submit & Clear */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="submit"
                disabled={isAnalyzing}
                className="focus-ring inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-blue-900 px-6 py-3 text-base font-semibold text-white hover:bg-blue-800 disabled:opacity-60 transition-colors cursor-pointer"
              >
                {isAnalyzing ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
                    <span>{d.analyzingButton}</span>
                  </>
                ) : (
                  <>
                    <ShieldAlert className="h-5 w-5 text-cyan-300" aria-hidden="true" />
                    <span>{d.analyzeButton}</span>
                  </>
                )}
              </button>

              {(inputText || imagePayload || result) && (
                <button
                  type="button"
                  onClick={handleClear}
                  disabled={isAnalyzing}
                  className="focus-ring inline-flex min-h-[48px] items-center justify-center rounded-xl border border-slate-300 bg-white px-5 py-3 text-base font-medium text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  {d.clearButton}
                </button>
              )}
            </div>

            {/* Safe Link Handling Note */}
            <p className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-slate-600">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-cyan-700" aria-hidden="true" />
              <span>{d.safetyNotice}</span>
            </p>
          </form>

          {/* Analysis Output Panel */}
          <div
            aria-live="polite"
            className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 lg:col-span-5"
          >
            {!result && !isAnalyzing && (
              <div className="flex h-full min-h-[280px] flex-col items-center justify-center text-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-900">
                  <ShieldCheck className="h-7 w-7" aria-hidden="true" />
                </div>
                <h3 className="mt-4 text-lg font-bold text-blue-950">
                  {d.resultHeading}
                </h3>
                <p className="mt-2 max-w-sm text-sm leading-relaxed text-slate-600">
                  {d.aiDisclaimerFallback}
                </p>
              </div>
            )}

            {isAnalyzing && (
              <div className="flex h-full min-h-[280px] flex-col items-center justify-center text-center">
                <Loader2
                  className="h-10 w-10 animate-spin text-blue-900"
                  aria-hidden="true"
                />
                <p className="mt-4 text-base font-semibold text-blue-950">
                  {d.analyzingButton}
                </p>
              </div>
            )}

            {result && riskVisuals && (
              <div className="space-y-5">
                {/* Risk Banner (Color + Icon + Explicit Text Label) */}
                <div
                  className={`rounded-xl border p-4 ${riskVisuals.container}`}
                >
                  <div className="flex items-center gap-3">
                    <riskVisuals.Icon
                      className={`h-6 w-6 shrink-0 ${riskVisuals.headingText}`}
                      aria-hidden="true"
                    />
                    <div>
                      <p className={`text-lg font-extrabold ${riskVisuals.headingText}`}>
                        {d.riskLabels[result.riskLevel]}
                      </p>
                      <p className="text-sm font-medium opacity-90">
                        {d.categoryLabel}: {result.scamCategory}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Plain-language Summary */}
                <p className="text-base leading-relaxed text-slate-800">
                  {result.summary}
                </p>

                {/* Warning Signs */}
                {result.warningSigns.length > 0 && (
                  <div className="border-t border-slate-200 pt-4">
                    <h4 className="text-sm font-bold text-blue-950">
                      {d.warningSignsTitle}
                    </h4>
                    <ul className="mt-2.5 space-y-2 text-sm leading-relaxed text-slate-700">
                      {result.warningSigns.map((sign, i) => (
                        <li key={i} className="flex items-start gap-2.5">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-900" aria-hidden="true" />
                          <span>{sign}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Practical Safety Recommendations */}
                {result.safetyRecommendations.length > 0 && (
                  <div className="border-t border-slate-200 pt-4">
                    <h4 className="text-sm font-bold text-blue-950">
                      {d.recommendationsTitle}
                    </h4>
                    <ol className="mt-2.5 space-y-2 text-sm leading-relaxed text-slate-700">
                      {result.safetyRecommendations.map((rec, i) => (
                        <li key={i} className="flex items-start gap-2.5">
                          <span className="font-mono text-xs font-bold tabular-nums text-cyan-700 mt-0.5">
                            {i + 1}.
                          </span>
                          <span>{rec}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                )}

                {/* Clear Non-Guarantee Disclaimer */}
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs leading-relaxed text-slate-700">
                  <p className="font-bold text-slate-900">{d.disclaimerHeading}</p>
                  <p className="mt-1">
                    {result.disclaimerNote || d.aiDisclaimerFallback}
                  </p>
                </div>

                {/* Strict Complaint Workflow: Only shown AFTER scam detection completes */}
                <div className="border-t border-slate-200 pt-4">
                  <p className="text-sm text-slate-700">{d.complaintHint}</p>
                  <button
                    type="button"
                    onClick={() => setShowComplaintForm(true)}
                    className="focus-ring mt-3 inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl border border-blue-900 bg-white px-5 py-2.5 text-base font-semibold text-blue-900 hover:bg-blue-50 transition-colors cursor-pointer"
                  >
                    <FilePlus2 className="h-5 w-5 text-cyan-700" aria-hidden="true" />
                    <span>{d.generateComplaintBtn}</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Complaint Form ONLY appears after user clicks Generate Complaint File */}
        {showComplaintForm && evidenceSnapshot && (
          <ComplaintGenerator
            t={t}
            isRtl={isRtl}
            evidence={evidenceSnapshot}
            onClose={() => setShowComplaintForm(false)}
          />
        )}
      </div>
    </section>
  );
}
