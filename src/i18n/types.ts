import type { LanguageCode } from "../types/cybertab";

export interface LanguageMeta {
  code: LanguageCode;
  nativeName: string;
  englishName: string;
  dir: "ltr" | "rtl";
}

export interface ScamCardItem {
  id: string;
  title: string;
  summary: string;
  exampleTrick: string;
  realityCheck: string;
  tips: string[];
  imageKey: "upi" | "otp" | "impersonation";
}

export interface AgentPresetItem {
  label: string;
  text: string;
  flags: {
    moneyLost: boolean;
    sharedOtpOrPin: boolean;
    installedRemoteApp: boolean;
    clickedUnknownLink: boolean;
  };
}

export interface TranslationPack {
  nav: {
    home: string;
    detector: string;
    agent: string;
    chatbot: string;
    awareness: string;
    primaryCta: string;
  };
  accessibility: {
    languageLabel: string;
    textSizeLabel: string;
    normalSize: string;
    largeSize: string;
    helplineReminder: string;
  };
  hero: {
    eyebrow: string;
    headline: string;
    subtitle: string;
    ctaCheck: string;
    ctaChat: string;
    ctaLearn: string;
    steps: Array<{ num: string; title: string; desc: string }>;
    imageAlt: string;
  };
  detector: {
    heading: string;
    subheading: string;
    textLabel: string;
    textPlaceholder: string;
    sampleHeading: string;
    samples: Array<{ label: string; text: string }>;
    uploadLabel: string;
    uploadHint: string;
    uploadButton: string;
    removeImage: string;
    analyzeButton: string;
    analyzingButton: string;
    clearButton: string;
    safetyNotice: string;
    resultHeading: string;
    riskLabels: {
      "High Risk": string;
      Suspicious: string;
      "Low Risk": string;
    };
    categoryLabel: string;
    warningSignsTitle: string;
    recommendationsTitle: string;
    disclaimerHeading: string;
    aiDisclaimerFallback: string;
    generateComplaintBtn: string;
    complaintHint: string;
    validationEmpty: string;
    validationFileType: string;
    validationFileSize: string;
    fallbackError: string;
  };
  agent: {
    eyebrow: string;
    heading: string;
    subheading: string;
    situationLabel: string;
    situationPlaceholder: string;
    presetHeading: string;
    presets: AgentPresetItem[];
    flagsLegend: string;
    flagMoneyLost: string;
    flagSharedOtp: string;
    flagRemoteApp: string;
    flagClickedLink: string;
    runButton: string;
    runningButton: string;
    readyHeading: string;
    readyBody: string;
    investigatingLabel: string;
    stepsHeading: string;
    urgencyLabels: {
      "Immediate Action": string;
      Caution: string;
      Guidance: string;
    };
    validationEmpty: string;
    fallbackError: string;
  };
  complaint: {
    heading: string;
    subheading: string;
    draftNoticeTitle: string;
    draftNoticeBody: string;
    stepFormLabel: string;
    stepReviewLabel: string;
    fullName: string;
    phoneNumber: string;
    email: string;
    cityState: string;
    incidentDate: string;
    incidentTime: string;
    channel: string;
    channels: string[];
    hasFinancialLoss: string;
    yesLabel: string;
    noLabel: string;
    amountLostInr: string;
    transactionId: string;
    bankOrWallet: string;
    suspectIdentifier: string;
    incidentDescription: string;
    evidenceNotes: string;
    evidenceNotesHint: string;
    reviewButton: string;
    backToEditButton: string;
    downloadPdfButton: string;
    closeComplaintButton: string;
    pdfSuccessMessage: string;
    pdfErrorMessage: string;
    validationRequired: string;
    previewTitle: string;
    previewSubtitle: string;
    sectionComplainant: string;
    sectionIncident: string;
    sectionFinancial: string;
    sectionDescription: string;
    sectionEvidence: string;
    sectionChannels: string;
    notProvided: string;
    officialChannelNote: string;
    fieldAnalyzedAt: string;
    fieldRiskAssessment: string;
    fieldCategory: string;
    fieldSubmittedText: string;
    fieldScreenshot: string;
    screenshotAttachedLabel: string;
    pageLabel: string;
    ofLabel: string;
  };
  chatbot: {
    heading: string;
    subheading: string;
    languageSyncLabel: string;
    welcomeMessage: string;
    suggestedHeading: string;
    suggestedQuestions: string[];
    inputPlaceholder: string;
    sendButton: string;
    thinkingLabel: string;
    errorRetry: string;
    clearChat: string;
    fallbackError: string;
  };
  awareness: {
    heading: string;
    subheading: string;
    trickLabel: string;
    truthLabel: string;
    tipsLabel: string;
    cards: ScamCardItem[];
    emergencyHeading: string;
    emergencySubheading: string;
    helplineBadge: string;
    emergencySteps: Array<{ title: string; detail: string }>;
  };
  footer: {
    tagline: string;
    links: {
      about: string;
      privacy: string;
      terms: string;
      resources: string;
      contact: string;
    };
    copyright: string;
    helplineNote: string;
    modalClose: string;
    modalContent: {
      about: { title: string; paragraphs: string[] };
      privacy: { title: string; paragraphs: string[] };
      terms: { title: string; paragraphs: string[] };
      resources: { title: string; paragraphs: string[] };
      contact: { title: string; paragraphs: string[] };
    };
  };
}
