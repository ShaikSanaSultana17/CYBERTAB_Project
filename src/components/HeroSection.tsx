import { ArrowRight, BookOpen, MessageSquare, ShieldCheck } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import type { TranslationPack } from "../i18n/translations";

interface HeroSectionProps {
  t: TranslationPack;
  isRtl: boolean;
  onNavigate: (sectionId: string) => void;
}

export function HeroSection({ t, isRtl, onNavigate }: HeroSectionProps) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section
      id="home"
      dir={isRtl ? "rtl" : "ltr"}
      className="border-b border-slate-200 bg-white"
    >
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Headline, Copy, Primary & Secondary CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-center lg:col-span-6"
          >
            <p className="mb-3 text-sm font-semibold tracking-wide text-cyan-700">
              CyberTab · India Digital Citizen Support
            </p>

            <h1 className="text-balance text-[clamp(2rem,3.8vw,3.35rem)] font-extrabold leading-[1.12] tracking-tight text-blue-950">
              {t.hero.headline}
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-700 sm:text-lg">
              {t.hero.subtitle}
            </p>

            {/* Prominent Action Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => onNavigate("scam-detector")}
                className="focus-ring inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-xl bg-blue-900 px-6 py-3 text-base font-semibold text-white hover:bg-blue-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <ShieldCheck className="h-5 w-5 text-cyan-300" aria-hidden="true" />
                <span>{t.hero.ctaCheck}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate("ai-assistant")}
                className="focus-ring inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-cyan-600 bg-cyan-50/70 px-5 py-3 text-base font-semibold text-blue-950 hover:bg-cyan-100/80 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <MessageSquare className="h-5 w-5 text-cyan-700" aria-hidden="true" />
                <span>{t.hero.ctaChat}</span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate("safety-guide")}
                className="focus-ring inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-base font-semibold text-slate-800 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <BookOpen className="h-5 w-5 text-blue-800" aria-hidden="true" />
                <span>{t.hero.ctaLearn}</span>
              </button>
            </div>
          </motion.div>

          {/* Right Column: Hero Visual Asset */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <div className="relative h-full min-h-[260px] overflow-hidden rounded-2xl border border-slate-200 bg-gradient-to-br from-blue-50 via-white to-cyan-50">
              {!imgFailed ? (
                <img
                  src="/src/assets/images/hero_cyber_safety_1795956813359.jpg"
                  alt={t.hero.imageAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="h-full w-full object-cover aspect-video lg:aspect-auto"
                />
              ) : (
                <div className="flex h-full min-h-[280px] flex-col items-center justify-center p-8 text-center">
                  <ShieldCheck className="h-16 w-16 text-blue-900" aria-hidden="true" />
                  <p className="mt-4 max-w-sm text-base font-semibold text-blue-950">
                    {t.hero.headline}
                  </p>
                </div>
              )}
            </div>
          </motion.div>
        </div>

        {/* 3-Step Explanation Strip: Identify, Understand, Protect */}
        <div className="mt-12 border-t border-slate-200 pt-10">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-10">
            {t.hero.steps.map((step) => (
              <div key={step.num} className="flex flex-col">
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-sm font-semibold tabular-nums text-cyan-700">
                    {step.num}.
                  </span>
                  <h2 className="text-xl font-bold text-blue-950">{step.title}</h2>
                </div>
                <p className="mt-2.5 text-base leading-relaxed text-slate-700">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
