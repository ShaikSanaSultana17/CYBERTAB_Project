import { useEffect, useState } from "react";
import { AccessibilityBar } from "./components/AccessibilityBar";
import { AwarenessSection } from "./components/AwarenessSection";
import { CyberSafetyAgent } from "./components/CyberSafetyAgent";
import { CyberSafetyChatbot } from "./components/CyberSafetyChatbot";
import { Footer } from "./components/Footer";
import { HeroSection } from "./components/HeroSection";
import { Navbar } from "./components/Navbar";
import { ScamDetector } from "./components/ScamDetector";
import { LANGUAGES, TRANSLATIONS } from "./i18n/translations";
import type { LanguageCode } from "./types/cybertab";

export default function App() {
  const [language, setLanguage] = useState<LanguageCode>("en");
  const [largeText, setLargeText] = useState<boolean>(false);

  const t = TRANSLATIONS[language];
  const langMeta = LANGUAGES.find((l) => l.code === language) ?? LANGUAGES[0];
  const isRtl = langMeta.dir === "rtl";

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = isRtl ? "rtl" : "ltr";
  }, [language, isRtl]);

  useEffect(() => {
    if (largeText) {
      document.documentElement.classList.add("text-scale-large");
    } else {
      document.documentElement.classList.remove("text-scale-large");
    }
  }, [largeText]);

  const handleNavigate = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-blue-900 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <Navbar t={t} onNavigate={handleNavigate} />

      <AccessibilityBar
        language={language}
        onLanguageChange={setLanguage}
        largeText={largeText}
        onToggleLargeText={setLargeText}
        t={t}
      />

      <main id="main-content">
        <HeroSection t={t} isRtl={isRtl} onNavigate={handleNavigate} />

        <ScamDetector t={t} language={language} isRtl={isRtl} />

        <CyberSafetyAgent t={t} language={language} isRtl={isRtl} />

        <CyberSafetyChatbot t={t} language={language} />

        <AwarenessSection t={t} isRtl={isRtl} />
      </main>

      <Footer t={t} isRtl={isRtl} />
    </div>
  );
}
