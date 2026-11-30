import { X } from "lucide-react";
import { useEffect, useState } from "react";
import type { TranslationPack } from "../i18n/translations";
import { CyberTabLogo } from "./Navbar";

type FooterModalKey = keyof TranslationPack["footer"]["modalContent"];

interface FooterProps {
  t: TranslationPack;
  isRtl: boolean;
}

export function Footer({ t, isRtl }: FooterProps) {
  const f = t.footer;
  const [activeModal, setActiveModal] = useState<FooterModalKey | null>(null);

  useEffect(() => {
    if (!activeModal) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveModal(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeModal]);

  const modalData = activeModal ? f.modalContent[activeModal] : null;

  return (
    <>
      <footer
        dir={isRtl ? "rtl" : "ltr"}
        className="bg-white text-slate-700"
      >
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-8 border-b border-slate-200 pb-8 md:flex-row md:items-center">
            <div className="max-w-md">
              <div className="flex items-center gap-2.5 text-lg font-extrabold text-blue-950">
                <CyberTabLogo className="h-8 w-8 shrink-0" />
                <span>CyberTab</span>
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                {f.tagline}
              </p>
            </div>

            <nav
              aria-label="Footer Links"
              className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm font-medium text-blue-900"
            >
              {(
                [
                  ["about", f.links.about],
                  ["privacy", f.links.privacy],
                  ["terms", f.links.terms],
                  ["resources", f.links.resources],
                  ["contact", f.links.contact],
                ] as Array<[FooterModalKey, string]>
              ).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setActiveModal(key)}
                  className="focus-ring py-1 hover:underline underline-offset-4 cursor-pointer"
                >
                  {label}
                </button>
              ))}
            </nav>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-500">
            <p>{f.copyright}</p>
            <p className="tabular-nums">{t.accessibility.helplineReminder}</p>
          </div>
        </div>
      </footer>

      {/* Accessible Info Modal */}
      {modalData && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="footer-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4"
          onClick={() => setActiveModal(null)}
        >
          <div
            dir={isRtl ? "rtl" : "ltr"}
            className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-xl sm:p-7"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4">
              <h3
                id="footer-modal-title"
                className="text-xl font-extrabold text-blue-950"
              >
                {modalData.title}
              </h3>
              <button
                type="button"
                onClick={() => setActiveModal(null)}
                aria-label={f.modalClose}
                className="focus-ring inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 cursor-pointer"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-4 space-y-3 text-base leading-relaxed text-slate-700">
              {modalData.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setActiveModal(null)}
                className="focus-ring min-h-[44px] rounded-xl bg-blue-900 px-5 py-2 text-sm font-semibold text-white hover:bg-blue-800 cursor-pointer"
              >
                {f.modalClose}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
