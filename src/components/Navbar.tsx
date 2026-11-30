import { Menu, X } from "lucide-react";
import { useState } from "react";
import type { TranslationPack } from "../i18n/translations";

interface NavbarProps {
  t: TranslationPack;
  onNavigate: (sectionId: string) => void;
}

export function CyberTabLogo({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <img
      src="/assets/aistudio/image_15a5ee9c.png"
      alt="CyberTab logo"
      referrerPolicy="no-referrer"
      className={`${className} rounded-lg object-cover`}
    />
  );
}

export function Navbar({ t, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick("home");
          }}
          className="focus-ring flex items-center gap-2.5 text-xl font-extrabold tracking-tight text-blue-950 whitespace-nowrap shrink-0"
        >
          <CyberTabLogo className="h-9 w-9 shrink-0" />
          <span>CyberTab</span>
        </a>

        {/* Zone 2: 4 Clean Single-Line Nav Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-700"
        >
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick("home");
            }}
            className="focus-ring py-1 hover:text-blue-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            {t.nav.home}
          </a>
          <a
            href="#scam-detector"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick("scam-detector");
            }}
            className="focus-ring py-1 hover:text-blue-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            {t.nav.detector}
          </a>
          <a
            href="#ai-agent"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick("ai-agent");
            }}
            className="focus-ring py-1 hover:text-blue-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            {t.nav.agent}
          </a>
          <a
            href="#ai-assistant"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick("ai-assistant");
            }}
            className="focus-ring py-1 hover:text-blue-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            {t.nav.chatbot}
          </a>
          <a
            href="#safety-guide"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick("safety-guide");
            }}
            className="focus-ring py-1 hover:text-blue-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            {t.nav.awareness}
          </a>
        </nav>

        {/* Zone 3: 1 Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleNavClick("scam-detector")}
            className="focus-ring hidden sm:inline-flex min-h-[40px] items-center justify-center rounded-lg bg-blue-900 px-5 py-2 text-sm font-semibold text-white hover:bg-blue-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {t.nav.primaryCta}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="focus-ring inline-flex md:hidden min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-slate-200 text-slate-800 hover:bg-slate-50 cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="border-t border-slate-200 bg-white px-4 py-4 md:hidden"
        >
          <div className="flex flex-col gap-2">
            <button
              type="button"
              onClick={() => handleNavClick("home")}
              className="focus-ring min-h-[44px] w-full rounded-lg px-3 py-2 text-left text-base font-medium text-slate-800 hover:bg-blue-50 hover:text-blue-900 cursor-pointer"
            >
              {t.nav.home}
            </button>
            <button
              type="button"
              onClick={() => handleNavClick("scam-detector")}
              className="focus-ring min-h-[44px] w-full rounded-lg px-3 py-2 text-left text-base font-medium text-slate-800 hover:bg-blue-50 hover:text-blue-900 cursor-pointer"
            >
              {t.nav.detector}
            </button>
            <button
              type="button"
              onClick={() => handleNavClick("ai-agent")}
              className="focus-ring min-h-[44px] w-full rounded-lg px-3 py-2 text-left text-base font-medium text-slate-800 hover:bg-blue-50 hover:text-blue-900 cursor-pointer"
            >
              {t.nav.agent}
            </button>
            <button
              type="button"
              onClick={() => handleNavClick("ai-assistant")}
              className="focus-ring min-h-[44px] w-full rounded-lg px-3 py-2 text-left text-base font-medium text-slate-800 hover:bg-blue-50 hover:text-blue-900 cursor-pointer"
            >
              {t.nav.chatbot}
            </button>
            <button
              type="button"
              onClick={() => handleNavClick("safety-guide")}
              className="focus-ring min-h-[44px] w-full rounded-lg px-3 py-2 text-left text-base font-medium text-slate-800 hover:bg-blue-50 hover:text-blue-900 cursor-pointer"
            >
              {t.nav.awareness}
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
