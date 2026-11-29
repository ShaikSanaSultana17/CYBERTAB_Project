import { Globe, PhoneCall, Type as TypeIcon } from "lucide-react";
import { LANGUAGES, type TranslationPack } from "../i18n/translations";
import type { LanguageCode } from "../types/cybertab";

interface AccessibilityBarProps {
  language: LanguageCode;
  onLanguageChange: (lang: LanguageCode) => void;
  largeText: boolean;
  onToggleLargeText: (large: boolean) => void;
  t: TranslationPack;
}

export function AccessibilityBar({
  language,
  onLanguageChange,
  largeText,
  onToggleLargeText,
  t,
}: AccessibilityBarProps) {
  return (
    <div className="border-b border-slate-200 bg-slate-50">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-2.5 sm:px-6 lg:px-8">
        {/* Language Selector */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-700">
            <Globe className="h-4 w-4 text-cyan-700" aria-hidden="true" />
            <span>{t.accessibility.languageLabel}:</span>
          </span>

          {/* Accessible dropdown for mobile/keyboard */}
          <label htmlFor="cybertab-language-select" className="sr-only">
            {t.accessibility.languageLabel}
          </label>
          <select
            id="cybertab-language-select"
            value={language}
            onChange={(e) => onLanguageChange(e.target.value as LanguageCode)}
            className="focus-ring min-h-[40px] rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm font-medium text-slate-900 sm:hidden"
          >
            {LANGUAGES.map((lang) => (
              <option key={lang.code} value={lang.code}>
                {lang.nativeName} ({lang.englishName})
              </option>
            ))}
          </select>

          {/* Direct language buttons for desktop/tablet clarity */}
          <div
            role="group"
            aria-label={t.accessibility.languageLabel}
            className="hidden sm:flex flex-wrap items-center gap-1.5"
          >
            {LANGUAGES.map((lang) => {
              const active = language === lang.code;
              return (
                <button
                  key={lang.code}
                  type="button"
                  onClick={() => onLanguageChange(lang.code)}
                  aria-pressed={active}
                  className={`focus-ring min-h-[34px] rounded-lg border px-2.5 py-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? "border-blue-900 bg-blue-900 text-white"
                      : "border-slate-300 bg-white text-slate-700 hover:border-blue-700 hover:text-blue-950"
                  }`}
                >
                  {lang.nativeName}
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Utility Controls: Text Size + Helpline */}
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 text-sm font-medium text-slate-700">
              <TypeIcon className="h-4 w-4 text-blue-800" aria-hidden="true" />
              <span className="hidden md:inline">{t.accessibility.textSizeLabel}:</span>
            </span>
            <div className="flex items-center gap-1 rounded-lg bg-slate-200/70 p-1">
              <button
                type="button"
                onClick={() => onToggleLargeText(false)}
                aria-pressed={!largeText}
                className={`focus-ring min-h-[32px] rounded-md px-2.5 py-1 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  !largeText
                    ? "bg-white text-blue-950 shadow-xs"
                    : "text-slate-700 hover:text-blue-950"
                }`}
              >
                A {t.accessibility.normalSize}
              </button>
              <button
                type="button"
                onClick={() => onToggleLargeText(true)}
                aria-pressed={largeText}
                className={`focus-ring min-h-[32px] rounded-md px-2.5 py-1 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  largeText
                    ? "bg-white text-blue-950 shadow-xs"
                    : "text-slate-700 hover:text-blue-950"
                }`}
              >
                A+ {t.accessibility.largeSize}
              </button>
            </div>
          </div>

          <div className="hidden lg:flex items-center gap-1.5 text-xs font-medium text-blue-900">
            <PhoneCall className="h-3.5 w-3.5 text-cyan-700" aria-hidden="true" />
            <span className="tabular-nums">{t.accessibility.helplineReminder}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
