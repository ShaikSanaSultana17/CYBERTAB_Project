import {
  AlertOctagon,
  AlertTriangle,
  CheckCircle2,
  Compass,
  Loader2,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Wrench,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { LANGUAGES, type TranslationPack } from "../i18n/translations";
import type { AgentResponse, AgentStep, LanguageCode } from "../types/cybertab";
import { ApiResponseError, readApiResponse } from "../utils/apiClient";

interface CyberSafetyAgentProps {
  t: TranslationPack;
  language: LanguageCode;
  isRtl: boolean;
}

interface AgentFlags {
  moneyLost: boolean;
  sharedOtpOrPin: boolean;
  installedRemoteApp: boolean;
  clickedUnknownLink: boolean;
}

function getUrgencyBanner(urgencyLevel: AgentResponse["urgencyLevel"]) {
  if (urgencyLevel === "Immediate Action") {
    return {
      className: "border-red-300 bg-red-50 text-red-950",
      Icon: AlertOctagon,
      iconColor: "text-red-800",
    };
  }
  if (urgencyLevel === "Caution") {
    return {
      className: "border-amber-300 bg-amber-50 text-amber-950",
      Icon: AlertTriangle,
      iconColor: "text-amber-800",
    };
  }
  return {
    className: "border-cyan-300 bg-cyan-50 text-blue-950",
    Icon: ShieldCheck,
    iconColor: "text-cyan-800",
  };
}

function formatLocalizedStep(
  step: AgentStep,
  agentPack: TranslationPack["agent"]
): { label: string; summary: string } {
  const labels = agentPack.toolLabels;
  const summaries = agentPack.toolSummaries;

  if (step.tool === "inspectUrlSafety") {
    const host = step.meta?.host || "URL";
    return {
      label: labels.inspectUrlSafety,
      summary: summaries.inspectUrlSafety.replace("{host}", host),
    };
  }

  if (step.tool === "checkScamPatternDatabase") {
    const count = step.meta?.count ?? 0;
    return {
      label: labels.checkScamPatternDatabase,
      summary:
        count > 0
          ? summaries.checkScamPatternDatabaseMatched.replace("{count}", String(count))
          : summaries.checkScamPatternDatabaseNone,
    };
  }

  if (step.tool === "getOfficialSupportChannels") {
    return {
      label: labels.getOfficialSupportChannels,
      summary: summaries.getOfficialSupportChannels,
    };
  }

  if (step.tool === "buildVictimActionChecklist") {
    const count = step.meta?.count ?? 0;
    return {
      label: labels.buildVictimActionChecklist,
      summary:
        count > 0
          ? summaries.buildVictimActionChecklist.replace("{count}", String(count))
          : step.summary,
    };
  }

  return {
    label: step.label,
    summary: step.summary,
  };
}

export function CyberSafetyAgent({ t, language, isRtl }: CyberSafetyAgentProps) {
  const a = t.agent;

  const [situation, setSituation] = useState("");
  const [moneyLost, setMoneyLost] = useState(false);
  const [sharedOtpOrPin, setSharedOtpOrPin] = useState(false);
  const [installedRemoteApp, setInstalledRemoteApp] = useState(false);
  const [clickedUnknownLink, setClickedUnknownLink] = useState(false);

  const [isRunning, setIsRunning] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [agentResult, setAgentResult] = useState<AgentResponse | null>(null);

  const activeLang = LANGUAGES.find((l) => l.code === language) ?? LANGUAGES[0];

  const prevLanguageRef = useRef<LanguageCode>(language);
  const hasSubmittedRef = useRef<boolean>(false);
  const lastSubmittedRef = useRef<{ situation: string; flags: AgentFlags } | null>(null);
  const latestInputRef = useRef<{ situation: string; flags: AgentFlags }>({
    situation: "",
    flags: {
      moneyLost: false,
      sharedOtpOrPin: false,
      installedRemoteApp: false,
      clickedUnknownLink: false,
    },
  });
  const abortControllerRef = useRef<AbortController | null>(null);
  const errorFallbackRef = useRef<string>(a.errorFallback);
  errorFallbackRef.current = a.errorFallback;

  latestInputRef.current = {
    situation: situation.trim(),
    flags: {
      moneyLost,
      sharedOtpOrPin,
      installedRemoteApp,
      clickedUnknownLink,
    },
  };

  const runAgentAnalysis = async (
    promptText: string,
    flags: AgentFlags,
    targetLanguage: LanguageCode
  ) => {
    abortControllerRef.current?.abort();
    const controller = new AbortController();
    abortControllerRef.current = controller;

    setError(null);
    setAgentResult(null);
    setIsRunning(true);

    const requestBody = JSON.stringify({
      situation: promptText,
      language: targetLanguage,
      flags,
    });

    const maxClientAttempts = 2;

    try {
      for (let attempt = 0; attempt < maxClientAttempts; attempt++) {
        if (controller.signal.aborted || abortControllerRef.current !== controller) {
          return;
        }

        if (attempt > 0) {
          await new Promise<void>((resolve) => {
            const timer = setTimeout(resolve, 800);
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
          const response = await fetch("/api/agent", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            signal: controller.signal,
            body: requestBody,
          });

          const data = await readApiResponse<AgentResponse>(
            response,
            errorFallbackRef.current
          );

          if (!data || typeof data.reply !== "string" || !data.reply.trim()) {
            throw new ApiResponseError(errorFallbackRef.current, 503, true);
          }

          if (controller.signal.aborted || abortControllerRef.current !== controller) {
            return;
          }
          setAgentResult({
            ...data,
            reply: data.reply.trim(),
            steps: Array.isArray(data.steps) ? data.steps : [],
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
          const isTransient =
            attemptErr instanceof ApiResponseError
              ? !attemptErr.isJson || attemptErr.status >= 500 || attemptErr.status === 429
              : attemptErr instanceof TypeError;

          if (!isLastAttempt && isTransient) {
            continue;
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
      setError(err instanceof Error ? err.message : errorFallbackRef.current);
    } finally {
      if (abortControllerRef.current === controller) {
        setIsRunning(false);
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

    // Immediately clear stale output/errors so old-language text never lingers
    abortControllerRef.current?.abort();
    setAgentResult(null);
    setError(null);

    if (!hasSubmittedRef.current) {
      setIsRunning(false);
      return;
    }

    const promptToRun = latestInputRef.current.situation
      ? latestInputRef.current
      : lastSubmittedRef.current;

    if (promptToRun && promptToRun.situation) {
      lastSubmittedRef.current = promptToRun;
      void runAgentAnalysis(promptToRun.situation, promptToRun.flags, language);
    } else {
      setIsRunning(false);
    }
  }, [language]);

  const handleApplyPreset = (preset: TranslationPack["agent"]["presets"][number]) => {
    setSituation(preset.text);
    setMoneyLost(preset.flags.moneyLost);
    setSharedOtpOrPin(preset.flags.sharedOtpOrPin);
    setInstalledRemoteApp(preset.flags.installedRemoteApp);
    setClickedUnknownLink(preset.flags.clickedUnknownLink);
    setError(null);
  };

  const handleRunAgent = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const trimmed = situation.trim();
    if (!trimmed) {
      setError(a.validationEmpty);
      return;
    }

    const flags: AgentFlags = {
      moneyLost,
      sharedOtpOrPin,
      installedRemoteApp,
      clickedUnknownLink,
    };

    hasSubmittedRef.current = true;
    lastSubmittedRef.current = { situation: trimmed, flags };
    await runAgentAnalysis(trimmed, flags, language);
  };

  const urgency = agentResult ? getUrgencyBanner(agentResult.urgencyLevel) : null;

  return (
    <section
      id="ai-agent"
      dir={isRtl ? "rtl" : "ltr"}
      className="border-b border-slate-200 bg-white"
    >
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-18 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold text-cyan-700">
            {a.badge} · {activeLang.nativeName}
          </p>
          <h2 className="mt-1.5 text-balance text-2xl font-extrabold tracking-tight text-blue-950 sm:text-3xl">
            {a.heading}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-700 sm:text-lg">
            {a.subheading}
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Incident Intake Form */}
          <form
            onSubmit={handleRunAgent}
            className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6 sm:p-8 lg:col-span-6"
          >
            <div>
              <label
                htmlFor="agent-situation-input"
                className="block text-base font-semibold text-blue-950"
              >
                {a.inputLabel}
              </label>
              <textarea
                id="agent-situation-input"
                rows={4}
                maxLength={2000}
                value={situation}
                onChange={(e) => {
                  setSituation(e.target.value);
                  if (error) setError(null);
                }}
                placeholder={a.inputPlaceholder}
                className="focus-ring mt-2 w-full rounded-xl border border-slate-300 bg-white p-4 text-base leading-relaxed text-slate-900 placeholder:text-slate-400"
              />
            </div>

            {/* Scenario Presets */}
            <div className="mt-4">
              <p className="text-xs font-semibold text-slate-600">{a.presetHeading}</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {a.presets.map((preset, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleApplyPreset(preset)}
                    className="focus-ring min-h-[36px] rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-blue-900 hover:border-cyan-500 hover:bg-cyan-50/50 transition-colors cursor-pointer"
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Incident Checkboxes */}
            <fieldset className="mt-6 border-t border-slate-200 pt-5">
              <legend className="text-sm font-semibold text-blue-950">
                {a.flagsLegend}
              </legend>
              <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                <label className="flex min-h-[44px] cursor-pointer items-center gap-2.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm font-medium text-slate-800 hover:border-blue-400">
                  <input
                    type="checkbox"
                    checked={moneyLost}
                    onChange={(e) => setMoneyLost(e.target.checked)}
                    className="h-4 w-4 accent-blue-900"
                  />
                  <span>{a.flagMoneyLost}</span>
                </label>

                <label className="flex min-h-[44px] cursor-pointer items-center gap-2.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm font-medium text-slate-800 hover:border-blue-400">
                  <input
                    type="checkbox"
                    checked={sharedOtpOrPin}
                    onChange={(e) => setSharedOtpOrPin(e.target.checked)}
                    className="h-4 w-4 accent-blue-900"
                  />
                  <span>{a.flagSharedOtp}</span>
                </label>

                <label className="flex min-h-[44px] cursor-pointer items-center gap-2.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm font-medium text-slate-800 hover:border-blue-400">
                  <input
                    type="checkbox"
                    checked={installedRemoteApp}
                    onChange={(e) => setInstalledRemoteApp(e.target.checked)}
                    className="h-4 w-4 accent-blue-900"
                  />
                  <span>{a.flagRemoteApp}</span>
                </label>

                <label className="flex min-h-[44px] cursor-pointer items-center gap-2.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm font-medium text-slate-800 hover:border-blue-400">
                  <input
                    type="checkbox"
                    checked={clickedUnknownLink}
                    onChange={(e) => setClickedUnknownLink(e.target.checked)}
                    className="h-4 w-4 accent-blue-900"
                  />
                  <span>{a.flagClickedLink}</span>
                </label>
              </div>
            </fieldset>

            {error && (
              <div
                role="alert"
                className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-sm font-medium text-red-900"
              >
                <span>{error}</span>
                {situation.trim() && (
                  <button
                    type="button"
                    disabled={isRunning}
                    onClick={() => {
                      const flags: AgentFlags = {
                        moneyLost,
                        sharedOtpOrPin,
                        installedRemoteApp,
                        clickedUnknownLink,
                      };
                      hasSubmittedRef.current = true;
                      lastSubmittedRef.current = { situation: situation.trim(), flags };
                      void runAgentAnalysis(situation.trim(), flags, language);
                    }}
                    className="focus-ring inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-red-300 bg-white px-3 py-1.5 text-xs font-semibold text-red-800 hover:bg-red-100 disabled:opacity-60 cursor-pointer"
                  >
                    <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{t.chatbot.errorRetry}</span>
                  </button>
                )}
              </div>
            )}

            <div className="mt-6">
              <button
                type="submit"
                disabled={isRunning}
                className="focus-ring inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-xl bg-blue-900 px-6 py-3 text-base font-semibold text-white hover:bg-blue-800 disabled:opacity-60 transition-colors cursor-pointer sm:w-auto"
              >
                {isRunning ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
                    <span>{a.runningButton}</span>
                  </>
                ) : (
                  <>
                    <Compass className="h-5 w-5 text-cyan-300" aria-hidden="true" />
                    <span>{a.runButton}</span>
                  </>
                )}
              </button>
            </div>
          </form>

          {/* Right: Agent Tool Steps & Tailored Action Plan */}
          <div
            aria-live="polite"
            className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 lg:col-span-6"
          >
            {!agentResult && !isRunning && (
              <div className="flex h-full min-h-[300px] flex-col items-center justify-center text-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-900">
                  <Sparkles className="h-7 w-7 text-blue-900" aria-hidden="true" />
                </div>
                <h3 className="mt-4 text-lg font-bold text-blue-950">
                  {a.readyTitle}
                </h3>
                <p className="mt-2 max-w-sm text-sm leading-relaxed text-slate-600">
                  {a.readySubtitle}
                </p>
              </div>
            )}

            {isRunning && (
              <div className="flex h-full min-h-[300px] flex-col items-center justify-center text-center">
                <Loader2
                  className="h-10 w-10 animate-spin text-blue-900"
                  aria-hidden="true"
                />
                <p className="mt-4 text-base font-semibold text-blue-950">
                  {a.runningStatus}
                </p>
              </div>
            )}

            {agentResult && urgency && (
              <div className="space-y-5">
                {/* Urgency Indicator */}
                <div className={`rounded-xl border p-4 ${urgency.className}`}>
                  <div className="flex items-center gap-2.5">
                    <urgency.Icon
                      className={`h-5 w-5 shrink-0 ${urgency.iconColor}`}
                      aria-hidden="true"
                    />
                    <span className="text-base font-extrabold">
                      {a.urgencyLabels[agentResult.urgencyLevel] ?? agentResult.urgencyLevel}
                    </span>
                  </div>
                </div>

                {/* Live Agent Tool Steps ("Proof of Work") */}
                {agentResult.steps.length > 0 && (
                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                    <div className="flex items-center gap-2 text-xs font-bold text-blue-950">
                      <Wrench className="h-4 w-4 text-cyan-700" aria-hidden="true" />
                      <span>{a.stepsHeading}</span>
                    </div>
                    <ol className="mt-3 space-y-2.5">
                      {agentResult.steps.map((step, idx) => {
                        const formatted = formatLocalizedStep(step, a);
                        return (
                          <li
                            key={`${step.tool}-${idx}`}
                            className="flex items-start gap-2.5 text-sm"
                          >
                            <CheckCircle2
                              className="mt-0.5 h-4 w-4 shrink-0 text-cyan-700"
                              aria-hidden="true"
                            />
                            <div>
                              <p className="font-semibold text-slate-900">
                                {formatted.label}
                              </p>
                              <p className="text-xs leading-relaxed text-slate-600">
                                {formatted.summary}
                              </p>
                            </div>
                          </li>
                        );
                      })}
                    </ol>
                  </div>
                )}

                {/* Agent Final Guidance */}
                <div className="border-t border-slate-200 pt-4">
                  <div className="whitespace-pre-wrap text-base leading-relaxed text-slate-800">
                    {agentResult.reply}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
