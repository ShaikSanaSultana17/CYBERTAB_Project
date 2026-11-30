import {
  AlertCircle,
  CheckCircle2,
  PhoneCall,
  Shield,
} from "lucide-react";
import { useState } from "react";
import type { TranslationPack } from "../i18n/translations";

interface AwarenessSectionProps {
  t: TranslationPack;
  isRtl: boolean;
}

const IMAGE_MAP: Record<"upi" | "otp" | "impersonation", string> = {
  upi: "/src/assets/images/scam_upi_awareness_1795956812357.jpg",
  otp: "/src/assets/images/scam_otp_awareness_1795956813426.jpg",
  impersonation: "/src/assets/images/scam_impersonation_awareness_1795956813638.jpg",
};

export function AwarenessSection({ t, isRtl }: AwarenessSectionProps) {
  const a = t.awareness;
  const [selectedId, setSelectedId] = useState<string>(a.cards[0]?.id ?? "upi");
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const activeCard =
    a.cards.find((card) => card.id === selectedId) ?? a.cards[0];

  const markImageFailed = (key: string) => {
    setFailedImages((prev) => ({ ...prev, [key]: true }));
  };

  return (
    <section
      id="safety-guide"
      dir={isRtl ? "rtl" : "ltr"}
      className="border-b border-slate-200 bg-slate-50/70"
    >
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-18 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="text-balance text-2xl font-extrabold tracking-tight text-blue-950 sm:text-3xl">
            {a.heading}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-700 sm:text-lg">
            {a.subheading}
          </p>
        </div>

        {/* Category Selector Tabs for uncluttered senior-friendly reading */}
        <div
          role="tablist"
          aria-label={a.heading}
          className="mt-8 flex flex-wrap gap-2"
        >
          {a.cards.map((card) => {
            const isSelected = card.id === activeCard.id;
            return (
              <button
                key={card.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedId(card.id)}
                className={`focus-ring min-h-[44px] rounded-xl border px-4 py-2 text-sm font-semibold transition-colors cursor-pointer ${
                  isSelected
                    ? "border-blue-900 bg-blue-900 text-white"
                    : "border-slate-300 bg-white text-slate-800 hover:border-blue-700 hover:bg-blue-50/40"
                }`}
              >
                {card.title}
              </button>
            );
          })}
        </div>

        {/* Featured Active Scam Guide Card */}
        {activeCard && (
          <div
            role="tabpanel"
            className="mt-6 grid grid-cols-1 items-stretch overflow-hidden rounded-2xl border border-slate-200 bg-white lg:grid-cols-12"
          >
            {/* Illustration Panel */}
            <div className="flex items-center justify-center border-b border-slate-200 bg-white p-6 lg:col-span-5 lg:border-b-0 lg:border-e">
              {!failedImages[activeCard.imageKey] ? (
                <img
                  src={IMAGE_MAP[activeCard.imageKey]}
                  alt={activeCard.title}
                  referrerPolicy="no-referrer"
                  onError={() => markImageFailed(activeCard.imageKey)}
                  className="aspect-[4/3] w-full max-w-sm rounded-xl object-contain"
                />
              ) : (
                <div className="flex aspect-[4/3] w-full max-w-sm flex-col items-center justify-center rounded-xl bg-blue-50 p-6 text-center">
                  <Shield className="h-14 w-14 text-blue-900" aria-hidden="true" />
                  <p className="mt-3 text-base font-bold text-blue-950">
                    {activeCard.title}
                  </p>
                </div>
              )}
            </div>

            {/* Plain-language Details */}
            <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
              <div>
                <h3 className="text-xl font-extrabold text-blue-950 sm:text-2xl">
                  {activeCard.title}
                </h3>
                <p className="mt-2 text-base leading-relaxed text-slate-700">
                  {activeCard.summary}
                </p>

                <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-4">
                    <p className="flex items-center gap-2 text-xs font-bold text-amber-900">
                      <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{a.trickLabel}</span>
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-slate-800">
                      "{activeCard.exampleTrick}"
                    </p>
                  </div>

                  <div className="rounded-xl border border-cyan-200 bg-cyan-50/60 p-4">
                    <p className="flex items-center gap-2 text-xs font-bold text-blue-950">
                      <Shield className="h-4 w-4 shrink-0 text-cyan-700" aria-hidden="true" />
                      <span>{a.truthLabel}</span>
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-slate-800">
                      {activeCard.realityCheck}
                    </p>
                  </div>
                </div>

                <div className="mt-6">
                  <h4 className="text-sm font-bold text-blue-950">{a.tipsLabel}</h4>
                  <ul className="mt-2.5 space-y-2 text-sm leading-relaxed text-slate-700 sm:text-base">
                    {activeCard.tips.map((tip, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <CheckCircle2
                          className="mt-1 h-4 w-4 shrink-0 text-cyan-700"
                          aria-hidden="true"
                        />
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Emergency Guidance Section */}
        <div className="mt-12 rounded-2xl bg-blue-950 p-6 text-white sm:p-8 lg:p-10">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-blue-800 pb-6">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2.5 text-cyan-300">
                <PhoneCall className="h-6 w-6 shrink-0" aria-hidden="true" />
                <h3 className="text-xl font-extrabold text-white sm:text-2xl">
                  {a.emergencyHeading}
                </h3>
              </div>
              <p className="mt-2 text-base text-blue-100">
                {a.emergencySubheading}
              </p>
            </div>

            <div className="rounded-xl border border-cyan-400/40 bg-blue-900 px-5 py-3 text-center">
              <p className="text-xs font-medium text-cyan-200">{a.helpline247}</p>
              <p className="font-mono text-2xl font-extrabold tabular-nums text-white">
                1930
              </p>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {a.emergencySteps.map((step, index) => (
              <div
                key={step.title}
                className="rounded-xl border border-blue-800 bg-blue-900/60 p-4"
              >
                <p className="font-mono text-xs font-bold tabular-nums text-cyan-300">
                  0{index + 1}.
                </p>
                <h4 className="mt-1.5 text-base font-bold text-white">
                  {step.title}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-blue-100">
                  {step.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
