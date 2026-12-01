import {
  Bot,
  Loader2,
  RefreshCw,
  RotateCcw,
  Send,
  User,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { LANGUAGES, TRANSLATIONS, type TranslationPack } from "../i18n/translations";
import type { ChatMessage, LanguageCode } from "../types/cybertab";
import { ApiResponseError, readApiResponse } from "../utils/apiClient";

interface CyberSafetyChatbotProps {
  t: TranslationPack;
  language: LanguageCode;
}

function formatChatTime(lang: LanguageCode): string {
  try {
    return new Date().toLocaleTimeString(lang === "en" ? "en-IN" : `${lang}-IN`, {
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return new Date().toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
    });
  }
}

export function CyberSafetyChatbot({ t, language }: CyberSafetyChatbotProps) {
  const [chatLang, setChatLang] = useState<LanguageCode>(language);

  useEffect(() => {
    setChatLang(language);
  }, [language]);

  const activePack = TRANSLATIONS[chatLang] ?? t;
  const c = activePack.chatbot;
  const activeLangMeta = LANGUAGES.find((l) => l.code === chatLang) ?? LANGUAGES[0];
  const isChatRtl = activeLangMeta.dir === "rtl";

  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lastFailedQuestion, setLastFailedQuestion] = useState<string | null>(null);

  const scrollBoxRef = useRef<HTMLDivElement | null>(null);
  const abortControllerRef = useRef<AbortController | null>(null);
  const prevChatLangRef = useRef<LanguageCode>(chatLang);
  const messagesRef = useRef<ChatMessage[]>(messages);
  const lastFailedQuestionRef = useRef<string | null>(lastFailedQuestion);

  messagesRef.current = messages;
  lastFailedQuestionRef.current = lastFailedQuestion;

  useEffect(() => {
    if (scrollBoxRef.current) {
      scrollBoxRef.current.scrollTop = scrollBoxRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  useEffect(() => {
    return () => {
      abortControllerRef.current?.abort();
    };
  }, []);

  const sendMessageText = async (
    questionText: string,
    options?: {
      targetLang?: LanguageCode;
      baseMessages?: ChatMessage[];
      clearInput?: boolean;
    }
  ) => {
    const trimmed = questionText.trim();
    if (!trimmed) return;

    const targetLang = options?.targetLang ?? chatLang;
    const rawBase = options?.baseMessages ?? messagesRef.current;
    const lastBaseMsg = rawBase[rawBase.length - 1];
    const shouldAppendUserMsg = !(
      lastBaseMsg &&
      lastBaseMsg.role === "user" &&
      lastBaseMsg.content === trimmed
    );

    abortControllerRef.current?.abort();
    const controller = new AbortController();
    abortControllerRef.current = controller;

    setError(null);
    setLastFailedQuestion(null);

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: "user",
      content: trimmed,
      timestamp: formatChatTime(targetLang),
    };

    const nextMessages = shouldAppendUserMsg ? [...rawBase, userMsg] : rawBase;
    setMessages(nextMessages);
    if (options?.clearInput !== false) {
      setInput("");
    }
    setIsLoading(true);

    const requestBody = JSON.stringify({
      language: targetLang,
      messages: nextMessages.map((m) => ({
        role: m.role,
        content: m.content,
      })),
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
          const response = await fetch("/api/chat", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            signal: controller.signal,
            body: requestBody,
          });

          const data = await readApiResponse<{ reply?: unknown }>(
            response,
            "Unable to reach the Cyber Safety Assistant. Please try again."
          );

          const replyText =
            typeof data.reply === "string" ? data.reply.trim() : String(data.reply ?? "").trim();
          if (!replyText) {
            throw new ApiResponseError(
              "Unable to reach the Cyber Safety Assistant. Please try again.",
              503,
              true
            );
          }

          if (controller.signal.aborted || abortControllerRef.current !== controller) {
            return;
          }

          const assistantMsg: ChatMessage = {
            id: `a-${Date.now()}`,
            role: "assistant",
            content: replyText,
            timestamp: formatChatTime(targetLang),
          };

          setMessages((prev) => [...prev, assistantMsg]);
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
      setError(
        err instanceof Error
          ? err.message
          : "Connection error. Please try sending your question again."
      );
      setLastFailedQuestion(trimmed);
    } finally {
      if (abortControllerRef.current === controller) {
        setIsLoading(false);
      }
    }
  };

  useEffect(() => {
    if (prevChatLangRef.current === chatLang) {
      return;
    }
    prevChatLangRef.current = chatLang;

    const lastUserMessage = [...messagesRef.current]
      .reverse()
      .find((msg) => msg.role === "user");
    const questionToRerun = lastUserMessage?.content ?? lastFailedQuestionRef.current;

    // Clear stale old-language conversation & cancel any in-flight request
    abortControllerRef.current?.abort();
    setMessages([]);
    setError(null);
    setLastFailedQuestion(null);

    if (questionToRerun) {
      void sendMessageText(questionToRerun, {
        targetLang: chatLang,
        baseMessages: [],
        clearInput: false,
      });
    } else {
      setIsLoading(false);
    }
  }, [chatLang]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isLoading) return;
    void sendMessageText(input);
  };

  const handleResetChat = () => {
    abortControllerRef.current?.abort();
    setIsLoading(false);
    setMessages([]);
    setError(null);
    setLastFailedQuestion(null);
    setInput("");
  };

  return (
    <section
      id="ai-assistant"
      dir={isChatRtl ? "rtl" : "ltr"}
      className="border-b border-slate-200 bg-white"
    >
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-18 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <h2 className="text-balance text-2xl font-extrabold tracking-tight text-blue-950 sm:text-3xl">
              {c.heading}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-700 sm:text-lg">
              {c.subheading}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <label
              htmlFor="chat-lang-select"
              className="text-sm font-semibold text-slate-700"
            >
              {c.languageSyncLabel}:
            </label>
            <select
              id="chat-lang-select"
              value={chatLang}
              onChange={(e) => setChatLang(e.target.value as LanguageCode)}
              className="focus-ring min-h-[42px] rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm font-semibold text-blue-950"
            >
              {LANGUAGES.map((lang) => (
                <option key={lang.code} value={lang.code}>
                  {lang.nativeName} ({lang.englishName})
                </option>
              ))}
            </select>

            {messages.length > 0 && (
              <button
                type="button"
                onClick={handleResetChat}
                className="focus-ring inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                <span>{c.clearChat}</span>
              </button>
            )}
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Suggested Questions */}
          <div className="lg:col-span-4">
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 sm:p-6">
              <h3 className="text-base font-bold text-blue-950">
                {c.suggestedHeading}
              </h3>
              <div className="mt-4 flex flex-col gap-2.5">
                {c.suggestedQuestions.map((q, idx) => (
                  <button
                    key={idx}
                    type="button"
                    disabled={isLoading}
                    onClick={() => void sendMessageText(q)}
                    className="focus-ring min-h-[44px] w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-start text-sm font-medium leading-snug text-slate-800 hover:border-cyan-500 hover:bg-cyan-50/40 disabled:opacity-60 transition-colors cursor-pointer"
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Chat Window */}
          <div className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white lg:col-span-8">
            {/* Scrollable Messages */}
            <div
              ref={scrollBoxRef}
              aria-live="polite"
              className="h-[400px] space-y-4 overflow-y-auto p-5 sm:p-6 bg-slate-50/40"
            >
              {/* Welcome Message */}
              <div className="flex items-start gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-900 text-white">
                  <Bot className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="max-w-[85%] rounded-2xl border border-slate-200 bg-white px-4 py-3 text-base leading-relaxed text-slate-800">
                  {c.welcomeMessage}
                </div>
              </div>

              {messages.map((msg) => {
                const isUser = msg.role === "user";
                return (
                  <div
                    key={msg.id}
                    className={`flex items-start gap-3 ${
                      isUser ? "flex-row-reverse" : ""
                    }`}
                  >
                    <div
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                        isUser
                          ? "bg-cyan-700 text-white"
                          : "bg-blue-900 text-white"
                      }`}
                    >
                      {isUser ? (
                        <User className="h-5 w-5" aria-hidden="true" />
                      ) : (
                        <Bot className="h-5 w-5" aria-hidden="true" />
                      )}
                    </div>

                    <div
                      className={`max-w-[85%] rounded-2xl px-4 py-3 text-base leading-relaxed ${
                        isUser
                          ? "bg-blue-900 text-white"
                          : "border border-slate-200 bg-white text-slate-800"
                      }`}
                    >
                      <p className="whitespace-pre-wrap">{msg.content}</p>
                      <p
                        className={`mt-1.5 text-xs tabular-nums ${
                          isUser ? "text-blue-200" : "text-slate-400"
                        }`}
                      >
                        {msg.timestamp}
                      </p>
                    </div>
                  </div>
                );
              })}

              {isLoading && (
                <div className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-900 text-white">
                    <Bot className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="inline-flex items-center gap-2.5 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-700">
                    <Loader2 className="h-4 w-4 animate-spin text-blue-900" aria-hidden="true" />
                    <span>{c.thinkingLabel}</span>
                  </div>
                </div>
              )}

              {error && (
                <div
                  role="alert"
                  className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-900"
                >
                  <span>{error}</span>
                  {lastFailedQuestion && (
                    <button
                      type="button"
                      onClick={() => void sendMessageText(lastFailedQuestion)}
                      className="focus-ring inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-red-300 bg-white px-3 py-1.5 text-xs font-semibold text-red-800 hover:bg-red-100 cursor-pointer"
                    >
                      <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{c.errorRetry}</span>
                    </button>
                  )}
                </div>
              )}
            </div>

            {/* Chat Input Bar */}
            <form
              onSubmit={handleSubmit}
              className="flex flex-wrap items-center gap-3 border-t border-slate-200 bg-white p-4"
            >
              <label htmlFor="cybertab-chat-input" className="sr-only">
                {c.inputPlaceholder}
              </label>
              <input
                id="cybertab-chat-input"
                type="text"
                maxLength={2000}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={c.inputPlaceholder}
                className="focus-ring min-h-[48px] flex-1 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-base text-slate-900 placeholder:text-slate-400"
              />
              <button
                type="submit"
                disabled={isLoading || !input.trim()}
                className="focus-ring inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-blue-900 px-6 py-2.5 text-base font-semibold text-white hover:bg-blue-800 disabled:opacity-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>{c.sendButton}</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
