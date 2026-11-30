import type { LanguageCode } from "../types/cybertab";

export interface LanguageMeta {
  code: LanguageCode;
  nativeName: string;
  englishName: string;
  dir: "ltr" | "rtl";
}

export const LANGUAGES: LanguageMeta[] = [
  { code: "en", nativeName: "English", englishName: "English", dir: "ltr" },
  { code: "hi", nativeName: "हिन्दी", englishName: "Hindi", dir: "ltr" },
  { code: "te", nativeName: "తెలుగు", englishName: "Telugu", dir: "ltr" },
  { code: "ur", nativeName: "اردو", englishName: "Urdu", dir: "rtl" },
  { code: "ta", nativeName: "தமிழ்", englishName: "Tamil", dir: "ltr" },
  { code: "kn", nativeName: "ಕನ್ನಡ", englishName: "Kannada", dir: "ltr" },
  { code: "bn", nativeName: "বাংলা", englishName: "Bengali", dir: "ltr" },
  { code: "gu", nativeName: "ગુજરાતી", englishName: "Gujarati", dir: "ltr" },
  { code: "mr", nativeName: "मराठी", englishName: "Marathi", dir: "ltr" },
  { code: "ml", nativeName: "മലയാളം", englishName: "Malayalam", dir: "ltr" },
  { code: "pa", nativeName: "ਪੰਜਾਬੀ", englishName: "Punjabi", dir: "ltr" },
];

export interface ScamCardItem {
  id: string;
  title: string;
  summary: string;
  exampleTrick: string;
  realityCheck: string;
  tips: string[];
  imageKey: "upi" | "otp" | "impersonation";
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
    badge: string;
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
  };
  agent: {
    badge: string;
    heading: string;
    subheading: string;
    inputLabel: string;
    inputPlaceholder: string;
    presetHeading: string;
    presets: Array<{
      label: string;
      text: string;
      flags: {
        moneyLost: boolean;
        sharedOtpOrPin: boolean;
        installedRemoteApp: boolean;
        clickedUnknownLink: boolean;
      };
    }>;
    flagsLegend: string;
    flagMoneyLost: string;
    flagSharedOtp: string;
    flagRemoteApp: string;
    flagClickedLink: string;
    runButton: string;
    runningButton: string;
    readyTitle: string;
    readySubtitle: string;
    runningStatus: string;
    stepsHeading: string;
    validationEmpty: string;
    errorFallback: string;
    urgencyLabels: {
      "Immediate Action": string;
      Caution: string;
      Guidance: string;
    };
    toolLabels: {
      inspectUrlSafety: string;
      checkScamPatternDatabase: string;
      getOfficialSupportChannels: string;
      buildVictimActionChecklist: string;
    };
    toolSummaries: {
      inspectUrlSafety: string;
      checkScamPatternDatabaseMatched: string;
      checkScamPatternDatabaseNone: string;
      getOfficialSupportChannels: string;
      buildVictimActionChecklist: string;
    };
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
    validationRequired: string;
    previewTitle: string;
    previewSubtitle: string;
    sectionComplainant: string;
    sectionIncident: string;
    sectionFinancial: string;
    sectionDescription: string;
    sectionEvidence: string;
    sectionChannels: string;
    fieldAnalyzedAt: string;
    fieldRiskAssessment: string;
    fieldCategory: string;
    fieldSubmittedText: string;
    fieldScreenshot: string;
    notProvided: string;
    officialChannelNote: string;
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
  };
  awareness: {
    heading: string;
    subheading: string;
    trickLabel: string;
    truthLabel: string;
    tipsLabel: string;
    helpline247: string;
    cards: ScamCardItem[];
    emergencyHeading: string;
    emergencySubheading: string;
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

const ENGLISH_PACK: TranslationPack = {
  nav: {
    home: "Home",
    detector: "Check a Scam",
    agent: "AI Agent",
    chatbot: "AI Assistant",
    awareness: "Safety Guide",
    primaryCta: "Check a Scam",
  },
  accessibility: {
    languageLabel: "Language",
    textSizeLabel: "Text Size",
    normalSize: "Normal",
    largeSize: "Large",
    helplineReminder: "National Cybercrime Helpline: 1930 · cybercrime.gov.in",
  },
  hero: {
    badge: "CyberTab · India Digital Citizen Support",
    headline: "Stay Alert. Stay Protected. Stay Cyber Safe.",
    subtitle:
      "CyberTab helps citizens across India spot suspicious messages, understand online fraud tricks in plain language, and prepare official complaint drafts with confidence.",
    ctaCheck: "Check a Scam",
    ctaChat: "Chat with AI",
    ctaLearn: "Learn Cyber Safety",
    steps: [
      {
        num: "01",
        title: "Identify",
        desc: "Paste any suspicious SMS, WhatsApp text, link, or upload a screenshot for instant AI analysis.",
      },
      {
        num: "02",
        title: "Understand",
        desc: "Read clear warning signs and practical safety steps in everyday language without confusing jargon.",
      },
      {
        num: "03",
        title: "Protect",
        desc: "Learn how common Indian scams work and prepare a structured complaint draft when needed.",
      },
    ],
    imageAlt: "An Indian couple in their late 50s calmly reviewing information together on a tablet at home",
  },
  detector: {
    heading: "AI Scam Detector",
    subheading:
      "Paste a suspicious SMS, WhatsApp message, email, website link, or upload a screenshot. Never click unknown links directly.",
    textLabel: "Suspicious message, email, or link",
    textPlaceholder:
      "Example: 'Dear Customer, your electricity connection will be disconnected tonight at 9 PM. Update bill at...' or paste a link here.",
    sampleHeading: "Try an example message:",
    samples: [
      {
        label: "Electricity Bill SMS",
        text: "URGENT: Your household electricity power will be disconnected tonight at 9:30 PM because your previous month bill update failed. Call officer immediately on 98XXXXXX12 or click http://bit.ly/power-bill-kyc to pay Rs 12.",
      },
      {
        label: "Bank KYC Update",
        text: "Dear SBI User, Your YONO account has been temporarily blocked due to pending PAN KYC. Update within 2 hours at http://sbi-kyc-verify-now.example.in or your account will be frozen.",
      },
      {
        label: "Fake Job Offer",
        text: "Congratulations! Earn Rs 3,500 daily working from home by liking YouTube videos. Pay a refundable Rs 999 registration fee via UPI to start today. Limited slots!",
      },
    ],
    uploadLabel: "Upload Screenshot (Optional)",
    uploadHint: "PNG, JPG, or WEBP up to 5 MB",
    uploadButton: "Choose Screenshot",
    removeImage: "Remove Image",
    analyzeButton: "Analyze for Scam Signs",
    analyzingButton: "Checking Message...",
    clearButton: "Clear",
    safetyNotice:
      "CyberTab never opens submitted website links automatically. All links are treated as plain text for your safety.",
    resultHeading: "Analysis Result",
    riskLabels: {
      "High Risk": "High Risk",
      Suspicious: "Suspicious",
      "Low Risk": "Low Risk",
    },
    categoryLabel: "Likely Pattern",
    warningSignsTitle: "Warning Signs Found",
    recommendationsTitle: "What You Should Do Next",
    disclaimerHeading: "Important Disclaimer",
    aiDisclaimerFallback:
      "AI analysis is for guidance and awareness only. It is never a guarantee that a message, caller, or website is completely safe. Always verify directly using official bank apps or helplines.",
    generateComplaintBtn: "Generate Complaint File",
    complaintHint:
      "Need to report this incident? Prepare a structured complaint PDF draft for your personal review.",
    validationEmpty: "Please paste a message, link, or upload a screenshot first.",
    validationFileType: "Please upload a valid PNG, JPG, or WEBP image.",
    validationFileSize: "The selected screenshot is larger than 5 MB. Please choose a smaller image.",
  },
  agent: {
    badge: "Autonomous Multi-Step Investigation",
    heading: "AI Cyber Safety Agent",
    subheading:
      "Tell our AI Agent what happened. It automatically checks Indian scam patterns, safely inspects suspicious links without opening them, and builds a step-by-step protection plan tailored to your situation.",
    inputLabel: "Describe what happened",
    inputPlaceholder:
      "Example: Someone called me claiming to be from my bank and asked me to click a link or share an OTP...",
    presetHeading: "Try an example scenario:",
    presets: [
      {
        label: "Video Call 'Digital Arrest' Threat",
        text: "Someone called me on WhatsApp video claiming to be from Mumbai Police / CBI. They say my Aadhaar is linked to an illegal parcel and are asking me to transfer Rs 50,000 for verification.",
        flags: {
          moneyLost: false,
          sharedOtpOrPin: false,
          installedRemoteApp: false,
          clickedUnknownLink: false,
        },
      },
      {
        label: "Clicked Fake Bank KYC Link",
        text: "I received an SMS saying my SBI YONO account will be blocked today and I clicked bit.ly/sbi-kyc-update and entered my details.",
        flags: {
          moneyLost: false,
          sharedOtpOrPin: true,
          installedRemoteApp: false,
          clickedUnknownLink: true,
        },
      },
      {
        label: "Installed AnyDesk / Shared OTP",
        text: "A caller claiming to be from courier support asked me to install AnyDesk to receive my delivery and Rs 12,000 was deducted from my account.",
        flags: {
          moneyLost: true,
          sharedOtpOrPin: true,
          installedRemoteApp: true,
          clickedUnknownLink: false,
        },
      },
    ],
    flagsLegend: "Select anything that already happened (optional):",
    flagMoneyLost: "Money was deducted",
    flagSharedOtp: "Shared OTP or UPI PIN",
    flagRemoteApp: "Installed AnyDesk / TeamViewer",
    flagClickedLink: "Clicked an unknown link",
    runButton: "Run AI Safety Agent",
    runningButton: "Agent Investigating...",
    readyTitle: "Ready to Investigate",
    readySubtitle:
      "Describe your situation on the left. The CyberTab AI Agent will run safety checks and build a clear step-by-step action plan in your chosen language.",
    runningStatus: "AI Safety Agent is checking patterns and preparing your plan...",
    stepsHeading: "Agent Investigation Steps",
    validationEmpty: "Please describe what happened so the AI Safety Agent can help.",
    errorFallback:
      "The AI Safety Agent could not complete the investigation right now. Please try again.",
    urgencyLabels: {
      "Immediate Action": "Immediate Action",
      Caution: "Caution",
      Guidance: "Guidance",
    },
    toolLabels: {
      inspectUrlSafety: "Inspected Link Safely",
      checkScamPatternDatabase: "Checked Indian Scam Patterns",
      getOfficialSupportChannels: "Verified Official Helplines",
      buildVictimActionChecklist: "Built Tailored Protection Checklist",
    },
    toolSummaries: {
      inspectUrlSafety: 'Checked "{host}" safely in memory without opening it.',
      checkScamPatternDatabaseMatched: "Matched {count} known Indian scam pattern(s).",
      checkScamPatternDatabaseNone: "Reviewed situation against known Indian scam patterns.",
      getOfficialSupportChannels:
        "Retrieved National Helpline 1930, cybercrime.gov.in, and bank freeze instructions.",
      buildVictimActionChecklist: "Prepared {count} prioritized safety steps for this incident.",
    },
  },
  complaint: {
    heading: "Prepare Cybercrime Complaint Draft",
    subheading:
      "Fill in only the details you know accurately. CyberTab never invents missing facts, dates, or transaction numbers.",
    draftNoticeTitle: "Draft Document Notice",
    draftNoticeBody:
      "This generated PDF is a draft for your personal review. CyberTab does not submit complaints directly. Please file your official complaint on cybercrime.gov.in or by calling 1930.",
    stepFormLabel: "1. Enter Incident Details",
    stepReviewLabel: "2. Review & Download PDF",
    fullName: "Your Full Name",
    phoneNumber: "Mobile Number",
    email: "Email Address (Optional)",
    cityState: "City & State",
    incidentDate: "Date of Incident",
    incidentTime: "Approximate Time (Optional)",
    channel: "Where did this happen?",
    channels: [
      "SMS / Text Message",
      "WhatsApp",
      "Phone Call",
      "UPI / Payment App",
      "Website / Link",
      "Email",
      "Other",
    ],
    hasFinancialLoss: "Did you lose money in this incident?",
    yesLabel: "Yes, money was lost",
    noLabel: "No financial loss",
    amountLostInr: "Amount Lost (INR)",
    transactionId: "UPI Transaction ID / UTR Number",
    bankOrWallet: "Your Bank or Payment App Name",
    suspectIdentifier: "Scammer Phone Number / UPI ID / Website",
    incidentDescription: "What happened? (In your own words)",
    evidenceNotes: "Additional Evidence Details (Optional)",
    evidenceNotesHint: "For example: bank SMS alert reference, call recording saved, screenshot saved.",
    reviewButton: "Review Complaint Document",
    backToEditButton: "Edit Details",
    downloadPdfButton: "Download Complaint PDF",
    closeComplaintButton: "Hide Form",
    pdfSuccessMessage: "Your complaint draft PDF has been downloaded. Please review it carefully before submitting through official channels.",
    validationRequired: "Please enter your full name, mobile number, city/state, incident date, and description.",
    previewTitle: "CYBERCRIME COMPLAINT DRAFT",
    previewSubtitle: "Prepared for Personal Review & Official Submission (Helpline 1930 / cybercrime.gov.in)",
    sectionComplainant: "Complainant Details",
    sectionIncident: "Incident Summary",
    sectionFinancial: "Financial Transaction Details",
    sectionDescription: "Detailed Incident Description",
    sectionEvidence: "Evidence & Scam Analysis Reference",
    sectionChannels: "Official Submission Channels",
    fieldAnalyzedAt: "Analyzed On",
    fieldRiskAssessment: "AI Risk Indicator",
    fieldCategory: "Detected Pattern",
    fieldSubmittedText: "Submitted Message / Link (Plain Text)",
    fieldScreenshot: "Uploaded Screenshot File",
    notProvided: "Not provided by user",
    officialChannelNote:
      "This is a personal draft prepared using CyberTab. Please review all details carefully and submit officially at https://cybercrime.gov.in or by calling the National Cybercrime Helpline 1930 (available 24x7 across India), or by visiting your nearest Cyber Police Station.",
  },
  chatbot: {
    heading: "AI Cyber Safety Assistant",
    subheading:
      "Ask any question in simple language about suspicious calls, UPI payments, OTPs, or what to do after a scam.",
    languageSyncLabel: "Chat Language",
    welcomeMessage:
      "Namaste! I am your CyberTab safety guide. You can ask me anything about online scams, safe digital payments, or what steps to take if you clicked a wrong link. How can I help you today?",
    suggestedHeading: "Common Questions",
    suggestedQuestions: [
      "Someone asked me to enter my UPI PIN to receive money. Is this safe?",
      "I clicked a fake bank KYC link by mistake. What should I do right now?",
      "How do I recognize a fake 'Digital Arrest' police call?",
      "What number should I call immediately if money is stolen from my account?",
    ],
    inputPlaceholder: "Type your cyber safety question here...",
    sendButton: "Send",
    thinkingLabel: "Writing a clear answer...",
    errorRetry: "Try Again",
    clearChat: "New Chat",
  },
  awareness: {
    heading: "Common Online Scams in India",
    subheading:
      "Learn how fraudsters trick citizens, see real-life warning examples, and follow simple habits to protect your savings.",
    trickLabel: "What the scammer says",
    truthLabel: "The truth you should know",
    tipsLabel: "Simple ways to stay safe",
    helpline247: "24x7 Helpline",
    cards: [
      {
        id: "upi",
        title: "UPI & QR Code Fraud",
        summary: "Scammers trick people into entering their UPI PIN by promising cashback, refunds, or buyer payments.",
        exampleTrick: "I am sending you Rs 5,000 for your sofa. Just scan this QR code and enter your UPI PIN to receive it.",
        realityCheck: "You NEVER need to enter a UPI PIN or scan a QR code to receive money. Entering your PIN always sends money OUT of your account.",
        tips: [
          "Only enter your UPI PIN when you want to pay someone.",
          "Decline unexpected 'Collect Request' popups on Google Pay, PhonePe, or Paytm.",
          "Check your actual bank balance inside your official app.",
        ],
        imageKey: "upi",
      },
      {
        id: "phishing",
        title: "Phishing & Fake Bank KYC",
        summary: "Urgent SMS or WhatsApp alerts threaten that your bank account, SIM card, or electricity will stop tonight.",
        exampleTrick: "Your SBI KYC has expired. Click bit.ly/sbi-update within 2 hours or your account will be blocked.",
        realityCheck: "Banks never ask you to update KYC through shortened links in SMS or WhatsApp. Lookalike websites steal your login and card details.",
        tips: [
          "Never tap unknown links in SMS or WhatsApp messages.",
          "Visit your bank branch or use only the official bank app from Play Store / App Store.",
          "Check the sender name and website spelling carefully.",
        ],
        imageKey: "otp",
      },
      {
        id: "otp",
        title: "OTP & Screen-Sharing Scams",
        summary: "Callers posing as courier staff, customer care, or bank officers ask for your OTP or ask you to install screen-sharing apps.",
        exampleTrick: "Sir, your courier is stuck. Please install AnyDesk / TeamViewer or read out the 6-digit OTP to verify.",
        realityCheck: "Sharing an OTP lets criminals approve payments from your account. Screen-sharing apps let strangers watch everything on your phone screen.",
        tips: [
          "Never read out an OTP to anyone on a phone call, even if they sound polite or urgent.",
          "Never install remote-access apps (AnyDesk, TeamViewer, QuickSupport) when asked by a stranger.",
          "Hang up and call the official helpline printed on the back of your bank card.",
        ],
        imageKey: "otp",
      },
      {
        id: "jobs",
        title: "Fake Job & Task Offers",
        summary: "Messages promise easy daily income for liking videos, rating hotels, or packing items from home.",
        exampleTrick: "Earn Rs 3,000 daily part-time! Complete small Telegram tasks and deposit Rs 2,000 to unlock bigger payouts.",
        realityCheck: "Genuine employers never ask you to pay registration fees or security deposits before giving you work.",
        tips: [
          "Ignore unsolicited WhatsApp or Telegram work-from-home offers.",
          "Never send money to 'unlock' a bigger payout or salary.",
          "Verify job openings only on official company websites.",
        ],
        imageKey: "impersonation",
      },
      {
        id: "impersonation",
        title: "Impersonation & 'Digital Arrest' Scams",
        summary: "Fraudsters pretend to be CBI, police, customs, or TRAI officers on video calls claiming your Aadhaar or parcel is linked to a crime.",
        exampleTrick: "This is Mumbai Cyber Crime Police. You are under 'Digital Arrest'. Stay on Skype video call and transfer money to verify your account.",
        realityCheck: "Indian Police, CBI, and courts NEVER conduct 'Digital Arrests' on WhatsApp or Skype, and NEVER ask citizens to transfer money for verification.",
        tips: [
          "Stay calm. Disconnect the call immediately and talk to a family member.",
          "Remember: 'Digital Arrest' does not exist under Indian law.",
          "Report threatening impersonation calls to 1930 or your local police.",
        ],
        imageKey: "impersonation",
      },
      {
        id: "shopping",
        title: "Online Shopping & Delivery Fraud",
        summary: "Fake ads on social media offer branded phones, sarees, or electronics at 80% off, or demand small delivery fees via links.",
        exampleTrick: "Festive Mega Sale! Branded Smart TV for Rs 4,999 only—pay online now, no Cash on Delivery.",
        realityCheck: "Scam websites copy photos of real stores and disappear once you pay. Fake courier SMS messages also steal card details for a Rs 5 re-delivery fee.",
        tips: [
          "Be cautious of prices that look too good to be true.",
          "Prefer trusted marketplaces and check web addresses carefully.",
          "Do not pay courier 'address update' fees through random SMS links.",
        ],
        imageKey: "upi",
      },
    ],
    emergencyHeading: "Emergency Action: What To Do If Fraud Happens",
    emergencySubheading:
      "Acting within the first 1 to 2 hours gives authorities the best chance to freeze stolen money.",
    emergencySteps: [
      {
        title: "Call 1930 Immediately",
        detail:
          "Dial the National Cybercrime Helpline 1930 (toll-free, 24x7) right away so banks can attempt to hold the transferred money.",
      },
      {
        title: "Report at cybercrime.gov.in",
        detail:
          "File an official report on the Government of India National Cyber Crime Reporting Portal with your transaction ID and screenshots.",
      },
      {
        title: "Block Card, UPI & NetBanking",
        detail:
          "Call your bank's official customer care number immediately to freeze your debit/credit card, UPI ID, or compromised bank account.",
      },
      {
        title: "Save All Evidence",
        detail:
          "Take screenshots of messages, caller numbers, UPI transaction IDs (UTR), and website addresses without deleting anything.",
      },
    ],
  },
  footer: {
    tagline: "Empowering India's digital citizens—especially senior citizens and families—to stay safe online.",
    links: {
      about: "About CyberTab",
      privacy: "Privacy Policy",
      terms: "Terms and Conditions",
      resources: "Cyber Safety Resources",
      contact: "Contact and Support",
    },
    copyright: "CyberTab · Citizen Cyber Safety Initiative",
    modalClose: "Close",
    modalContent: {
      about: {
        title: "About CyberTab",
        paragraphs: [
          "CyberTab is an AI-powered scam awareness and victim-support platform designed for India's digital citizens, with special focus on clarity for adults aged 50–60 and first-time internet users.",
          "Our goal is to help citizens spot warning signs in suspicious messages or screenshots, ask safety questions in their preferred Indian language, and prepare structured draft documents for official reporting.",
        ],
      },
      privacy: {
        title: "Privacy Policy",
        paragraphs: [
          "Messages, links, and screenshots submitted to the Scam Detector or AI Assistant are sent securely to our server solely to generate your requested safety analysis.",
          "Complaint PDF drafts are created directly in your browser on your own device. CyberTab does not sell personal information or publish your complaint details.",
          "Please avoid sharing sensitive banking passwords, full card numbers, PINs, or OTPs inside any text box.",
        ],
      },
      terms: {
        title: "Terms and Conditions",
        paragraphs: [
          "CyberTab provides AI-assisted educational guidance and risk indicators for awareness purposes only. AI analysis is never a guarantee that any message, caller, or website is safe.",
          "Generated complaint PDFs are personal drafts for your review and must be verified and submitted by you through official government portals (cybercrime.gov.in or Helpline 1930).",
          "CyberTab is not a law enforcement agency or bank and cannot freeze accounts or recover funds directly.",
        ],
      },
      resources: {
        title: "Official Cyber Safety Resources",
        paragraphs: [
          "National Cybercrime Helpline: Call 1930 (24x7 across India for financial cyber fraud).",
          "National Cyber Crime Reporting Portal: https://cybercrime.gov.in",
          "RBI Sachet Portal (Report illegal financial schemes): https://sachet.rbi.org.in",
          "Chakshu (Report suspected fraud communications on Sanchar Saathi): https://sancharsaathi.gov.in",
        ],
      },
      contact: {
        title: "Contact and Support",
        paragraphs: [
          "If you are currently facing an active financial scam, please call 1930 immediately and contact your bank's official helpline first.",
          "For general guidance on using CyberTab, use our AI Cyber Safety Assistant on this page in English, Hindi, Telugu, Urdu, Tamil, Kannada, Bengali, Gujarati, Marathi, Malayalam, or Punjabi.",
          "Support Desk Email: support@cybertab-safety.example.in (Citizen Awareness Helpdesk)",
        ],
      },
    },
  },
};

export const TRANSLATIONS: Record<LanguageCode, TranslationPack> = {
  en: ENGLISH_PACK,

  hi: {
    ...ENGLISH_PACK,
    nav: {
      home: "होम",
      detector: "स्कैम जांचें",
      agent: "AI एजेंट",
      chatbot: "AI सहायक",
      awareness: "सुरक्षा गाइड",
      primaryCta: "स्कैम जांचें",
    },
    accessibility: {
      languageLabel: "भाषा",
      textSizeLabel: "अक्षर का आकार",
      normalSize: "सामान्य",
      largeSize: "बड़ा",
      helplineReminder: "राष्ट्रीय साइबर क्राइम हेल्पलाइन: 1930 · cybercrime.gov.in",
    },
    hero: {
      badge: "CyberTab · भारतीय डिजिटल नागरिक सहायता",
      headline: "सतर्क रहें। सुरक्षित रहें। साइबर सुरक्षित रहें।",
      subtitle:
        "CyberTab भारत के नागरिकों को संदिग्ध संदेशों को पहचानने, ऑनलाइन धोखाधड़ी के तरीकों को सरल भाषा में समझने और शिकायत का ड्राफ्ट तैयार करने में मदद करता है।",
      ctaCheck: "स्कैम जांचें",
      ctaChat: "AI से बात करें",
      ctaLearn: "साइबर सुरक्षा सीखें",
      steps: [
        {
          num: "01",
          title: "पहचानें",
          desc: "कोई भी संदिग्ध SMS, व्हाट्सएप संदेश, लिंक पेस्ट करें या स्क्रीनशॉट अपलोड करें।",
        },
        {
          num: "02",
          title: "समझें",
          desc: "बिना कठिन तकनीकी शब्दों के आसान भाषा में खतरे के संकेत और सुरक्षा के उपाय जानें।",
        },
        {
          num: "03",
          title: "बचाव करें",
          desc: "सामान्य भारतीय साइबर ठगी के तरीकों को जानें और जरूरत पड़ने पर शिकायत ड्राफ्ट तैयार करें।",
        },
      ],
      imageAlt: "एक भारतीय वरिष्ठ दंपति घर पर शांति से टैबलेट पर जानकारी देखते हुए",
    },
    detector: {
      ...ENGLISH_PACK.detector,
      heading: "AI स्कैम डिटेक्टर",
      subheading:
        "संदिग्ध SMS, व्हाट्सएप संदेश, ईमेल, लिंक पेस्ट करें या स्क्रीनशॉट अपलोड करें। अनजान लिंक पर सीधे क्लिक न करें।",
      textLabel: "संदिग्ध संदेश, ईमेल या लिंक",
      textPlaceholder: "यहाँ संदिग्ध संदेश या लिंक पेस्ट करें...",
      sampleHeading: "उदाहरण संदेश आज़माएं:",
      uploadLabel: "स्क्रीनशॉट अपलोड करें (वैकल्पिक)",
      uploadHint: "PNG, JPG या WEBP (अधिकतम 5 MB)",
      uploadButton: "स्क्रीनशॉट चुनें",
      removeImage: "फ़ोटो हटाएं",
      analyzeButton: "स्कैम के संकेत जांचें",
      analyzingButton: "जांच हो रही है...",
      clearButton: "साफ़ करें",
      safetyNotice:
        "CyberTab किसी भी संदिग्ध लिंक को अपने आप नहीं खोलता। आपकी सुरक्षा के लिए लिंक को केवल सामान्य टेक्स्ट माना जाता है।",
      resultHeading: "जांच का परिणाम",
      riskLabels: {
        "High Risk": "उच्च जोखिम (High Risk)",
        Suspicious: "संदिग्ध (Suspicious)",
        "Low Risk": "कम जोखिम (Low Risk)",
      },
      categoryLabel: "संभावित श्रेणी",
      warningSignsTitle: "पाए गए खतरे के संकेत",
      recommendationsTitle: "आपको आगे क्या करना चाहिए",
      disclaimerHeading: "महत्वपूर्ण अस्वीकरण",
      aiDisclaimerFallback:
        "AI विश्लेषण केवल जागरूकता और मार्गदर्शन के लिए है। यह इस बात की गारंटी नहीं है कि कोई संदेश या वेबसाइट पूरी तरह सुरक्षित है।",
      generateComplaintBtn: "Generate Complaint File",
      complaintHint: "क्या आप इस घटना की शिकायत दर्ज करना चाहते हैं? समीक्षा के लिए शिकायत PDF ड्राफ्ट तैयार करें।",
      validationEmpty: "कृपया पहले कोई संदेश, लिंक पेस्ट करें या स्क्रीनशॉट अपलोड करें।",
    },
    agent: {
      ...ENGLISH_PACK.agent,
      badge: "स्वचालित बहु-चरणीय जांच",
      heading: "AI साइबर सुरक्षा एजेंट",
      subheading:
        "हमारे AI एजेंट को बताएं कि क्या हुआ। यह भारतीय स्कैम पैटर्न की जांच करता है, संदिग्ध लिंक को बिना खोले सुरक्षित रूप से जांचता है, और आपकी स्थिति के अनुसार चरण-दर-चरण सुरक्षा योजना बनाता है।",
      inputLabel: "बताएं कि क्या हुआ",
      inputPlaceholder:
        "उदाहरण: किसी ने बैंक अधिकारी बनकर फोन किया और लिंक पर क्लिक करने या OTP बताने को कहा...",
      presetHeading: "उदाहरण स्थिति आज़माएं:",
      presets: [
        {
          label: "वीडियो कॉल 'डिजिटल अरेस्ट' धमकी",
          text: "Someone called me on WhatsApp video claiming to be from Mumbai Police / CBI. They say my Aadhaar is linked to an illegal parcel and are asking me to transfer Rs 50,000 for verification.",
          flags: { moneyLost: false, sharedOtpOrPin: false, installedRemoteApp: false, clickedUnknownLink: false },
        },
        {
          label: "नकली बैंक KYC लिंक पर क्लिक",
          text: "I received an SMS saying my SBI YONO account will be blocked today and I clicked bit.ly/sbi-kyc-update and entered my details.",
          flags: { moneyLost: false, sharedOtpOrPin: true, installedRemoteApp: false, clickedUnknownLink: true },
        },
        {
          label: "AnyDesk इंस्टॉल / OTP साझा",
          text: "A caller claiming to be from courier support asked me to install AnyDesk to receive my delivery and Rs 12,000 was deducted from my account.",
          flags: { moneyLost: true, sharedOtpOrPin: true, installedRemoteApp: true, clickedUnknownLink: false },
        },
      ],
      flagsLegend: "जो पहले ही हो चुका है उसे चुनें (वैकल्पिक):",
      flagMoneyLost: "पैसे कट गए हैं",
      flagSharedOtp: "OTP या UPI PIN साझा किया",
      flagRemoteApp: "AnyDesk / TeamViewer इंस्टॉल किया",
      flagClickedLink: "अनजान लिंक पर क्लिक किया",
      runButton: "AI सुरक्षा एजेंट चलाएं",
      runningButton: "एजेंट जांच कर रहा है...",
      readyTitle: "जांच के लिए तैयार",
      readySubtitle:
        "बाईं ओर अपनी स्थिति लिखें। CyberTab AI एजेंट सुरक्षा जांच करके आपकी चुनी हुई भाषा में स्पष्ट सुरक्षा योजना तैयार करेगा।",
      runningStatus: "AI सुरक्षा एजेंट पैटर्न जांच रहा है और आपकी योजना बना रहा है...",
      stepsHeading: "एजेंट जांच के चरण",
      validationEmpty: "कृपया बताएं कि क्या हुआ ताकि AI सुरक्षा एजेंट आपकी मदद कर सके।",
      errorFallback: "AI सुरक्षा एजेंट अभी जांच पूरी नहीं कर सका। कृपया पुनः प्रयास करें।",
      urgencyLabels: {
        "Immediate Action": "तत्काल कार्रवाई आवश्यक",
        Caution: "सावधानी आवश्यक",
        Guidance: "सुरक्षा मार्गदर्शन",
      },
      toolLabels: {
        inspectUrlSafety: "लिंक की सुरक्षित जांच की गई",
        checkScamPatternDatabase: "भारतीय स्कैम पैटर्न जांचे गए",
        getOfficialSupportChannels: "आधिकारिक हेल्पलाइन सत्यापित की गईं",
        buildVictimActionChecklist: "व्यक्तिगत सुरक्षा सूची तैयार की गई",
      },
      toolSummaries: {
        inspectUrlSafety: '"{host}" की मेमोरी में सुरक्षित जांच की गई (लिंक नहीं खोला गया)।',
        checkScamPatternDatabaseMatched: "{count} ज्ञात भारतीय स्कैम पैटर्न मिले।",
        checkScamPatternDatabaseNone: "ज्ञात भारतीय स्कैम पैटर्न से स्थिति की जांच की गई।",
        getOfficialSupportChannels: "राष्ट्रीय हेल्पलाइन 1930, cybercrime.gov.in और बैंक निर्देश प्राप्त किए गए।",
        buildVictimActionChecklist: "इस घटना के लिए {count} प्राथमिकता वाले सुरक्षा कदम तैयार किए गए।",
      },
    },
    complaint: {
      ...ENGLISH_PACK.complaint,
      heading: "साइबर क्राइम शिकायत ड्राफ्ट तैयार करें",
      subheading: "केवल वही जानकारी भरें जो आपको सही पता हो। CyberTab कोई भी जानकारी अपने मन से नहीं जोड़ता।",
      draftNoticeTitle: "ड्राफ्ट दस्तावेज़ सूचना",
      draftNoticeBody:
        "यह PDF केवल आपकी समीक्षा के लिए एक ड्राफ्ट है। कृपया आधिकारिक शिकायत cybercrime.gov.in पर या 1930 पर कॉल करके दर्ज करें।",
      fullName: "आपका पूरा नाम",
      phoneNumber: "मोबाइल नंबर",
      email: "ईमेल (वैकल्पिक)",
      cityState: "शहर और राज्य",
      incidentDate: "घटना की तारीख",
      incidentTime: "लगभग समय (वैकल्पिक)",
      channel: "यह घटना कहाँ हुई?",
      hasFinancialLoss: "क्या इस घटना में पैसे का नुकसान हुआ?",
      yesLabel: "हाँ, पैसे का नुकसान हुआ",
      noLabel: "कोई आर्थिक नुकसान नहीं हुआ",
      amountLostInr: "नुकसान की राशि (रुपये में)",
      transactionId: "UPI ट्रांजैक्शन ID / UTR नंबर",
      bankOrWallet: "आपके बैंक या पेमेंट ऐप का नाम",
      suspectIdentifier: "ठग का फोन नंबर / UPI ID / वेबसाइट",
      incidentDescription: "क्या हुआ? (अपने शब्दों में लिखें)",
      evidenceNotes: "अतिरिक्त सबूत का विवरण (वैकल्पिक)",
      reviewButton: "शिकायत दस्तावेज़ देखें",
      backToEditButton: "जानकारी बदलें",
      downloadPdfButton: "शिकायत PDF डाउनलोड करें",
      closeComplaintButton: "फ़ॉर्म बंद करें",
      pdfSuccessMessage: "आपका शिकायत ड्राफ्ट PDF डाउनलोड हो गया है। आधिकारिक पोर्टल पर जमा करने से पहले इसे ध्यान से पढ़ें।",
    },
    chatbot: {
      ...ENGLISH_PACK.chatbot,
      heading: "AI साइबर सुरक्षा सहायक",
      subheading: "संदिग्ध कॉल, UPI पेमेंट, OTP या ठगी के बाद क्या करें—इस बारे में सरल हिंदी में कोई भी सवाल पूछें।",
      languageSyncLabel: "चैट की भाषा",
      welcomeMessage:
        "नमस्ते! मैं आपका CyberTab सुरक्षा मार्गदर्शक हूँ। आप मुझसे ऑनलाइन ठगी, सुरक्षित डिजिटल भुगतान या गलत लिंक पर क्लिक होने पर क्या करें, इस बारे में कुछ भी पूछ सकते हैं।",
      suggestedHeading: "अक्सर पूछे जाने वाले सवाल",
      suggestedQuestions: [
        "किसी ने पैसे भेजने के लिए मुझसे UPI PIN डालने को कहा है। क्या यह सुरक्षित है?",
        "मुझसे गलती से नकली बैंक KYC लिंक पर क्लिक हो गया। मुझे अभी क्या करना चाहिए?",
        "नकली 'डिजिटल अरेस्ट' पुलिस कॉल को कैसे पहचानें?",
        "खाते से पैसे कटने पर तुरंत किस नंबर पर कॉल करना चाहिए?",
      ],
      inputPlaceholder: "अपना साइबर सुरक्षा सवाल यहाँ लिखें...",
      sendButton: "भेजें",
      thinkingLabel: "सरल उत्तर तैयार हो रहा है...",
      errorRetry: "पुनः प्रयास करें",
      clearChat: "नई चैट",
    },
    awareness: {
      ...ENGLISH_PACK.awareness,
      heading: "भारत में होने वाले आम ऑनलाइन स्कैम",
      subheading: "जानिए ठग लोगों को कैसे फंसाते हैं और अपनी मेहनत की कमाई को सुरक्षित रखने के आसान तरीके।",
      trickLabel: "ठग क्या कहता है",
      truthLabel: "असली सच्चाई",
      tipsLabel: "बचाव के आसान तरीके",
      helpline247: "24x7 हेल्पलाइन",
      emergencyHeading: "आपातकालीन कदम: ठगी होने पर तुरंत क्या करें",
      emergencySubheading: "पहले 1 से 2 घंटों के भीतर कार्रवाई करने से पैसे बचने की संभावना सबसे अधिक होती है।",
      emergencySteps: [
        {
          title: "तुरंत 1930 पर कॉल करें",
          detail: "बिना देर किए राष्ट्रीय साइबर क्राइम हेल्पलाइन 1930 (24x7 टोल-फ्री) पर कॉल करें ताकि बैंक पैसे रोकने की कोशिश कर सकें।",
        },
        {
          title: "cybercrime.gov.in पर रिपोर्ट करें",
          detail: "भारत सरकार के आधिकारिक पोर्टल पर ट्रांजैक्शन ID और स्क्रीनशॉट के साथ शिकायत दर्ज करें।",
        },
        {
          title: "बैंक कार्ड और UPI ब्लॉक कराएं",
          detail: "अपने बैंक के आधिकारिक कस्टमर केयर पर तुरंत कॉल करके कार्ड, UPI या खाता फ्रीज़ कराएं।",
        },
        {
          title: "सभी सबूत सुरक्षित रखें",
          detail: "संदेश, कॉल नंबर, UTR नंबर और वेबसाइट के स्क्रीनशॉट संभाल कर रखें, कुछ भी डिलीट न करें।",
        },
      ],
    },
    footer: {
      ...ENGLISH_PACK.footer,
      tagline: "भारत के डिजिटल नागरिकों—विशेषकर वरिष्ठ नागरिकों और परिवारों—को ऑनलाइन सुरक्षित रखने की पहल।",
      links: {
        about: "CyberTab के बारे में",
        privacy: "गोपनीयता नीति",
        terms: "नियम और शर्तें",
        resources: "साइबर सुरक्षा संसाधन",
        contact: "संपर्क और सहायता",
      },
      modalClose: "बंद करें",
    },
  },

  te: {
    ...ENGLISH_PACK,
    nav: {
      home: "హోమ్",
      detector: "స్కామ్ తనిఖీ",
      agent: "AI ఏజెంట్",
      chatbot: "AI సహాయకుడు",
      awareness: "భద్రతా గైడ్",
      primaryCta: "స్కామ్ తనిఖీ",
    },
    accessibility: {
      languageLabel: "భాష",
      textSizeLabel: "అక్షరాల పరిమాణం",
      normalSize: "సాధారణం",
      largeSize: "పెద్దది",
      helplineReminder: "జాతీయ సైబర్ క్రైమ్ హెల్ప్‌లైన్: 1930 · cybercrime.gov.in",
    },
    hero: {
      badge: "CyberTab · భారతీయ డిజిటల్ పౌర సహాయం",
      headline: "అప్రమత్తంగా ఉండండి. సురక్షితంగా ఉండండి. సైబర్ సేఫ్‌గా ఉండండి.",
      subtitle:
        "CyberTab భారతదేశ పౌరులకు అనుమానాస్పద సందేశాలను గుర్తించడంలో, ఆన్‌లైన్ మోసాలను సులభమైన భాషలో అర్థం చేసుకోవడంలో మరియు ఫిర్యాదు డ్రాఫ్ట్ తయారు చేయడంలో సహాయపడుతుంది.",
      ctaCheck: "స్కామ్ తనిఖీ చేయండి",
      ctaChat: "AI తో చాట్ చేయండి",
      ctaLearn: "సైబర్ భద్రత నేర్చుకోండి",
      steps: [
        {
          num: "01",
          title: "గుర్తించండి",
          desc: "అనుమానాస్పద SMS, వాట్సాప్ సందేశం, లింక్‌ను పేస్ట్ చేయండి లేదా స్క్రీన్‌షాట్ అప్‌లోడ్ చేయండి.",
        },
        {
          num: "02",
          title: "అర్థం చేసుకోండి",
          desc: "క్లిష్టమైన పదాలు లేకుండా సులభమైన భాషలో ప్రమాద సంకేతాలు మరియు భద్రతా సూచనలను చదవండి.",
        },
        {
          num: "03",
          title: "రక్షించుకోండి",
          desc: "భారతదేశంలో జరిగే ఆన్‌లైన్ మోసాల గురించి తెలుసుకోండి మరియు అవసరమైతే ఫిర్యాదు PDF డ్రాఫ్ట్ తయారు చేయండి.",
        },
      ],
      imageAlt: "ఇంట్లో టాబ్లెట్‌లో సమాచారాన్ని ప్రశాంతంగా చూస్తున్న భారతీయ సీనియర్ దంపతులు",
    },
    detector: {
      ...ENGLISH_PACK.detector,
      heading: "AI స్కామ్ డిటెక్టర్",
      subheading:
        "అనుమానాస్పద SMS, వాట్సాప్ మెసేజ్, ఇమెయిల్, లింక్ పేస్ట్ చేయండి లేదా స్క్రీన్‌షాట్ అప్‌లోడ్ చేయండి. తెలియని లింక్‌లను నేరుగా క్లిక్ చేయవద్దు.",
      textLabel: "అనుమానాస్పద సందేశం, ఇమెయిల్ లేదా లింక్",
      textPlaceholder: "అనుమానాస్పద సందేశం లేదా లింక్‌ను ఇక్కడ పేస్ట్ చేయండి...",
      uploadLabel: "స్క్రీన్‌షాట్ అప్‌లోడ్ చేయండి (ఐచ్ఛికం)",
      uploadButton: "స్క్రీన్‌షాట్ ఎంచుకోండి",
      removeImage: "చిత్రాన్ని తీసివేయండి",
      analyzeButton: "స్కామ్ సంకేతాలను తనిఖీ చేయండి",
      analyzingButton: "తనిఖీ చేస్తోంది...",
      clearButton: "క్లియర్",
      resultHeading: "విశ్లేషణ ఫలితం",
      riskLabels: {
        "High Risk": "అధిక ప్రమాదం (High Risk)",
        Suspicious: "అనుమానాస్పదం (Suspicious)",
        "Low Risk": "తక్కువ ప్రమాదం (Low Risk)",
      },
      warningSignsTitle: "గుర్తించిన హెచ్చరిక సంకేతాలు",
      recommendationsTitle: "మీరు తదుపరి ఏమి చేయాలి",
      disclaimerHeading: "ముఖ్యమైన గమనిక",
      generateComplaintBtn: "Generate Complaint File",
      complaintHint: "ఈ సంఘటనపై ఫిర్యాదు చేయాలనుకుంటున్నారా? సమీక్ష కోసం ఫిర్యాదు PDF డ్రాఫ్ట్ తయారు చేయండి.",
      validationEmpty: "దయచేసి ముందుగా సందేశం, లింక్ పేస్ట్ చేయండి లేదా స్క్రీన్‌షాట్ అప్‌లోడ్ చేయండి.",
    },
    agent: {
      ...ENGLISH_PACK.agent,
      badge: "స్వయంచాలక బహుళ-దశల విచారణ",
      heading: "AI సైబర్ భద్రతా ఏజెంట్",
      subheading:
        "ఏమి జరిగిందో మా AI ఏజెంట్‌కు చెప్పండి. ఇది భారతీయ మోసాల నమూనాలను తనిఖీ చేసి, లింక్‌లను తెరవకుండానే సురక్షితంగా పరిశీలించి మీ కోసం దశలవారీ భద్రతా ప్రణాళికను రూపొందిస్తుంది.",
      inputLabel: "ఏమి జరిగిందో వివరించండి",
      inputPlaceholder:
        "ఉదాహరణ: బ్యాంక్ నుండి మాట్లాడుతున్నానని ఒకరు కాల్ చేసి లింక్ క్లిక్ చేయమని లేదా OTP చెప్పమని అడిగారు...",
      presetHeading: "ఉదాహరణ పరిస్థితిని ప్రయత్నించండి:",
      presets: [
        {
          label: "వీడియో కాల్ 'డిజిటల్ అరెస్ట్' బెదిరింపు",
          text: "Someone called me on WhatsApp video claiming to be from Mumbai Police / CBI. They say my Aadhaar is linked to an illegal parcel and are asking me to transfer Rs 50,000 for verification.",
          flags: { moneyLost: false, sharedOtpOrPin: false, installedRemoteApp: false, clickedUnknownLink: false },
        },
        {
          label: "నకిలీ బ్యాంక్ KYC లింక్ క్లిక్ చేశారు",
          text: "I received an SMS saying my SBI YONO account will be blocked today and I clicked bit.ly/sbi-kyc-update and entered my details.",
          flags: { moneyLost: false, sharedOtpOrPin: true, installedRemoteApp: false, clickedUnknownLink: true },
        },
        {
          label: "AnyDesk ఇన్‌స్టాల్ / OTP షేర్ చేశారు",
          text: "A caller claiming to be from courier support asked me to install AnyDesk to receive my delivery and Rs 12,000 was deducted from my account.",
          flags: { moneyLost: true, sharedOtpOrPin: true, installedRemoteApp: true, clickedUnknownLink: false },
        },
      ],
      flagsLegend: "ఇప్పటికే జరిగిన వాటిని ఎంచుకోండి (ఐచ్ఛికం):",
      flagMoneyLost: "డబ్బు కట్ అయింది",
      flagSharedOtp: "OTP లేదా UPI PIN చెప్పారు",
      flagRemoteApp: "AnyDesk / TeamViewer ఇన్‌స్టాల్ చేశారు",
      flagClickedLink: "తెలియని లింక్ క్లిక్ చేశారు",
      runButton: "AI భద్రతా ఏజెంట్‌ను నడపండి",
      runningButton: "ఏజెంట్ విచారిస్తోంది...",
      readyTitle: "విచారణకు సిద్ధంగా ఉంది",
      readySubtitle:
        "ఎడమవైపు మీ పరిస్థితిని వివరించండి. CyberTab AI ఏజెంట్ భద్రతా తనిఖీలు చేసి మీరు ఎంచుకున్న భాషలో స్పష్టమైన కార్యాచరణ ప్రణాళికను ఇస్తుంది.",
      runningStatus: "AI భద్రతా ఏజెంట్ నమూనాలను తనిఖీ చేసి మీ ప్రణాళికను సిద్ధం చేస్తోంది...",
      stepsHeading: "ఏజెంట్ విచారణ దశలు",
      validationEmpty: "AI భద్రతా ఏజెంట్ సహాయం చేయడానికి దయచేసి ఏమి జరిగిందో వివరించండి.",
      errorFallback: "AI భద్రతా ఏజెంట్ విచారణను పూర్తి చేయలేకపోయింది. దయచేసి మళ్ళీ ప్రయత్నించండి.",
      urgencyLabels: {
        "Immediate Action": "తక్షణ చర్య అవసరం",
        Caution: "జాగ్రత్త అవసరం",
        Guidance: "భద్రతా మార్గదర్శనం",
      },
      toolLabels: {
        inspectUrlSafety: "లింక్ సురక్షితంగా పరిశీలించబడింది",
        checkScamPatternDatabase: "భారతీయ స్కామ్ నమూనాలు తనిఖీ చేయబడ్డాయి",
        getOfficialSupportChannels: "అధికారిక హెల్ప్‌లైన్లు ధృవీకరించబడ్డాయి",
        buildVictimActionChecklist: "ప్రత్యేక భద్రతా జాబితా రూపొందించబడింది",
      },
      toolSummaries: {
        inspectUrlSafety: '"{host}" ను తెరవకుండానే సురక్షితంగా పరిశీలించబడింది.',
        checkScamPatternDatabaseMatched: "{count} తెలిసిన భారతీయ స్కామ్ నమూనాలు సరిపోలాయి.",
        checkScamPatternDatabaseNone: "తెలిసిన భారతీయ స్కామ్ నమూనాలతో పరిస్థితిని పరిశీలించింది.",
        getOfficialSupportChannels: "జాతీయ హెల్ప్‌లైన్ 1930, cybercrime.gov.in మరియు బ్యాంక్ సూచనలు పొందబడ్డాయి.",
        buildVictimActionChecklist: "ఈ సంఘటన కోసం {count} ప్రాధాన్యత భద్రతా దశలు సిద్ధం చేయబడ్డాయి.",
      },
    },
    complaint: {
      ...ENGLISH_PACK.complaint,
      heading: "సైబర్ క్రైమ్ ఫిర్యాదు డ్రాఫ్ట్ తయారు చేయండి",
      subheading: "మీకు ఖచ్చితంగా తెలిసిన వివరాలను మాత్రమే నమోదు చేయండి. CyberTab స్వంతంగా సమాచారాన్ని జోడించదు.",
      draftNoticeTitle: "డ్రాఫ్ట్ పత్రం గమనిక",
      draftNoticeBody:
        "ఈ PDF మీ సమీక్ష కోసం డ్రాఫ్ట్ మాత్రమే. దయచేసి cybercrime.gov.in లో లేదా 1930 కు కాల్ చేసి అధికారిక ఫిర్యాదు నమోదు చేయండి.",
      fullName: "మీ పూర్తి పేరు",
      phoneNumber: "మొబైల్ నంబర్",
      email: "ఇమెయిల్ (ఐచ్ఛికం)",
      cityState: "నగరం మరియు రాష్ట్రం",
      incidentDate: "సంఘటన తేదీ",
      incidentTime: "సుమారు సమయం (ఐచ్ఛికం)",
      channel: "ఇది ఎక్కడ జరిగింది?",
      hasFinancialLoss: "ఈ సంఘటనలో డబ్బు నష్టపోయారా?",
      yesLabel: "అవును, డబ్బు నష్టపోయాను",
      noLabel: "ఆర్థిక నష్టం లేదు",
      amountLostInr: "నష్టపోయిన మొత్తం (INR)",
      transactionId: "UPI ట్రాన్సాక్షన్ ID / UTR నంబర్",
      bankOrWallet: "మీ బ్యాంక్ లేదా పేమెంట్ యాప్ పేరు",
      suspectIdentifier: "మోసగాడి ఫోన్ నంబర్ / UPI ID / వెబ్‌సైట్",
      incidentDescription: "ఏమి జరిగింది? (మీ స్వంత మాటల్లో)",
      evidenceNotes: "అదనపు ఆధారాల వివరాలు (ఐచ్ఛికం)",
      reviewButton: "ఫిర్యాదు పత్రాన్ని సమీక్షించండి",
      backToEditButton: "వివరాలు మార్చండి",
      downloadPdfButton: "ఫిర్యాదు PDF డౌన్‌లోడ్ చేయండి",
      closeComplaintButton: "ఫారమ్ మూసివేయండి",
      pdfSuccessMessage: "మీ ఫిర్యాదు డ్రాఫ్ట్ PDF డౌన్‌లోడ్ చేయబడింది. అధికారికంగా సమర్పించే ముందు జాగ్రత్తగా పరిశీలించండి.",
    },
    chatbot: {
      ...ENGLISH_PACK.chatbot,
      heading: "AI సైబర్ భద్రతా సహాయకుడు",
      subheading: "అనుమానాస్పద కాల్స్, UPI చెల్లింపులు, OTP లేదా మోసం జరిగిన తర్వాత ఏమి చేయాలో తెలుగులో అడగండి.",
      languageSyncLabel: "చాట్ భాష",
      welcomeMessage:
        "నమస్కారం! నేను మీ CyberTab భద్రతా సహాయకుడిని. ఆన్‌లైన్ మోసాలు, సురక్షిత డిజిటల్ చెల్లింపులు లేదా తప్పు లింక్ క్లిక్ చేసినప్పుడు ఏమి చేయాలో నన్ను అడగవచ్చు.",
      suggestedHeading: "సాధారణ ప్రశ్నలు",
      suggestedQuestions: [
        "డబ్బు పంపడానికి UPI PIN ఎంటర్ చేయమని ఒకరు అడిగారు. ఇది సురక్షితమేనా?",
        "పొరపాటున నకిలీ బ్యాంక్ KYC లింక్‌పై క్లిక్ చేశాను. ఇప్పుడు నేను ఏమి చేయాలి?",
        "నకిలీ 'డిజిటల్ అరెస్ట్' పోలీస్ కాల్‌ను ఎలా గుర్తించాలి?",
        "ఖాతా నుండి డబ్బు పోతే వెంటనే ఏ నంబర్‌కు కాల్ చేయాలి?",
      ],
      inputPlaceholder: "మీ సైబర్ భద్రతా ప్రశ్నను ఇక్కడ టైప్ చేయండి...",
      sendButton: "పంపండి",
      thinkingLabel: "సమాధానం సిద్ధమవుతోంది...",
      errorRetry: "మళ్ళీ ప్రయత్నించండి",
      clearChat: "కొత్త చాట్",
    },
    awareness: {
      ...ENGLISH_PACK.awareness,
      heading: "భారతదేశంలో సాధారణ ఆన్‌లైన్ మోసాలు",
      subheading: "మోసగాళ్లు ప్రజలను ఎలా మోసం చేస్తారో తెలుసుకోండి మరియు మీ పొదుపును సురక్షితంగా ఉంచుకోండి.",
      helpline247: "24x7 హెల్ప్‌లైన్",
      emergencyHeading: "అత్యవసర చర్య: మోసం జరిగితే వెంటనే ఏమి చేయాలి",
      emergencySubheading: "మొదటి 1 నుండి 2 గంటల్లో చర్య తీసుకుంటే పోయిన డబ్బును ఆపే అవకాశం ఎక్కువగా ఉంటుంది.",
    },
    footer: {
      ...ENGLISH_PACK.footer,
      tagline: "భారతదేశపు డిజిటల్ పౌరులను—ముఖ్యంగా సీనియర్ సిటిజన్లు మరియు కుటుంబాలను—ఆన్‌లైన్‌లో సురక్షితంగా ఉంచే ప్రయత్నం.",
      links: {
        about: "CyberTab గురించి",
        privacy: "గోప్యతా విధానం",
        terms: "నిబంధనలు మరియు షరతులు",
        resources: "సైబర్ భద్రతా వనరులు",
        contact: "సంప్రదించండి & సహాయం",
      },
      modalClose: "మూసివేయండి",
    },
  },

  ur: {
    ...ENGLISH_PACK,
    nav: {
      home: "ہوم",
      detector: "اسکیم چیک کریں",
      agent: "AI ایجنٹ",
      chatbot: "AI مددگار",
      awareness: "حفاظتی گائیڈ",
      primaryCta: "اسکیم چیک کریں",
    },
    accessibility: {
      languageLabel: "زبان",
      textSizeLabel: "تحریر کا سائز",
      normalSize: "عام",
      largeSize: "بڑا",
      helplineReminder: "قومی سائبر کرائم ہیلپ لائن: 1930 · cybercrime.gov.in",
    },
    hero: {
      badge: "CyberTab · ہندوستانی ڈیجیٹل شہری معاونت",
      headline: "چوکنا رہیں۔ محفوظ رہیں۔ سائبر محفوظ رہیں۔",
      subtitle:
        "CyberTab ہندوستان کے شہریوں کو مشکوک پیغامات پہچاننے، آن لائن دھوکہ دہی کو آسان زبان میں سمجھنے اور شکایت کا مسودہ تیار کرنے میں مدد کرتا ہے۔",
      ctaCheck: "اسکیم چیک کریں",
      ctaChat: "AI سے بات کریں",
      ctaLearn: "سائبر حفاظت سیکھیں",
      steps: [
        {
          num: "01",
          title: "پہچانیں",
          desc: "کوئی بھی مشکوک SMS، واٹس ایپ پیغام، لنک پیسٹ کریں یا اسکرین شاٹ اپ لوڈ کریں۔",
        },
        {
          num: "02",
          title: "سمجھیں",
          desc: "مشکل تکنیکی الفاظ کے بغیر آسان زبان میں خطرے کی علامات اور حفاظتی طریقے جانیں۔",
        },
        {
          num: "03",
          title: "محفوظ رہیں",
          desc: "عام آن لائن دھوکہ دہی کے طریقے سمجھیں اور ضرورت پڑنے پر شکایت کا PDF مسودہ تیار کریں۔",
        },
      ],
      imageAlt: "گھر پر ٹیبلیٹ پر معلومات آرام سے دیکھتا ہوا ایک ہندوستانی بزرگ جوڑا",
    },
    detector: {
      ...ENGLISH_PACK.detector,
      heading: "AI اسکیم ڈیٹیکٹر",
      subheading:
        "مشکوک SMS، واٹس ایپ پیغام، ای میل، لنک پیسٹ کریں یا اسکرین شاٹ اپ لوڈ کریں۔ نامعلوم لنکس پر کلک نہ کریں۔",
      textLabel: "مشکوک پیغام، ای میل یا لنک",
      textPlaceholder: "یہاں مشکوک پیغام یا لنک پیسٹ کریں...",
      uploadLabel: "اسکرین شاٹ اپ لوڈ کریں (اختیاری)",
      uploadButton: "اسکرین شاٹ منتخب کریں",
      removeImage: "تصویر ہٹائیں",
      analyzeButton: "اسکیم کی علامات چیک کریں",
      analyzingButton: "جانچ جاری ہے...",
      clearButton: "صاف کریں",
      resultHeading: "تجزیے کا نتیجہ",
      riskLabels: {
        "High Risk": "زیادہ خطرہ (High Risk)",
        Suspicious: "مشکوک (Suspicious)",
        "Low Risk": "کم خطرہ (Low Risk)",
      },
      warningSignsTitle: "خطرے کی علامات",
      recommendationsTitle: "اب آپ کو کیا کرنا چاہیے",
      disclaimerHeading: "اہم انتباہ",
      generateComplaintBtn: "Generate Complaint File",
      complaintHint: "کیا آپ اس واقعے کی رپورٹ کرنا چاہتے ہیں؟ جائزہ لینے کے لیے شکایت کا PDF مسودہ تیار کریں۔",
      validationEmpty: "براہ کرم پہلے کوئی پیغام، لنک پیسٹ کریں یا اسکرین شاٹ اپ لوڈ کریں۔",
    },
    agent: {
      ...ENGLISH_PACK.agent,
      badge: "خودکار کثیر مرحلہ تحقیقات",
      heading: "AI سائبر حفاظتی ایجنٹ",
      subheading:
        "ہمارے AI ایجنٹ کو بتائیں کہ کیا ہوا۔ یہ خودکار طور پر ہندوستانی اسکیم پیٹرن چیک کرتا ہے، مشکوک لنکس کو کھولے بغیر محفوظ طریقے سے جانچتا ہے اور آپ کی صورتحال کے مطابق مرحلہ وار حفاظتی منصوبہ بناتا ہے۔",
      inputLabel: "بتائیں کہ کیا ہوا",
      inputPlaceholder:
        "مثال: کسی نے بینک افسر بن کر فون کیا اور لنک پر کلک کرنے یا OTP بتانے کو کہا...",
      presetHeading: "مثال کی صورتحال آزمائیں:",
      presets: [
        {
          label: "ویڈیو کال 'ڈیجیٹل اریسٹ' دھمکی",
          text: "Someone called me on WhatsApp video claiming to be from Mumbai Police / CBI. They say my Aadhaar is linked to an illegal parcel and are asking me to transfer Rs 50,000 for verification.",
          flags: { moneyLost: false, sharedOtpOrPin: false, installedRemoteApp: false, clickedUnknownLink: false },
        },
        {
          label: "جعلی بینک KYC لنک پر کلک",
          text: "I received an SMS saying my SBI YONO account will be blocked today and I clicked bit.ly/sbi-kyc-update and entered my details.",
          flags: { moneyLost: false, sharedOtpOrPin: true, installedRemoteApp: false, clickedUnknownLink: true },
        },
        {
          label: "AnyDesk انسٹال / OTP شیئر کیا",
          text: "A caller claiming to be from courier support asked me to install AnyDesk to receive my delivery and Rs 12,000 was deducted from my account.",
          flags: { moneyLost: true, sharedOtpOrPin: true, installedRemoteApp: true, clickedUnknownLink: false },
        },
      ],
      flagsLegend: "جو پہلے ہی ہو چکا ہے اسے منتخب کریں (اختیاری):",
      flagMoneyLost: "رقم کٹ گئی ہے",
      flagSharedOtp: "OTP یا UPI PIN شیئر کیا",
      flagRemoteApp: "AnyDesk / TeamViewer انسٹال کیا",
      flagClickedLink: "نامعلوم لنک پر کلک کیا",
      runButton: "AI حفاظتی ایجنٹ چلائیں",
      runningButton: "ایجنٹ جانچ کر رہا ہے...",
      readyTitle: "تحقیق کے لیے تیار",
      readySubtitle:
        "بائیں جانب اپنی صورتحال لکھیں۔ CyberTab AI ایجنٹ حفاظتی جانچ کر کے آپ کی منتخب زبان میں واضح حفاظتی منصوبہ تیار کرے گا۔",
      runningStatus: "AI حفاظتی ایجنٹ پیٹرن چیک کر رہا ہے اور آپ کا منصوبہ بنا رہا ہے...",
      stepsHeading: "ایجنٹ کی جانچ کے مراحل",
      validationEmpty: "براہ کرم بتائیں کہ کیا ہوا تاکہ AI حفاظتی ایجنٹ آپ کی مدد کر سکے۔",
      errorFallback: "AI حفاظتی ایجنٹ ابھی جانچ مکمل نہیں کر سکا۔ براہ کرم دوبارہ کوشش کریں۔",
      urgencyLabels: {
        "Immediate Action": "فوری کارروائی ضروری ہے",
        Caution: "احتیاط ضروری ہے",
        Guidance: "حفاظتی رہنمائی",
      },
      toolLabels: {
        inspectUrlSafety: "لنک کا محفوظ معائنہ کیا گیا",
        checkScamPatternDatabase: "ہندوستانی اسکیم پیٹرن چیک کیے گئے",
        getOfficialSupportChannels: "سرکاری ہیلپ لائنز کی تصدیق ہوئی",
        buildVictimActionChecklist: "ترجیحی حفاظتی فہرست تیار کی گئی",
      },
      toolSummaries: {
        inspectUrlSafety: '"{host}" کو کھولے بغیر محفوظ طریقے سے میموری میں جانچا گیا۔',
        checkScamPatternDatabaseMatched: "{count} معلوم ہندوستانی اسکیم پیٹرن ملے۔",
        checkScamPatternDatabaseNone: "معلوم ہندوستانی اسکیم پیٹرن کے مطابق صورتحال کا جائزہ لیا گیا۔",
        getOfficialSupportChannels: "قومی ہیلپ لائن 1930، cybercrime.gov.in اور بینک ہدایات حاصل کی گئیں۔",
        buildVictimActionChecklist: "اس واقعے کے لیے {count} ترجیحی حفاظتی اقدامات تیار کیے گئے۔",
      },
    },
    complaint: {
      ...ENGLISH_PACK.complaint,
      heading: "سائبر کرائم شکایت کا مسودہ تیار کریں",
      subheading: "صرف وہی تفصیلات درج کریں جو آپ کو درست معلوم ہوں۔ CyberTab خود سے کوئی معلومات شامل نہیں کرتا۔",
      draftNoticeTitle: "مسودہ دستاویز کی اطلاع",
      draftNoticeBody:
        "یہ PDF صرف آپ کے جائزے کے لیے ایک مسودہ ہے۔ براہ کرم سرکاری شکایت cybercrime.gov.in پر یا 1930 پر کال کر کے درج کریں۔",
      fullName: "آپ کا پورا نام",
      phoneNumber: "موبائل نمبر",
      email: "ای میل (اختیاری)",
      cityState: "شہر اور ریاست",
      incidentDate: "واقعہ کی تاریخ",
      incidentTime: "اندازاً وقت (اختیاری)",
      channel: "یہ واقعہ کہاں پیش آیا؟",
      hasFinancialLoss: "کیا اس واقعے میں مالی نقصان ہوا؟",
      yesLabel: "جی ہاں، رقم کا نقصان ہوا",
      noLabel: "کوئی مالی نقصان نہیں ہوا",
      amountLostInr: "نقصان کی رقم (INR)",
      transactionId: "UPI ٹرانزیکشن ID / UTR نمبر",
      bankOrWallet: "آپ کے بینک یا پیمنٹ ایپ کا نام",
      suspectIdentifier: "دھوکہ باز کا فون نمبر / UPI ID / ویب سائٹ",
      incidentDescription: "کیا ہوا؟ (اپنے الفاظ میں)",
      evidenceNotes: "اضافی ثبوت کی تفصیلات (اختیاری)",
      reviewButton: "شکایت دستاویز کا جائزہ لیں",
      backToEditButton: "تفصیلات تبدیل کریں",
      downloadPdfButton: "شکایت PDF ڈاؤن لوڈ کریں",
      closeComplaintButton: "فارم بند کریں",
      pdfSuccessMessage: "آپ کی شکایت کا مسودہ PDF ڈاؤن لوڈ ہو گیا ہے۔ سرکاری پورٹل پر جمع کرانے سے پہلے اسے احتیاط سے پڑھیں۔",
    },
    chatbot: {
      ...ENGLISH_PACK.chatbot,
      heading: "AI سائبر حفاظتی مددگار",
      subheading: "مشکوک کالز، UPI ادائیگی، OTP یا دھوکہ دہی کے بعد کیا کریں—آسان اردو میں کوئی بھی سوال پوچھیں۔",
      languageSyncLabel: "چیٹ کی زبان",
      welcomeMessage:
        "آداب! میں آپ کا CyberTab حفاظتی گائیڈ ہوں۔ آپ مجھ سے آن لائن دھوکہ دہی، محفوظ ڈیجیٹل ادائیگی یا غلط لنک پر کلک ہونے کے بعد کیا کرنا چاہیے اس بارے میں پوچھ سکتے ہیں۔",
      suggestedHeading: "عام سوالات",
      suggestedQuestions: [
        "کسی نے پیسے وصول کرنے کے لیے مجھ سے UPI PIN ڈالنے کو کہا ہے۔ کیا یہ محفوظ ہے؟",
        "مجھ سے غلطی سے جعلی بینک KYC لنک پر کلک ہو گیا۔ مجھے ابھی کیا کرنا چاہیے؟",
        "جعلی 'ڈیجیٹل اریسٹ' پولیس کال کو کیسے پہچانیں؟",
        "اکاؤنٹ سے پیسے چوری ہونے پر فوراً کس نمبر پر کال کرنی چاہیے؟",
      ],
      inputPlaceholder: "اپنا سائبر حفاظت کا سوال یہاں لکھیں...",
      sendButton: "بھیجیں",
      thinkingLabel: "واضح جواب تیار ہو رہا ہے...",
      errorRetry: "دوبارہ کوشش کریں",
      clearChat: "نئی چیٹ",
    },
    awareness: {
      ...ENGLISH_PACK.awareness,
      heading: "ہندوستان میں عام آن لائن اسکیم",
      subheading: "جانیں کہ دھوکہ باز شہریوں کو کیسے نشانہ بناتے ہیں اور اپنی جمع پونجی کو محفوظ رکھنے کے آسان طریقے۔",
      helpline247: "24x7 ہیلپ لائن",
      emergencyHeading: "ہنگامی قدم: دھوکہ دہی کی صورت میں فوراً کیا کریں",
      emergencySubheading: "پہلے 1 سے 2 گھنٹوں میں کارروائی کرنے سے رقم بچانے کا امکان سب سے زیادہ ہوتا ہے۔",
    },
    footer: {
      ...ENGLISH_PACK.footer,
      tagline: "ہندوستان کے ڈیجیٹل شہریوں—خاص طور پر بزرگ شہریوں اور خاندانوں—کو آن لائن محفوظ رکھنے کی پہل۔",
      links: {
        about: "CyberTab کے بارے میں",
        privacy: "رازداری کی پالیسی",
        terms: "شرائط و ضوابط",
        resources: "سائبر حفاظت کے وسائل",
        contact: "رابطہ اور مدد",
      },
      modalClose: "بند کریں",
    },
  },

  ta: {
    ...ENGLISH_PACK,
    nav: {
      home: "முகப்பு",
      detector: "மோசடி சோதனை",
      agent: "AI முகவர்",
      chatbot: "AI உதவியாளர்",
      awareness: "பாதுகாப்பு வழிகாட்டி",
      primaryCta: "மோசடி சோதனை",
    },
    accessibility: {
      languageLabel: "மொழி",
      textSizeLabel: "எழுத்து அளவு",
      normalSize: "சாதாரணம்",
      largeSize: "பெரியது",
      helplineReminder: "தேசிய சைபர் கிரைம் உதவி எண்: 1930 · cybercrime.gov.in",
    },
    hero: {
      badge: "CyberTab · இந்திய டிஜிட்டல் குடிமக்கள் உதவி",
      headline: "விழிப்புடன் இருங்கள். பாதுகாப்பாக இருங்கள். சைபர் பாதுகாப்போடு இருங்கள்.",
      subtitle:
        "இந்திய குடிமக்கள் சந்தேகத்திற்குரிய செய்திகளை அடையாளம் காணவும், ஆன்லைன் மோசடிகளை எளிய மொழியில் புரிந்துகொள்ளவும், புகார் நகலை தயாரிக்கவும் CyberTab உதவுகிறது.",
      ctaCheck: "மோசடியைச் சரிபார்",
      ctaChat: "AI உடன் உரையாடு",
      ctaLearn: "சைபர் பாதுகாப்பு கற்க",
      steps: [
        {
          num: "01",
          title: "அடையாளம் காண்க",
          desc: "சந்தேகத்திற்குரிய SMS, வாட்ஸ்அப் செய்தி, இணைப்பை ஒட்டவும் அல்லது ஸ்கிரீன்ஷாட்டைப் பதிவேற்றவும்.",
        },
        {
          num: "02",
          title: "புரிந்துகொள்க",
          desc: "கடினமான தொழில்நுட்பச் சொற்கள் இன்றி எளிய மொழியில் எச்சரிக்கை அறிகுறிகளைப் படியுங்கள்.",
        },
        {
          num: "03",
          title: "பாதுகாத்துக்கொள்க",
          desc: "பொதுவான இந்திய மோசடிகளை அறிந்து, தேவைப்படும்போது புகார் PDF நகலைத் தயாரிக்கவும்.",
        },
      ],
      imageAlt: "வீட்டில் டேப்லெட்டில் தகவல்களை அமைதியாகப் பார்க்கும் இந்திய மூத்த தம்பதியர்",
    },
    detector: {
      ...ENGLISH_PACK.detector,
      heading: "AI மோசடி கண்டறிப்பான்",
      subheading:
        "சந்தேகத்திற்குரிய SMS, வாட்ஸ்அப் செய்தி, மின்னஞ்சல், இணைப்பை ஒட்டவும் அல்லது ஸ்கிரீன்ஷாட்டைப் பதிவேற்றவும். தெரியாத இணைப்புகளைக் கிளிக் செய்ய வேண்டாம்.",
      textLabel: "சந்தேகத்திற்குரிய செய்தி, மின்னஞ்சல் அல்லது இணைப்பு",
      textPlaceholder: "சந்தேகத்திற்குரிய செய்தி அல்லது இணைப்பை இங்கே ஒட்டவும்...",
      uploadLabel: "ஸ்கிரீன்ஷாட் பதிவேற்றம் (விருப்பம்)",
      uploadButton: "ஸ்கிரீன்ஷாட் தேர்வு செய்",
      removeImage: "படத்தை அகற்று",
      analyzeButton: "மோசடி அறிகுறிகளைச் சரிபார்",
      analyzingButton: "சரிபார்க்கிறது...",
      clearButton: "அழி",
      resultHeading: "ஆய்வு முடிவு",
      riskLabels: {
        "High Risk": "அதிக ஆபத்து (High Risk)",
        Suspicious: "சந்தேகத்திற்குரியது (Suspicious)",
        "Low Risk": "குறைந்த ஆபத்து (Low Risk)",
      },
      warningSignsTitle: "கண்டறியப்பட்ட எச்சரிக்கை அறிகுறிகள்",
      recommendationsTitle: "நீங்கள் அடுத்து என்ன செய்ய வேண்டும்",
      disclaimerHeading: "முக்கிய அறிவிப்பு",
      generateComplaintBtn: "Generate Complaint File",
      complaintHint: "இந்தச் சம்பவம் குறித்துப் புகார் அளிக்க வேண்டுமா? மதிப்பாய்வுக்கான புகார் PDF நகலைத் தயாரிக்கவும்.",
      validationEmpty: "தயவுசெய்து முதலில் ஒரு செய்தி, இணைப்பை ஒட்டவும் அல்லது ஸ்கிரீன்ஷாட்டைப் பதிவேற்றவும்.",
    },
    agent: {
      ...ENGLISH_PACK.agent,
      badge: "தானியங்கி பல-படி விசாரணை",
      heading: "AI சைபர் பாதுகாப்பு முகவர்",
      subheading:
        "என்ன நடந்தது என்று எங்கள் AI முகவரிடம் கூறுங்கள். இது இந்திய மோசடி முறைகளைச் சரிபார்த்து, சந்தேகத்திற்குரிய இணைப்புகளைத் திறக்காமல் பாதுகாப்பாக ஆய்வு செய்து, உங்கள் சூழ்நிலைக்கு ஏற்ப படிப்படியான பாதுகாப்புத் திட்டத்தை உருவாக்குகிறது.",
      inputLabel: "என்ன நடந்தது என்பதை விவரிக்கவும்",
      inputPlaceholder:
        "எடுத்துக்காட்டு: வங்கி அதிகாரி என ஒருவர் அழைத்து இணைப்பைக் கிளிக் செய்யவோ OTP சொல்லவோ கேட்டார்...",
      presetHeading: "மாதிரி சூழ்நிலையை முயற்சிக்கவும்:",
      presets: [
        {
          label: "வீடியோ கால் 'டிஜிட்டல் கைது' மிரட்டல்",
          text: "Someone called me on WhatsApp video claiming to be from Mumbai Police / CBI. They say my Aadhaar is linked to an illegal parcel and are asking me to transfer Rs 50,000 for verification.",
          flags: { moneyLost: false, sharedOtpOrPin: false, installedRemoteApp: false, clickedUnknownLink: false },
        },
        {
          label: "போலி வங்கி KYC இணைப்பைக் கிளிக் செய்தல்",
          text: "I received an SMS saying my SBI YONO account will be blocked today and I clicked bit.ly/sbi-kyc-update and entered my details.",
          flags: { moneyLost: false, sharedOtpOrPin: true, installedRemoteApp: false, clickedUnknownLink: true },
        },
        {
          label: "AnyDesk நிறுவுதல் / OTP பகிர்தல்",
          text: "A caller claiming to be from courier support asked me to install AnyDesk to receive my delivery and Rs 12,000 was deducted from my account.",
          flags: { moneyLost: true, sharedOtpOrPin: true, installedRemoteApp: true, clickedUnknownLink: false },
        },
      ],
      flagsLegend: "ஏற்கனவே நடந்ததைத் தேர்ந்தெடுக்கவும் (விருப்பம்):",
      flagMoneyLost: "பணம் கழிக்கப்பட்டது",
      flagSharedOtp: "OTP அல்லது UPI PIN பகிரப்பட்டது",
      flagRemoteApp: "AnyDesk / TeamViewer நிறுவப்பட்டது",
      flagClickedLink: "தெரியாத இணைப்பைக் கிளிக் செய்தேன்",
      runButton: "AI பாதுகாப்பு முகவரை இயக்கு",
      runningButton: "முகவர் ஆய்வு செய்கிறது...",
      readyTitle: "ஆய்வுக்குத் தயார்",
      readySubtitle:
        "இடதுபுறத்தில் உங்கள் சூழ்நிலையை விவரிக்கவும். CyberTab AI முகவர் பாதுகாப்பு சோதனைகளைச் செய்து நீங்கள் தேர்ந்தெடுத்த மொழியில் தெளிவான செயல் திட்டத்தைத் தரும்.",
      runningStatus: "AI பாதுகாப்பு முகவர் மோசடி முறைகளைச் சரிபார்த்து திட்டத்தைத் தயாரிக்கிறது...",
      stepsHeading: "முகவர் ஆய்வு படிகள்",
      validationEmpty: "AI பாதுகாப்பு முகவர் உதவ, தயவுசெய்து என்ன நடந்தது என்பதை விவரிக்கவும்.",
      errorFallback: "AI பாதுகாப்பு முகவரால் ஆய்வை முடிக்க முடியவில்லை. தயவுசெய்து மீண்டும் முயற்சிக்கவும்.",
      urgencyLabels: {
        "Immediate Action": "உடனடி நடவடிக்கை தேவை",
        Caution: "எச்சரிக்கை தேவை",
        Guidance: "பாதுகாப்பு வழிகாட்டுதல்",
      },
      toolLabels: {
        inspectUrlSafety: "இணைப்பு பாதுகாப்பாக ஆய்வு செய்யப்பட்டது",
        checkScamPatternDatabase: "இந்திய மோசடி முறைகள் சரிபார்க்கப்பட்டன",
        getOfficialSupportChannels: "அதிகாரப்பூர்வ உதவி எண்கள் உறுதிசெய்யப்பட்டன",
        buildVictimActionChecklist: "தனிப்பயன் பாதுகாப்புப் பட்டியல் தயாரிக்கப்பட்டது",
      },
      toolSummaries: {
        inspectUrlSafety: '"{host}" திறக்கப்படாமல் நினைவகத்தில் பாதுகாப்பாகச் சரிபார்க்கப்பட்டது.',
        checkScamPatternDatabaseMatched: "{count} அறியப்பட்ட இந்திய மோசடி முறைகள் கண்டறியப்பட்டன.",
        checkScamPatternDatabaseNone: "அறியப்பட்ட இந்திய மோசடி முறைகளுடன் சூழ்நிலை சரிபார்க்கப்பட்டது.",
        getOfficialSupportChannels: "தேசிய உதவி எண் 1930, cybercrime.gov.in மற்றும் வங்கி வழிகாட்டுதல் பெறப்பட்டது.",
        buildVictimActionChecklist: "இந்தச் சம்பவத்திற்காக {count} முன்னுரிமைப் பாதுகாப்பு படிகள் தயாரிக்கப்பட்டன.",
      },
    },
    complaint: {
      ...ENGLISH_PACK.complaint,
      heading: "சைபர் கிரைம் புகார் நகலைத் தயாரிக்கவும்",
      subheading: "உங்களுக்குத் துல்லியமாகத் தெரிந்த விவரங்களை மட்டும் உள்ளிடவும். CyberTab எந்தத் தகவலையும் தானாகச் சேர்க்காது.",
      draftNoticeTitle: "நகல் ஆவண அறிவிப்பு",
      draftNoticeBody:
        "இந்த PDF உங்கள் மதிப்பாய்விற்கான நகல் மட்டுமே. அதிகாரப்பூர்வ புகாரை cybercrime.gov.in அல்லது 1930 என்ற எண்ணில் பதிவு செய்யவும்.",
      fullName: "உங்கள் முழுப் பெயர்",
      phoneNumber: "மொபைல் எண்",
      email: "மின்னஞ்சல் (விருப்பம்)",
      cityState: "நகரம் மற்றும் மாநிலம்",
      incidentDate: "சம்பவம் நடந்த தேதி",
      incidentTime: "சுமார் நேரம் (விருப்பம்)",
      channel: "இது எங்கே நடந்தது?",
      hasFinancialLoss: "இந்தச் சம்பவத்தில் பண இழப்பு ஏற்பட்டதா?",
      yesLabel: "ஆம், பணம் இழக்கப்பட்டது",
      noLabel: "பண இழப்பு இல்லை",
      amountLostInr: "இழந்த தொகை (INR)",
      transactionId: "UPI பரிவர்த்தனை ID / UTR எண்",
      bankOrWallet: "உங்கள் வங்கி அல்லது பணம் செலுத்தும் செயலி",
      suspectIdentifier: "மோசடியாளரின் எண் / UPI ID / இணையதளம்",
      incidentDescription: "என்ன நடந்தது? (உங்கள் சொந்த வார்த்தைகளில்)",
      evidenceNotes: "கூடுதல் ஆதார விவரங்கள் (விருப்பம்)",
      reviewButton: "புகார் ஆவணத்தை மதிப்பாய்வு செய்",
      backToEditButton: "விவரங்களை மாற்று",
      downloadPdfButton: "புகார் PDF பதிவிறக்கம் செய்",
      closeComplaintButton: "படிவத்தை மூடு",
      pdfSuccessMessage: "உங்கள் புகார் நகல் PDF பதிவிறக்கப்பட்டது. அதிகாரப்பூர்வமாக சமர்ப்பிக்கும் முன் கவனமாகச் சரிபார்க்கவும்.",
    },
    chatbot: {
      ...ENGLISH_PACK.chatbot,
      heading: "AI சைபர் பாதுகாப்பு உதவியாளர்",
      subheading: "சந்தேக அழைப்புகள், UPI பணம், OTP அல்லது மோசடிக்குப் பிறகு என்ன செய்வது என்பதை எளிய தமிழில் கேளுங்கள்.",
      languageSyncLabel: "உரையாடல் மொழி",
      welcomeMessage:
        "வணக்கம்! நான் உங்கள் CyberTab பாதுகாப்பு வழிகாட்டி. ஆன்லைன் மோசடிகள், பாதுகாப்பான UPI பணப்பரிவர்த்தனை அல்லது தவறான இணைப்பைக் கிளிக் செய்தால் என்ன செய்வது என என்னிடம் கேட்கலாம்.",
      suggestedHeading: "பொதுவான கேள்விகள்",
      suggestedQuestions: [
        "பணம் பெற UPI PIN உள்ளிடச் சொல்கிறார்கள். இது பாதுகாப்பானதா?",
        "தவறுதலாக போலி வங்கி KYC இணைப்பைக் கிளிக் செய்துவிட்டேன். இப்போது என்ன செய்ய வேண்டும்?",
        "போலி 'டிஜிட்டல் கைது' போலீஸ் அழைப்பை எப்படி அடையாளம் காண்பது?",
        "வங்கிக் கணக்கிலிருந்து பணம் போனால் உடனே எந்த எண்ணிற்கு அழைக்க வேண்டும்?",
      ],
      inputPlaceholder: "உங்கள் சைபர் பாதுகாப்பு கேள்வியை இங்கே தட்டச்சு செய்யவும்...",
      sendButton: "அனுப்பு",
      thinkingLabel: "எளிய பதில் தயாராகிறது...",
      errorRetry: "மீண்டும் முயற்சி செய்",
      clearChat: "புதிய உரையாடல்",
    },
    awareness: {
      ...ENGLISH_PACK.awareness,
      heading: "இந்தியாவில் பொதுவான ஆன்லைன் மோசடிகள்",
      subheading: "மோசடியாளர்கள் மக்களை எப்படி ஏமாற்றுகிறார்கள் என்பதை அறிந்து உங்கள் சேமிப்பைப் பாதுகாக்கவும்.",
      helpline247: "24x7 உதவி எண்",
      emergencyHeading: "அவசர நடவடிக்கை: மோசடி நடந்தால் உடனே என்ன செய்வது",
      emergencySubheading: "முதல் 1 முதல் 2 மணி நேரத்திற்குள் செயல்பட்டால் பணத்தைத் தடுக்க வாய்ப்பு அதிகம்.",
    },
    footer: {
      ...ENGLISH_PACK.footer,
      tagline: "இந்தியாவின் டிஜிட்டல் குடிமக்கள்—குறிப்பாக மூத்த குடிமக்கள் மற்றும் குடும்பங்கள்—ஆன்லைனில் பாதுகாப்பாக இருக்க உதவும் முயற்சி.",
      links: {
        about: "CyberTab பற்றி",
        privacy: "தனியுரிமைக் கொள்கை",
        terms: "விதிமுறைகள் மற்றும் நிபந்தனைகள்",
        resources: "சைபர் பாதுகாப்பு வளங்கள்",
        contact: "தொடர்பு மற்றும் உதவி",
      },
      modalClose: "மூடு",
    },
  },

  kn: {
    ...ENGLISH_PACK,
    nav: {
      home: "ಮುಖಪುಟ",
      detector: "ವಂಚನೆ ಪರೀಕ್ಷೆ",
      agent: "AI ಏಜೆಂಟ್",
      chatbot: "AI ಸಹಾಯಕ",
      awareness: "ಸುರಕ್ಷತಾ ಮಾರ್ಗದರ್ಶಿ",
      primaryCta: "ವಂಚನೆ ಪರೀಕ್ಷೆ",
    },
    accessibility: {
      languageLabel: "ಭಾಷೆ",
      textSizeLabel: "ಅಕ್ಷರ ಗಾತ್ರ",
      normalSize: "ಸಾಮಾನ್ಯ",
      largeSize: "ದೊಡ್ಡದು",
      helplineReminder: "ರಾಷ್ಟ್ರೀಯ ಸೈಬರ್ ಕ್ರೈಮ್ ಸಹಾಯವಾಣಿ: 1930 · cybercrime.gov.in",
    },
    hero: {
      badge: "CyberTab · ಭಾರತೀಯ ಡಿಜಿಟಲ್ ನಾಗರಿಕರ ಬೆಂಬಲ",
      headline: "ಎಚ್ಚರವಾಗಿರಿ. ಸುರಕ್ಷಿತವಾಗಿರಿ. ಸೈಬರ್ ಸುರಕ್ಷಿತವಾಗಿರಿ.",
      subtitle:
        "ಭಾರತದ ನಾಗರಿಕರು ಅನುಮಾನಾಸ್ಪದ ಸಂದೇಶಗಳನ್ನು ಗುರುತಿಸಲು, ಆನ್‌ಲೈನ್ ವಂಚನೆಗಳನ್ನು ಸರಳ ಭಾಷೆಯಲ್ಲಿ ಅರ್ಥಮಾಡಿಕೊಳ್ಳಲು ಮತ್ತು ದೂರು ಕರಡು ತಯಾರಿಸಲು CyberTab ಸಹಾಯ ಮಾಡುತ್ತದೆ.",
      ctaCheck: "ವಂಚನೆ ಪರೀಕ್ಷಿಸಿ",
      ctaChat: "AI ಜೊತೆ ಚಾಟ್ ಮಾಡಿ",
      ctaLearn: "ಸೈಬರ್ ಸುರಕ್ಷತೆ ಕಲಿಯಿರಿ",
      steps: [
        {
          num: "01",
          title: "ಗುರುತಿಸಿ",
          desc: "ಅನುಮಾನಾಸ್ಪದ SMS, ವಾಟ್ಸಾಪ್ ಸಂದೇಶ, ಲಿಂಕ್ ಅಂಟಿಸಿ ಅಥವಾ ಸ್ಕ್ರೀನ್‌ಶಾಟ್ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ.",
        },
        {
          num: "02",
          title: "ಅರ್ಥಮಾಡಿಕೊಳ್ಳಿ",
          desc: "ಕಠಿಣ ತಾಂತ್ರಿಕ ಪದಗಳಿಲ್ಲದೆ ಸರಳ ಭಾಷೆಯಲ್ಲಿ ಎಚ್ಚರಿಕೆ ಚಿಹ್ನೆಗಳು ಮತ್ತು ಸುರಕ್ಷತಾ ಕ್ರಮಗಳನ್ನು ಓದಿ.",
        },
        {
          num: "03",
          title: "ರಕ್ಷಿಸಿಕೊಳ್ಳಿ",
          desc: "ಭಾರತದಲ್ಲಿ ನಡೆಯುವ ಸಾಮಾನ್ಯ ವಂಚನೆಗಳ ಬಗ್ಗೆ ತಿಳಿಯಿರಿ ಮತ್ತು ಅಗತ್ಯವಿದ್ದಾಗ ದೂರು PDF ಕರಡು ತಯಾರಿಸಿ.",
        },
      ],
      imageAlt: "ಮನೆಯಲ್ಲಿ ಟ್ಯಾಬ್ಲೆಟ್‌ನಲ್ಲಿ ಮಾಹಿತಿಯನ್ನು ಶಾಂತವಾಗಿ ನೋಡುತ್ತಿರುವ ಭಾರತೀಯ ಹಿರಿಯ ದಂಪತಿ",
    },
    detector: {
      ...ENGLISH_PACK.detector,
      heading: "AI ವಂಚನೆ ಪತ್ತೆದಾರ",
      subheading:
        "ಅನುಮಾನಾಸ್ಪದ SMS, ವಾಟ್ಸಾಪ್ ಸಂದೇಶ, ಇಮೇಲ್, ಲಿಂಕ್ ಅಂಟಿಸಿ ಅಥವಾ ಸ್ಕ್ರೀನ್‌ಶಾಟ್ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ. ಅಪರಿಚಿತ ಲಿಂಕ್‌ಗಳನ್ನು ನೇರವಾಗಿ ಕ್ಲಿಕ್ ಮಾಡಬೇಡಿ.",
      textLabel: "ಅನುಮಾನಾಸ್ಪದ ಸಂದೇಶ, ಇಮೇಲ್ ಅಥವಾ ಲಿಂಕ್",
      textPlaceholder: "ಅನುಮಾನಾಸ್ಪದ ಸಂದೇಶ ಅಥವಾ ಲಿಂಕ್ ಅನ್ನು ಇಲ್ಲಿ ಅಂಟಿಸಿ...",
      uploadLabel: "ಸ್ಕ್ರೀನ್‌ಶಾಟ್ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ (ಐಚ್ಛಿಕ)",
      uploadButton: "ಸ್ಕ್ರೀನ್‌ಶಾಟ್ ಆಯ್ಕೆಮಾಡಿ",
      removeImage: "ಚಿತ್ರ ತೆಗೆದುಹಾಕಿ",
      analyzeButton: "ವಂಚನೆ ಚಿಹ್ನೆಗಳನ್ನು ಪರೀಕ್ಷಿಸಿ",
      analyzingButton: "ಪರೀಕ್ಷಿಸಲಾಗುತ್ತಿದೆ...",
      clearButton: "ತೆರವುಗೊಳಿಸಿ",
      resultHeading: "ವಿಶ್ಲೇಷಣಾ ಫಲಿತಾಂಶ",
      riskLabels: {
        "High Risk": "ಹೆಚ್ಚಿನ ಅಪಾಯ (High Risk)",
        Suspicious: "ಅನುಮಾನಾಸ್ಪದ (Suspicious)",
        "Low Risk": "ಕಡಿಮೆ ಅಪಾಯ (Low Risk)",
      },
      warningSignsTitle: "ಕಂಡುಬಂದ ಎಚ್ಚರಿಕೆ ಚಿಹ್ನೆಗಳು",
      recommendationsTitle: "ನೀವು ಮುಂದೆ ಏನು ಮಾಡಬೇಕು",
      disclaimerHeading: "ಪ್ರಮುಖ ಸೂಚನೆ",
      generateComplaintBtn: "Generate Complaint File",
      complaintHint: "ಈ ಘಟನೆಯ ಬಗ್ಗೆ ದೂರು ನೀಡಬೇಕೇ? ಪರಿಶೀಲನೆಗಾಗಿ ದೂರು PDF ಕರಡು ತಯಾರಿಸಿ.",
      validationEmpty: "ದಯವಿಟ್ಟು ಮೊದಲು ಸಂದೇಶ, ಲಿಂಕ್ ಅಂಟಿಸಿ ಅಥವಾ ಸ್ಕ್ರೀನ್‌ಶಾಟ್ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ.",
    },
    agent: {
      ...ENGLISH_PACK.agent,
      badge: "ಸ್ವಯಂಚಾಲಿತ ಬಹು-ಹಂತದ ತನಿಖೆ",
      heading: "AI ಸೈಬರ್ ಸುರಕ್ಷತಾ ಏಜೆಂಟ್",
      subheading:
        "ಏನಾಯಿತು ಎಂಬುದನ್ನು ನಮ್ಮ AI ಏಜೆಂಟ್‌ಗೆ ತಿಳಿಸಿ. ಇದು ಭಾರತೀಯ ವಂಚನೆ ಮಾದರಿಗಳನ್ನು ಪರಿಶೀಲಿಸುತ್ತದೆ, ಲಿಂಕ್‌ಗಳನ್ನು ತೆರೆಯದೆಯೇ ಸುರಕ್ಷಿತವಾಗಿ ಪರಿಶೀಲಿಸುತ್ತದೆ ಮತ್ತು ನಿಮ್ಮ ಪರಿಸ್ಥಿತಿಗೆ ತಕ್ಕಂತೆ ಹಂತ-ಹಂತದ ಸುರಕ್ಷತಾ ಯೋಜನೆಯನ್ನು ರಚಿಸುತ್ತದೆ.",
      inputLabel: "ಏನಾಯಿತು ಎಂಬುದನ್ನು ವಿವರಿಸಿ",
      inputPlaceholder:
        "ಉದಾಹರಣೆ: ಬ್ಯಾಂಕ್ ಅಧಿಕಾರಿಯಂತೆ ಒಬ್ಬರು ಕರೆ ಮಾಡಿ ಲಿಂಕ್ ಕ್ಲಿಕ್ ಮಾಡಲು ಅಥವಾ OTP ಹೇಳಲು ಕೇಳಿದರು...",
      presetHeading: "ಉದಾಹರಣೆ ಸನ್ನಿವೇಶವನ್ನು ಪ್ರಯತ್ನಿಸಿ:",
      presets: [
        {
          label: "ವೀಡಿಯೊ ಕರೆ 'ಡಿಜಿಟಲ್ ಅರೆಸ್ಟ್' ಬೆದರಿಕೆ",
          text: "Someone called me on WhatsApp video claiming to be from Mumbai Police / CBI. They say my Aadhaar is linked to an illegal parcel and are asking me to transfer Rs 50,000 for verification.",
          flags: { moneyLost: false, sharedOtpOrPin: false, installedRemoteApp: false, clickedUnknownLink: false },
        },
        {
          label: "ನಕಲಿ ಬ್ಯಾಂಕ್ KYC ಲಿಂಕ್ ಕ್ಲಿಕ್ ಮಾಡಲಾಗಿದೆ",
          text: "I received an SMS saying my SBI YONO account will be blocked today and I clicked bit.ly/sbi-kyc-update and entered my details.",
          flags: { moneyLost: false, sharedOtpOrPin: true, installedRemoteApp: false, clickedUnknownLink: true },
        },
        {
          label: "AnyDesk ಇನ್‌ಸ್ಟಾಲ್ / OTP ಹಂಚಿಕೆ",
          text: "A caller claiming to be from courier support asked me to install AnyDesk to receive my delivery and Rs 12,000 was deducted from my account.",
          flags: { moneyLost: true, sharedOtpOrPin: true, installedRemoteApp: true, clickedUnknownLink: false },
        },
      ],
      flagsLegend: "ಈಗಾಗಲೇ ನಡೆದಿರುವುದನ್ನು ಆಯ್ಕೆಮಾಡಿ (ಐಚ್ಛಿಕ):",
      flagMoneyLost: "ಹಣ ಕಡಿತವಾಗಿದೆ",
      flagSharedOtp: "OTP ಅಥವಾ UPI PIN ಹಂಚಿಕೊಂಡಿದ್ದೇನೆ",
      flagRemoteApp: "AnyDesk / TeamViewer ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಿದ್ದೇನೆ",
      flagClickedLink: "ಅಪರಿಚಿತ ಲಿಂಕ್ ಕ್ಲಿಕ್ ಮಾಡಿದ್ದೇನೆ",
      runButton: "AI ಸುರಕ್ಷತಾ ಏಜೆಂಟ್ ಚಲಾಯಿಸಿ",
      runningButton: "ಏಜೆಂಟ್ ಪರಿಶೀಲಿಸುತ್ತಿದೆ...",
      readyTitle: "ಪರಿಶೀಲನೆಗೆ ಸಿದ್ಧ",
      readySubtitle:
        "ಎಡಭಾಗದಲ್ಲಿ ನಿಮ್ಮ ಪರಿಸ್ಥಿತಿಯನ್ನು ವಿವರಿಸಿ. CyberTab AI ಏಜೆಂಟ್ ಸುರಕ್ಷತಾ ತಪಾಸಣೆ ನಡೆಸಿ ನೀವು ಆಯ್ಕೆ ಮಾಡಿದ ಭಾಷೆಯಲ್ಲಿ ಸ್ಪಷ್ಟ ಕ್ರಿಯಾ ಯೋಜನೆಯನ್ನು ನೀಡುತ್ತದೆ.",
      runningStatus: "AI ಸುರಕ್ಷತಾ ಏಜೆಂಟ್ ಮಾದರಿಗಳನ್ನು ಪರಿಶೀಲಿಸಿ ನಿಮ್ಮ ಯೋಜನೆಯನ್ನು ಸಿದ್ಧಪಡಿಸುತ್ತಿದೆ...",
      stepsHeading: "ಏಜೆಂಟ್ ಪರಿಶೀಲನಾ ಹಂತಗಳು",
      validationEmpty: "AI ಸುರಕ್ಷತಾ ಏಜೆಂಟ್ ಸಹಾಯ ಮಾಡಲು ದಯವಿಟ್ಟು ಏನಾಯಿತು ಎಂಬುದನ್ನು ವಿವರಿಸಿ.",
      errorFallback: "AI ಸುರಕ್ಷತಾ ಏಜೆಂಟ್ ತನಿಖೆಯನ್ನು ಪೂರ್ಣಗೊಳಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
      urgencyLabels: {
        "Immediate Action": "ತಕ್ಷಣದ ಕ್ರಮ ಅಗತ್ಯ",
        Caution: "ಎಚ್ಚರಿಕೆ ಅಗತ್ಯ",
        Guidance: "ಸುರಕ್ಷತಾ ಮಾರ್ಗದರ್ಶನ",
      },
      toolLabels: {
        inspectUrlSafety: "ಲಿಂಕ್ ಸುರಕ್ಷಿತವಾಗಿ ಪರಿಶೀಲಿಸಲಾಗಿದೆ",
        checkScamPatternDatabase: "ಭಾರತೀಯ ವಂಚನೆ ಮಾದರಿಗಳನ್ನು ಪರಿಶೀಲಿಸಲಾಗಿದೆ",
        getOfficialSupportChannels: "ಅಧಿಕೃತ ಸಹಾಯವಾಣಿಗಳನ್ನು ದೃಢೀಕರಿಸಲಾಗಿದೆ",
        buildVictimActionChecklist: "ವಿಶೇಷ ಸುರಕ್ಷತಾ ಪಟ್ಟಿ ಸಿದ್ಧಪಡಿಸಲಾಗಿದೆ",
      },
      toolSummaries: {
        inspectUrlSafety: '"{host}" ಅನ್ನು ತೆರೆಯದೆಯೇ ಸುರಕ್ಷಿತವಾಗಿ ಪರಿಶೀಲಿಸಲಾಗಿದೆ.',
        checkScamPatternDatabaseMatched: "{count} ತಿಳಿದಿರುವ ಭಾರತೀಯ ವಂಚನೆ ಮಾದರಿಗಳು ಕಂಡುಬಂದಿವೆ.",
        checkScamPatternDatabaseNone: "ತಿಳಿದಿರುವ ಭಾರತೀಯ ವಂಚನೆ ಮಾದರಿಗಳೊಂದಿಗೆ ಪರಿಸ್ಥಿತಿಯನ್ನು ಪರಿಶೀಲಿಸಲಾಗಿದೆ.",
        getOfficialSupportChannels: "ರಾಷ್ಟ್ರೀಯ ಸಹಾಯವಾಣಿ 1930, cybercrime.gov.in ಮತ್ತು ಬ್ಯಾಂಕ್ ಸೂಚನೆಗಳನ್ನು ಪಡೆಯಲಾಗಿದೆ.",
        buildVictimActionChecklist: "ಈ ಘಟನೆಗಾಗಿ {count} ಆದ್ಯತೆಯ ಸುರಕ್ಷತಾ ಕ್ರಮಗಳನ್ನು ಸಿದ್ಧಪಡಿಸಲಾಗಿದೆ.",
      },
    },
    complaint: {
      ...ENGLISH_PACK.complaint,
      heading: "ಸೈಬರ್ ಕ್ರೈಮ್ ದೂರು ಕರಡು ತಯಾರಿಸಿ",
      subheading: "ನಿಮಗೆ ನಿಖರವಾಗಿ ತಿಳಿದಿರುವ ವಿವರಗಳನ್ನು ಮಾತ್ರ ಭರ್ತಿ ಮಾಡಿ. CyberTab ಸ್ವಂತವಾಗಿ ಮಾಹಿತಿಯನ್ನು ಸೇರಿಸುವುದಿಲ್ಲ.",
      draftNoticeTitle: "ಕರಡು ದಾಖಲೆ ಸೂಚನೆ",
      draftNoticeBody:
        "ಈ PDF ನಿಮ್ಮ ಪರಿಶೀಲನೆಗಾಗಿ ಕರಡು ಮಾತ್ರ. ದಯವಿಟ್ಟು ಅಧಿಕೃತ ದೂರನ್ನು cybercrime.gov.in ನಲ್ಲಿ ಅಥವಾ 1930 ಕ್ಕೆ ಕರೆ ಮಾಡಿ ಸಲ್ಲಿಸಿ.",
      fullName: "ನಿಮ್ಮ ಪೂರ್ಣ ಹೆಸರು",
      phoneNumber: "ಮೊಬೈಲ್ ಸಂಖ್ಯೆ",
      email: "ಇಮೇಲ್ (ಐಚ್ಛಿಕ)",
      cityState: "ನಗರ ಮತ್ತು ರಾಜ್ಯ",
      incidentDate: "ಘಟನೆಯ ದಿನಾಂಕ",
      incidentTime: "ಅಂದಾಜು ಸಮಯ (ಐಚ್ಛಿಕ)",
      channel: "ಇದು ಎಲ್ಲಿ ನಡೆಯಿತು?",
      hasFinancialLoss: "ಈ ಘಟನೆಯಲ್ಲಿ ಹಣ ನಷ್ಟವಾಗಿದೆಯೇ?",
      yesLabel: "ಹೌದು, ಹಣ ನಷ್ಟವಾಗಿದೆ",
      noLabel: "ಹಣದ ನಷ್ಟವಿಲ್ಲ",
      amountLostInr: "ನಷ್ಟವಾದ ಮೊತ್ತ (INR)",
      transactionId: "UPI ವಹಿವಾಟು ID / UTR ಸಂಖ್ಯೆ",
      bankOrWallet: "ನಿಮ್ಮ ಬ್ಯಾಂಕ್ ಅಥವಾ ಪೇಮೆಂಟ್ ಆ್ಯಪ್ ಹೆಸರು",
      suspectIdentifier: "ವಂಚಕರ ಫೋನ್ ಸಂಖ್ಯೆ / UPI ID / ವೆಬ್‌ಸೈಟ್",
      incidentDescription: "ಏನಾಯಿತು? (ನಿಮ್ಮ ಸ್ವಂತ ಮಾತುಗಳಲ್ಲಿ)",
      evidenceNotes: "ಹೆಚ್ಚುವರಿ ಪುರಾವೆ ವಿವರಗಳು (ಐಚ್ಛಿಕ)",
      reviewButton: "ದೂರು ದಾಖಲೆಯನ್ನು ಪರಿಶೀಲಿಸಿ",
      backToEditButton: "ವಿವರಗಳನ್ನು ಬದಲಾಯಿಸಿ",
      downloadPdfButton: "ದೂರು PDF ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ",
      closeComplaintButton: "ಫಾರ್ಮ್ ಮುಚ್ಚಿ",
      pdfSuccessMessage: "ನಿಮ್ಮ ದೂರು ಕರಡು PDF ಡೌನ್‌ಲೋಡ್ ಆಗಿದೆ. ಅಧಿಕೃತವಾಗಿ ಸಲ್ಲಿಸುವ ಮೊದಲು ದಯವಿಟ್ಟು ಎಚ್ಚರಿಕೆಯಿಂದ ಪರಿಶೀಲಿಸಿ.",
    },
    chatbot: {
      ...ENGLISH_PACK.chatbot,
      heading: "AI ಸೈಬರ್ ಸುರಕ್ಷತಾ ಸಹಾಯಕ",
      subheading: "ಅನುಮಾನಾಸ್ಪದ ಕರೆಗಳು, UPI ಪಾವತಿ, OTP ಅಥವಾ ವಂಚನೆ ನಡೆದ ನಂತರ ಏನು ಮಾಡಬೇಕೆಂದು ಕನ್ನಡದಲ್ಲಿ ಕೇಳಿ.",
      languageSyncLabel: "ಚಾಟ್ ಭಾಷೆ",
      welcomeMessage:
        "ನಮಸ್ಕಾರ! ನಾನು ನಿಮ್ಮ CyberTab ಸುರಕ್ಷತಾ ಮಾರ್ಗದರ್ಶಿ. ಆನ್‌ಲೈನ್ ವಂಚನೆಗಳು, ಸುರಕ್ಷಿತ UPI ಪಾವತಿಗಳು ಅಥವಾ ತಪ್ಪು ಲಿಂಕ್ ಕ್ಲಿಕ್ ಮಾಡಿದಾಗ ಏನು ಮಾಡಬೇಕೆಂದು ನೀವು ಕೇಳಬಹುದು.",
      suggestedHeading: "ಸಾಮಾನ್ಯ ಪ್ರಶ್ನೆಗಳು",
      suggestedQuestions: [
        "ಹಣ ಪಡೆಯಲು UPI PIN ನಮೂದಿಸಲು ಒಬ್ಬರು ಕೇಳುತ್ತಿದ್ದಾರೆ. ಇದು ಸುರಕ್ಷಿತವೇ?",
        "ತಪ್ಪಿ ನಕಲಿ ಬ್ಯಾಂಕ್ KYC ಲಿಂಕ್ ಕ್ಲಿಕ್ ಮಾಡಿದ್ದೇನೆ. ಈಗ ನಾನು ಏನು ಮಾಡಬೇಕು?",
        "ನಕಲಿ 'ಡಿಜಿಟಲ್ ಅರೆಸ್ಟ್' ಪೊಲೀಸ್ ಕರೆಯನ್ನು ಹೇಗೆ ಗುರುತಿಸುವುದು?",
        "ಖಾತೆಯಿಂದ ಹಣ ಕಳೆದುಹೋದರೆ ತಕ್ಷಣ ಯಾವ ಸಂಖ್ಯೆಗೆ ಕರೆ ಮಾಡಬೇಕು?",
      ],
      inputPlaceholder: "ನಿಮ್ಮ ಸೈಬರ್ ಸುರಕ್ಷತಾ ಪ್ರಶ್ನೆಯನ್ನು ಇಲ್ಲಿ ಟೈಪ್ ಮಾಡಿ...",
      sendButton: "ಕಳುಹಿಸಿ",
      thinkingLabel: "ಉತ್ತರ ಸಿದ್ಧವಾಗುತ್ತಿದೆ...",
      errorRetry: "ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ",
      clearChat: "ಹೊಸ ಚಾಟ್",
    },
    awareness: {
      ...ENGLISH_PACK.awareness,
      heading: "ಭಾರತದಲ್ಲಿ ಸಾಮಾನ್ಯ ಆನ್‌ಲೈನ್ ವಂಚನೆಗಳು",
      subheading: "ವಂಚಕರು ಜನರನ್ನು ಹೇಗೆ ಮೋಸಗೊಳಿಸುತ್ತಾರೆ ಎಂಬುದನ್ನು ತಿಳಿದುಕೊಳ್ಳಿ ಮತ್ತು ನಿಮ್ಮ ಉಳಿತಾಯವನ್ನು ರಕ್ಷಿಸಿ.",
      helpline247: "24x7 ಸಹಾಯವಾಣಿ",
      emergencyHeading: "ತುರ್ತು ಕ್ರಮ: ವಂಚನೆ ನಡೆದರೆ ತಕ್ಷಣ ಏನು ಮಾಡಬೇಕು",
      emergencySubheading: "ಮೊದಲ 1 ರಿಂದ 2 ಗಂಟೆಗಳಲ್ಲಿ ಕ್ರಮ ಕೈಗೊಂಡರೆ ಹಣವನ್ನು ತಡೆಯುವ ಸಾಧ್ಯತೆ ಹೆಚ್ಚು.",
    },
    footer: {
      ...ENGLISH_PACK.footer,
      tagline: "ಭಾರತದ ಡಿಜಿಟಲ್ ನಾಗರಿಕರನ್ನು—ವಿಶೇಷವಾಗಿ ಹಿರಿಯ ನಾಗರಿಕರು ಮತ್ತು ಕುಟುಂಬಗಳನ್ನು—ಆನ್‌ಲೈನ್‌ನಲ್ಲಿ ಸುರಕ್ಷಿತವಾಗಿಡುವ ಪ್ರಯತ್ನ.",
      links: {
        about: "CyberTab ಬಗ್ಗೆ",
        privacy: "ಗೌಪ್ಯತಾ ನೀತಿ",
        terms: "ನಿಯಮಗಳು ಮತ್ತು ಷರತ್ತುಗಳು",
        resources: "ಸೈಬರ್ ಸುರಕ್ಷತಾ ಸಂಪನ್ಮೂಲಗಳು",
        contact: "ಸಂಪರ್ಕ ಮತ್ತು ಬೆಂಬಲ",
      },
      modalClose: "ಮುಚ್ಚಿ",
    },
  },

  bn: {
    ...ENGLISH_PACK,
    nav: {
      home: "হোম",
      detector: "স্ক্যাম যাচাই",
      agent: "AI এজেন্ট",
      chatbot: "AI সহায়ক",
      awareness: "সুরক্ষা গাইড",
      primaryCta: "স্ক্যাম যাচাই",
    },
    accessibility: {
      languageLabel: "ভাষা",
      textSizeLabel: "অক্ষরের আকার",
      normalSize: "সাধারণ",
      largeSize: "বড়",
      helplineReminder: "জাতীয় সাইবার ক্রাইম হেল্পলাইন: 1930 · cybercrime.gov.in",
    },
    hero: {
      badge: "CyberTab · ভারতীয় ডিজিটাল নাগরিক সহায়তা",
      headline: "সতর্ক থাকুন। সুরক্ষিত থাকুন। সাইবার নিরাপদ থাকুন।",
      subtitle:
        "CyberTab ভারতের নাগরিকদের সন্দেহজনক বার্তা চিনতে, সহজ ভাষায় অনলাইন প্রতারণার কৌশল বুঝতে এবং অভিযোগের খসড়া তৈরি করতে সাহায্য করে।",
      ctaCheck: "স্ক্যাম যাচাই করুন",
      ctaChat: "AI-এর সাথে কথা বলুন",
      ctaLearn: "সাইবার নিরাপত্তা শিখুন",
      steps: [
        {
          num: "01",
          title: "চিহ্নিত করুন",
          desc: "সন্দেহজনক SMS, হোয়াটসঅ্যাপ মেসেজ, লিঙ্ক পেস্ট করুন বা স্ক্রিনশট আপলোড করুন।",
        },
        {
          num: "02",
          title: "বুঝুন",
          desc: "জটিল প্রযুক্তিগত শব্দ ছাড়াই সহজ ভাষায় বিপদের লক্ষণ এবং সুরক্ষার উপায় জানুন।",
        },
        {
          num: "03",
          title: "রক্ষা করুন",
          desc: "ভারতে প্রচলিত অনলাইন প্রতারণা সম্পর্কে জানুন এবং প্রয়োজনে অভিযোগের PDF খসড়া তৈরি করুন।",
        },
      ],
      imageAlt: "বাড়িতে ট্যাবলেটে শান্তভাবে তথ্য দেখছেন এক ভারতীয় প্রবীণ দম্পতি",
    },
    detector: {
      ...ENGLISH_PACK.detector,
      heading: "AI স্ক্যাম ডিটেক্টর",
      subheading:
        "সন্দেহজনক SMS, হোয়াটসঅ্যাপ বার্তা, ইমেল, লিঙ্ক পেস্ট করুন বা স্ক্রিনশট আপলোড করুন। অজানা লিঙ্কে সরাসরি ক্লিক করবেন না।",
      textLabel: "সন্দেহজনক বার্তা, ইমেল বা লিঙ্ক",
      textPlaceholder: "এখানে সন্দেহজনক বার্তা বা লিঙ্ক পেস্ট করুন...",
      uploadLabel: "স্ক্রিনশট আপলোড করুন (ঐচ্ছিক)",
      uploadButton: "স্ক্রিনশট বেছে নিন",
      removeImage: "ছবি সরান",
      analyzeButton: "প্রতারণার লক্ষণ যাচাই করুন",
      analyzingButton: "যাচাই করা হচ্ছে...",
      clearButton: "মুছে ফেলুন",
      resultHeading: "বিশ্লেষণের ফলাফল",
      riskLabels: {
        "High Risk": "উচ্চ ঝুঁকি (High Risk)",
        Suspicious: "সন্দেহজনক (Suspicious)",
        "Low Risk": "কম ঝুঁকি (Low Risk)",
      },
      warningSignsTitle: "সতর্কতামূলক লক্ষণ",
      recommendationsTitle: "আপনার পরবর্তী করণীয়",
      disclaimerHeading: "গুরুত্বপূর্ণ সতর্কীকরণ",
      generateComplaintBtn: "Generate Complaint File",
      complaintHint: "এই ঘটনার বিষয়ে অভিযোগ করতে চান? পর্যালোচনার জন্য অভিযোগের PDF খসড়া তৈরি করুন।",
      validationEmpty: "অনুগ্রহ করে প্রথমে একটি বার্তা, লিঙ্ক পেস্ট করুন বা স্ক্রিনশট আপলোড করুন।",
    },
    agent: {
      ...ENGLISH_PACK.agent,
      badge: "স্বয়ংক্রিয় বহু-ধাপের তদন্ত",
      heading: "AI সাইবার সুরক্ষা এজেন্ট",
      subheading:
        "আমাদের AI এজেন্টকে বলুন কী ঘটেছে। এটি ভারতীয় স্ক্যাম প্যাটার্ন যাচাই করে, লিঙ্ক না খুলেই নিরাপদে পরীক্ষা করে এবং আপনার পরিস্থিতির জন্য ধাপে ধাপে সুরক্ষা পরিকল্পনা তৈরি করে।",
      inputLabel: "কী ঘটেছে তা বর্ণনা করুন",
      inputPlaceholder:
        "উদাহরণ: কেউ ব্যাংক কর্মকর্তা সেজে ফোন করে লিঙ্কে ক্লিক করতে বা OTP বলতে বলেছে...",
      presetHeading: "উদাহরণ পরিস্থিতি চেষ্টা করুন:",
      presets: [
        {
          label: "ভিডিও কল 'ডিজিটাল অ্যারেস্ট' হুমকি",
          text: "Someone called me on WhatsApp video claiming to be from Mumbai Police / CBI. They say my Aadhaar is linked to an illegal parcel and are asking me to transfer Rs 50,000 for verification.",
          flags: { moneyLost: false, sharedOtpOrPin: false, installedRemoteApp: false, clickedUnknownLink: false },
        },
        {
          label: "ভুয়া ব্যাংক KYC লিঙ্কে ক্লিক",
          text: "I received an SMS saying my SBI YONO account will be blocked today and I clicked bit.ly/sbi-kyc-update and entered my details.",
          flags: { moneyLost: false, sharedOtpOrPin: true, installedRemoteApp: false, clickedUnknownLink: true },
        },
        {
          label: "AnyDesk ইনস্টল / OTP শেয়ার",
          text: "A caller claiming to be from courier support asked me to install AnyDesk to receive my delivery and Rs 12,000 was deducted from my account.",
          flags: { moneyLost: true, sharedOtpOrPin: true, installedRemoteApp: true, clickedUnknownLink: false },
        },
      ],
      flagsLegend: "ইতিমধ্যে যা ঘটেছে তা নির্বাচন করুন (ঐচ্ছিক):",
      flagMoneyLost: "টাকা কেটে নেওয়া হয়েছে",
      flagSharedOtp: "OTP বা UPI PIN শেয়ার করেছি",
      flagRemoteApp: "AnyDesk / TeamViewer ইনস্টল করেছি",
      flagClickedLink: "অজানা লিঙ্কে ক্লিক করেছি",
      runButton: "AI সুরক্ষা এজেন্ট চালান",
      runningButton: "এজেন্ট তদন্ত করছে...",
      readyTitle: "তদন্তের জন্য প্রস্তুত",
      readySubtitle:
        "বাম দিকে আপনার পরিস্থিতি লিখুন। CyberTab AI এজেন্ট নিরাপত্তা যাচাই করে আপনার নির্বাচিত ভাষায় স্পষ্ট কর্মপরিকল্পনা তৈরি করবে।",
      runningStatus: "AI সুরক্ষা এজেন্ট প্যাটার্ন যাচাই করছে এবং আপনার পরিকল্পনা তৈরি করছে...",
      stepsHeading: "এজেন্ট তদন্তের ধাপ",
      validationEmpty: "AI সুরক্ষা এজেন্টের সাহায্যের জন্য অনুগ্রহ করে কী ঘটেছে তা বর্ণনা করুন।",
      errorFallback: "AI সুরক্ষা এজেন্ট এখন তদন্ত সম্পূর্ণ করতে পারেনি। অনুগ্রহ করে আবার চেষ্টা করুন।",
      urgencyLabels: {
        "Immediate Action": "অবিলম্বে ব্যবস্থা নিন",
        Caution: "সতর্কতা প্রয়োজন",
        Guidance: "সুরক্ষা নির্দেশনা",
      },
      toolLabels: {
        inspectUrlSafety: "লিঙ্ক নিরাপদে পরীক্ষা করা হয়েছে",
        checkScamPatternDatabase: "ভারতীয় স্ক্যাম প্যাটার্ন যাচাই করা হয়েছে",
        getOfficialSupportChannels: "সরকারি হেল্পলাইন যাচাই করা হয়েছে",
        buildVictimActionChecklist: "সুরক্ষা চেকলিস্ট তৈরি করা হয়েছে",
      },
      toolSummaries: {
        inspectUrlSafety: '"{host}" না খুলেই মেমরিতে নিরাপদে পরীক্ষা করা হয়েছে।',
        checkScamPatternDatabaseMatched: "{count}টি পরিচিত ভারতীয় স্ক্যাম প্যাটার্ন পাওয়া গেছে।",
        checkScamPatternDatabaseNone: "পরিচিত ভারতীয় স্ক্যাম প্যাটার্নের সাথে পরিস্থিতি যাচাই করা হয়েছে।",
        getOfficialSupportChannels: "জাতীয় হেল্পলাইন 1930, cybercrime.gov.in এবং ব্যাংক নির্দেশনা পাওয়া গেছে।",
        buildVictimActionChecklist: "এই ঘটনার জন্য {count}টি অগ্রাধিকারমূলক নিরাপত্তা পদক্ষেপ প্রস্তুত করা হয়েছে।",
      },
    },
    complaint: {
      ...ENGLISH_PACK.complaint,
      heading: "সাইবার ক্রাইম অভিযোগের খসড়া তৈরি করুন",
      subheading: "শুধুমাত্র আপনার সঠিকভাবে জানা তথ্যই লিখুন। CyberTab নিজে থেকে কোনো তথ্য যোগ করে না।",
      draftNoticeTitle: "খসড়া নথির বিজ্ঞপ্তি",
      draftNoticeBody:
        "এই PDF শুধুমাত্র আপনার পর্যালোচনার জন্য একটি খসড়া। অনুগ্রহ করে সরকারি অভিযোগ cybercrime.gov.in-এ অথবা 1930 নম্বরে কল করে দায়ের করুন।",
      fullName: "আপনার সম্পূর্ণ নাম",
      phoneNumber: "মোবাইল নম্বর",
      email: "ইমেল (ঐচ্ছিক)",
      cityState: "শহর ও রাজ্য",
      incidentDate: "ঘটনার তারিখ",
      incidentTime: "আনুমানিক সময় (ঐচ্ছিক)",
      channel: "এটি কোথায় ঘটেছে?",
      hasFinancialLoss: "এই ঘটনায় কি আর্থিক ক্ষতি হয়েছে?",
      yesLabel: "হ্যাঁ, টাকা খোয়া গেছে",
      noLabel: "কোনো আর্থিক ক্ষতি হয়নি",
      amountLostInr: "ক্ষতির পরিমাণ (INR)",
      transactionId: "UPI ট্রানজ্যাকশন ID / UTR নম্বর",
      bankOrWallet: "আপনার ব্যাংক বা পেমেন্ট অ্যাপের নাম",
      suspectIdentifier: "প্রতারকের ফোন নম্বর / UPI ID / ওয়েবসাইট",
      incidentDescription: "কী ঘটেছে? (আপনার নিজের ভাষায়)",
      evidenceNotes: "অতিরিক্ত প্রমাণের বিবরণ (ঐচ্ছিক)",
      reviewButton: "অভিযোগের নথি পর্যালোচনা করুন",
      backToEditButton: "তথ্য পরিবর্তন করুন",
      downloadPdfButton: "অভিযোগ PDF ডাউনলোড করুন",
      closeComplaintButton: "ফর্ম বন্ধ করুন",
      pdfSuccessMessage: "আপনার অভিযোগের খসড়া PDF ডাউনলোড হয়েছে। সরকারিভাবে জমা দেওয়ার আগে ভালোভাবে যাচাই করুন।",
    },
    chatbot: {
      ...ENGLISH_PACK.chatbot,
      heading: "AI সাইবার সুরক্ষা সহায়ক",
      subheading: "সন্দেহজনক কল, UPI পেমেন্ট, OTP বা প্রতারণার শিকার হলে কী করবেন তা সহজ বাংলায় জিজ্ঞাসা করুন।",
      languageSyncLabel: "চ্যাটের ভাষা",
      welcomeMessage:
        "নমস্কার! আমি আপনার CyberTab সুরক্ষা সহায়ক। অনলাইন প্রতারণা, নিরাপদ ডিজিটাল পেমেন্ট বা ভুল লিঙ্কে ক্লিক করলে কী করবেন সে সম্পর্কে আমাকে প্রশ্ন করতে পারেন।",
      suggestedHeading: "সাধারণ প্রশ্ন",
      suggestedQuestions: [
        "টাকা পাওয়ার জন্য কেউ আমাকে UPI PIN দিতে বলেছে। এটি কি নিরাপদ?",
        "ভুল করে নকল ব্যাঙ্ক KYC লিঙ্কে ক্লিক করে ফেলেছি। এখন কী করব?",
        "নকল 'ডিজিটাল অ্যারেস্ট' পুলিশ কল কীভাবে চিনব?",
        "অ্যাকাউন্ট থেকে টাকা কেটে গেলে সঙ্গে সঙ্গে কোন নম্বরে ফোন করব?",
      ],
      inputPlaceholder: "আপনার সাইবার সুরক্ষা প্রশ্ন এখানে লিখুন...",
      sendButton: "পাঠান",
      thinkingLabel: "সহজ উত্তর তৈরি হচ্ছে...",
      errorRetry: "আবার চেষ্টা করুন",
      clearChat: "নতুন চ্যাট",
    },
    awareness: {
      ...ENGLISH_PACK.awareness,
      heading: "ভারতে প্রচলিত সাধারণ অনলাইন প্রতারণা",
      subheading: "প্রতারকরা কীভাবে মানুষকে ঠকায় তা জানুন এবং আপনার সঞ্চয় সুরক্ষিত রাখুন।",
      helpline247: "24x7 হেল্পলাইন",
      emergencyHeading: "জরুরি পদক্ষেপ: প্রতারণা হলে সঙ্গে সঙ্গে কী করবেন",
      emergencySubheading: "প্রথম ১ থেকে ২ ঘণ্টার মধ্যে ব্যবস্থা নিলে খোয়া যাওয়া টাকা আটকানোর সম্ভাবনা সবচেয়ে বেশি।",
    },
    footer: {
      ...ENGLISH_PACK.footer,
      tagline: "ভারতের ডিজিটাল নাগরিকদের—বিশেষ করে প্রবীণ নাগরিক ও পরিবারগুলিকে—অনলাইনে নিরাপদ রাখার উদ্যোগ।",
      links: {
        about: "CyberTab সম্পর্কে",
        privacy: "গোপনীয়তা নীতি",
        terms: "শর্তাবলী",
        resources: "সাইবার সুরক্ষা সংস্থান",
        contact: "যোগাযোগ ও সহায়তা",
      },
      modalClose: "বন্ধ করুন",
    },
  },

  gu: {
    ...ENGLISH_PACK,
    nav: {
      home: "હોમ",
      detector: "સ્કેમ તપાસો",
      agent: "AI એજન્ટ",
      chatbot: "AI સહાયક",
      awareness: "સુરક્ષા માર્ગદર્શિકા",
      primaryCta: "સ્કેમ તપાસો",
    },
    accessibility: {
      languageLabel: "ભાષા",
      textSizeLabel: "અક્ષરનું કદ",
      normalSize: "સામાન્ય",
      largeSize: "મોટું",
      helplineReminder: "રાષ્ટ્રીય સાયબર ક્રાઇમ હેલ્પલાઇન: 1930 · cybercrime.gov.in",
    },
    hero: {
      badge: "CyberTab · ભારતીય ડિજિટલ નાગરિક સહાય",
      headline: "સતર્ક રહો. સુરક્ષિત રહો. સાયબર સુરક્ષિત રહો.",
      subtitle:
        "CyberTab ભારતના નાગરિકોને શંકાસ્પદ સંદેશાઓ ઓળખવામાં, ઓનલાઈન છેતરપિંડીની રીતો સરળ ભાષામાં સમજવામાં અને ફરિયાદનો મુસદ્દો તૈયાર કરવામાં મદદ કરે છે.",
      ctaCheck: "સ્કેમ તપાસો",
      ctaChat: "AI સાથે વાત કરો",
      ctaLearn: "સાયબર સુરક્ષા શીખો",
      steps: [
        {
          num: "01",
          title: "ઓળખો",
          desc: "કોઈપણ શંકાસ્પદ SMS, વોટ્સએપ સંદેશ, લિંક પેસ્ટ કરો અથવા સ્ક્રીનશોટ અપલોડ કરો.",
        },
        {
          num: "02",
          title: "સમજો",
          desc: "મુશ્કેલ તકનીકી શબ્દો વગર સરળ ભાષામાં ચેતવણીના સંકેતો અને સુરક્ષાના ઉપાયો વાંચો.",
        },
        {
          num: "03",
          title: "સુરક્ષિત રહો",
          desc: "ભારતમાં થતી સામાન્ય ઓનલાઈન છેતરપિંડી વિશે જાણો અને જરૂર પડે ત્યારે ફરિયાદ PDF ડ્રાફ્ટ તૈયાર કરો.",
        },
      ],
      imageAlt: "ઘરે ટેબ્લેટ પર શાંતિથી માહિતી જોઈ રહેલા ભારતીય વરિષ્ઠ દંપતી",
    },
    detector: {
      ...ENGLISH_PACK.detector,
      heading: "AI સ્કેમ ડિટેક્ટર",
      subheading:
        "શંકાસ્પદ SMS, વોટ્સએપ સંદેશ, ઈમેલ, લિંક પેસ્ટ કરો અથવા સ્ક્રીનશોટ અપલોડ કરો. અજાણી લિંક પર સીધું ક્લિક કરશો નહીં.",
      textLabel: "શંકાસ્પદ સંદેશ, ઈમેલ અથવા લિંક",
      textPlaceholder: "અહીં શંકાસ્પદ સંદેશ અથવા લિંક પેસ્ટ કરો...",
      uploadLabel: "સ્ક્રીનશોટ અપલોડ કરો (વૈકલ્પિક)",
      uploadButton: "સ્ક્રીનશોટ પસંદ કરો",
      removeImage: "ફોટો દૂર કરો",
      analyzeButton: "સ્કેમના સંકેતો તપાસો",
      analyzingButton: "તપાસ ચાલી રહી છે...",
      clearButton: "સાફ કરો",
      resultHeading: "તપાસનું પરિણામ",
      warningSignsTitle: "મળેલા ચેતવણીના સંકેતો",
      recommendationsTitle: "તમારે આગળ શું કરવું જોઈએ",
      disclaimerHeading: "મહત્વપૂર્ણ સૂચના",
      generateComplaintBtn: "Generate Complaint File",
      complaintHint: "શું તમે આ ઘટના અંગે ફરિયાદ નોંધાવવા માંગો છો? સમીક્ષા માટે ફરિયાદ PDF ડ્રાફ્ટ તૈયાર કરો.",
      validationEmpty: "કૃપા કરીને પહેલા સંદેશ, લિંક પેસ્ટ કરો અથવા સ્ક્રીનશોટ અપલોડ કરો.",
    },
    agent: {
      ...ENGLISH_PACK.agent,
      badge: "સ્વયંસંચાલિત બહુ-પગલાં તપાસ",
      heading: "AI સાયબર સુરક્ષા એજન્ટ",
      subheading:
        "અમારા AI એજન્ટને જણાવો કે શું થયું. તે ભારતીય સ્કેમ પેટર્ન તપાસે છે, શંકાસ્પદ લિંક્સ ખોલ્યા વિના સુરક્ષિત રીતે તપાસે છે અને તમારી પરિસ્થિતિ મુજબ પગલાંવાર સુરક્ષા યોજના બનાવે છે.",
      inputLabel: "શું થયું તે જણાવો",
      inputPlaceholder:
        "ઉદાહરણ: કોઈએ બેંક અધિકારી બનીને ફોન કર્યો અને લિંક પર ક્લિક કરવા કે OTP જણાવવા કહ્યું...",
      presetHeading: "ઉદાહરણ પરિસ્થિતિ અજમાવો:",
      presets: [
        {
          label: "વીડિયો કૉલ 'ડિજિટલ અરેસ્ટ' ધમકી",
          text: "Someone called me on WhatsApp video claiming to be from Mumbai Police / CBI. They say my Aadhaar is linked to an illegal parcel and are asking me to transfer Rs 50,000 for verification.",
          flags: { moneyLost: false, sharedOtpOrPin: false, installedRemoteApp: false, clickedUnknownLink: false },
        },
        {
          label: "નકલી બેંક KYC લિંક પર ક્લિક",
          text: "I received an SMS saying my SBI YONO account will be blocked today and I clicked bit.ly/sbi-kyc-update and entered my details.",
          flags: { moneyLost: false, sharedOtpOrPin: true, installedRemoteApp: false, clickedUnknownLink: true },
        },
        {
          label: "AnyDesk ઇન્સ્ટોલ / OTP શેર કર્યો",
          text: "A caller claiming to be from courier support asked me to install AnyDesk to receive my delivery and Rs 12,000 was deducted from my account.",
          flags: { moneyLost: true, sharedOtpOrPin: true, installedRemoteApp: true, clickedUnknownLink: false },
        },
      ],
      flagsLegend: "જે પહેલાથી બની ગયું છે તે પસંદ કરો (વૈકલ્પિક):",
      flagMoneyLost: "પૈસા કપાઈ ગયા છે",
      flagSharedOtp: "OTP અથવા UPI PIN શેર કર્યો",
      flagRemoteApp: "AnyDesk / TeamViewer ઇન્સ્ટોલ કર્યું",
      flagClickedLink: "અજાણી લિંક પર ક્લિક કર્યું",
      runButton: "AI સુરક્ષા એજન્ટ ચલાવો",
      runningButton: "એજન્ટ તપાસ કરી રહ્યો છે...",
      readyTitle: "તપાસ માટે તૈયાર",
      readySubtitle:
        "ડાબી બાજુ તમારી પરિસ્થિતિ લખો. CyberTab AI એજન્ટ સુરક્ષા તપાસ કરીને તમારી પસંદ કરેલી ભાષામાં સ્પષ્ટ કાર્યયોજના તૈયાર કરશે.",
      runningStatus: "AI સુરક્ષા એજન્ટ પેટર્ન તપાસી રહ્યો છે અને તમારી યોજના તૈયાર કરી રહ્યો છે...",
      stepsHeading: "એજન્ટ તપાસના પગલાં",
      validationEmpty: "AI સુરક્ષા એજન્ટ મદદ કરી શકે તે માટે કૃપા કરીને શું થયું તે જણાવો.",
      errorFallback: "AI સુરક્ષા એજન્ટ અત્યારે તપાસ પૂર્ણ કરી શક્યો નથી. કૃપા કરીને ફરી પ્રયાસ કરો.",
      urgencyLabels: {
        "Immediate Action": "તાત્કાલિક પગલાં જરૂરી",
        Caution: "સાવચેતી જરૂરી",
        Guidance: "સુરક્ષા માર્ગદર્શન",
      },
      toolLabels: {
        inspectUrlSafety: "લિંકની સુરક્ષિત તપાસ કરાઈ",
        checkScamPatternDatabase: "ભારતીય સ્કેમ પેટર્ન તપાસાયા",
        getOfficialSupportChannels: "સત્તાવાર હેલ્પલાઇન ચકાસાઈ",
        buildVictimActionChecklist: "વ્યક્તિગત સુરક્ષા સૂચિ તૈયાર કરાઈ",
      },
      toolSummaries: {
        inspectUrlSafety: '"{host}" ને ખોલ્યા વિના મેમરીમાં સુરક્ષિત રીતે તપાસવામાં આવ્યું.',
        checkScamPatternDatabaseMatched: "{count} જાણીતા ભારતીય સ્કેમ પેટર્ન મળ્યા.",
        checkScamPatternDatabaseNone: "જાણીતા ભારતીય સ્કેમ પેટર્ન સામે પરિસ્થિતિ તપાસાઈ.",
        getOfficialSupportChannels: "રાષ્ટ્રીય હેલ્પલાઇન 1930, cybercrime.gov.in અને બેંક સૂચનાઓ મેળવાઈ.",
        buildVictimActionChecklist: "આ ઘટના માટે {count} પ્રાથમિકતા સુરક્ષા પગલાં તૈયાર કરાયા.",
      },
    },
    complaint: {
      ...ENGLISH_PACK.complaint,
      heading: "સાયબર ક્રાઇમ ફરિયાદ ડ્રાફ્ટ તૈયાર કરો",
      subheading: "ફક્ત તે જ વિગતો ભરો જે તમને સાચી ખબર હોય. CyberTab પોતાની રીતે કોઈ માહિતી ઉમેરતું નથી.",
      draftNoticeTitle: "ડ્રાફ્ટ દસ્તાવેજ સૂચના",
      draftNoticeBody:
        "આ PDF ફક્ત તમારી સમીક્ષા માટેનો ડ્રાફ્ટ છે. કૃપા કરીને સત્તાવાર ફરિયાદ cybercrime.gov.in પર અથવા 1930 પર કૉલ કરીને નોંધાવો.",
      fullName: "તમારું પૂરું નામ",
      phoneNumber: "મોબાઇલ નંબર",
      cityState: "શહેર અને રાજ્ય",
      incidentDate: "ઘટનાની તારીખ",
      reviewButton: "ફરિયાદ દસ્તાવેજ તપાસો",
      backToEditButton: "વિગતો સુધારો",
      downloadPdfButton: "ફરિયાદ PDF ડાઉનલોડ કરો",
      closeComplaintButton: "ફોર્મ બંધ કરો",
    },
    chatbot: {
      ...ENGLISH_PACK.chatbot,
      heading: "AI સાયબર સુરક્ષા સહાયક",
      subheading: "શંકાસ્પદ કોલ્સ, UPI પેમેન્ટ, OTP અથવા છેતરપિંડી પછી શું કરવું તે સરળ ગુજરાતીમાં પૂછો.",
      languageSyncLabel: "ચેટની ભાષા",
      welcomeMessage:
        "નમસ્તે! હું તમારો CyberTab સુરક્ષા માર્ગદર્શક છું. તમે મને ઓનલાઈન છેતરપિંડી, સુરક્ષિત ડિજિટલ પેમેન્ટ અથવા ખોટી લિંક પર ક્લિક થાય તો શું કરવું તે પૂછી શકો છો.",
      suggestedHeading: "સામાન્ય પ્રશ્નો",
      suggestedQuestions: [
        "પૈસા મેળવવા માટે કોઈએ મને UPI PIN નાખવા કહ્યું છે. શું આ સુરક્ષિત છે?",
        "ભૂલથી નકલી બેંક KYC લિંક પર ક્લિક થઈ ગયું છે. મારે અત્યારે શું કરવું જોઈએ?",
        "નકલી 'ડિજિટલ અરેસ્ટ' પોલીસ કોલ કેવી રીતે ઓળખવો?",
        "ખાતામાંથી પૈસા કપાઈ જાય તો તરત કયા નંબર પર કોલ કરવો?",
      ],
      inputPlaceholder: "તમારો સાયબર સુરક્ષા પ્રશ્ન અહીં લખો...",
      sendButton: "મોકલો",
      thinkingLabel: "સરળ જવાબ તૈયાર થઈ રહ્યો છે...",
      errorRetry: "ફરી પ્રયાસ કરો",
      clearChat: "નવી ચેટ",
    },
    awareness: {
      ...ENGLISH_PACK.awareness,
      heading: "ભારતમાં થતા સામાન્ય ઓનલાઈન સ્કેમ",
      subheading: "જાણો કે ઠગ લોકો કેવી રીતે છેતરે છે અને તમારી બચતને સુરક્ષિત રાખવાની સરળ રીતો.",
      helpline247: "24x7 હેલ્પલાઇન",
      emergencyHeading: "કટોકટી પગલાં: છેતરપિંડી થાય તો તરત શું કરવું",
      emergencySubheading: "પ્રથમ 1 થી 2 કલાકમાં પગલાં લેવાથી પૈસા બચવાની શક્યતા સૌથી વધુ હોય છે.",
      emergencySteps: [
        {
          title: "તરત 1930 પર કૉલ કરો",
          detail: "વધુ સમય બગાડ્યા વગર રાષ્ટ્રીય સાયબર ક્રાઇમ હેલ્પલાઇન 1930 (24x7 ટોલ-ફ્રી) પર કૉલ કરો.",
        },
        {
          title: "cybercrime.gov.in પર રિપોર્ટ કરો",
          detail: "ભારત સરકારના સત્તાવાર પોર્ટલ પર ટ્રાન્ઝેક્શન ID અને સ્ક્રીનશોટ સાથે ફરિયાદ નોંધાવો.",
        },
        {
          title: "બેંક કાર્ડ અને UPI બ્લોક કરાવો",
          detail: "તમારી બેંકના સત્તાવાર કસ્ટમર કેર પર તરત કૉલ કરીને કાર્ડ, UPI અથવા ખાતું ફ્રીઝ કરાવો.",
        },
        {
          title: "બધા પુરાવા સાચવી રાખો",
          detail: "સંદેશા, કોલ નંબર, UTR નંબર અને સ્ક્રીનશોટ સુરક્ષિત રાખો; કંઈપણ ડિલીટ કરશો નહીં.",
        },
      ],
    },
    footer: {
      ...ENGLISH_PACK.footer,
      tagline: "ભારતના ડિજિટલ નાગરિકો—ખાસ કરીને વરિષ્ઠ નાગરિકો અને પરિવારો—ને ઓનલાઈન સુરક્ષિત રાખવાની પહેલ.",
      links: {
        about: "CyberTab વિશે",
        privacy: "ગોપનીયતા નીતિ",
        terms: "નિયમો અને શરતો",
        resources: "સાયબર સુરક્ષા સંસાધનો",
        contact: "સંપર્ક અને સહાય",
      },
      modalClose: "બંધ કરો",
    },
  },

  mr: {
    ...ENGLISH_PACK,
    nav: {
      home: "होम",
      detector: "स्कॅम तपासा",
      agent: "AI एजंट",
      chatbot: "AI सहाय्यक",
      awareness: "सुरक्षा मार्गदर्शक",
      primaryCta: "स्कॅम तपासा",
    },
    accessibility: {
      languageLabel: "भाषा",
      textSizeLabel: "अक्षरांचा आकार",
      normalSize: "सामान्य",
      largeSize: "मोठा",
      helplineReminder: "राष्ट्रीय सायबर क्राइम हेल्पलाइन: 1930 · cybercrime.gov.in",
    },
    hero: {
      badge: "CyberTab · भारतीय डिजिटल नागरिक सहाय्य",
      headline: "सतर्क राहा. सुरक्षित राहा. सायबर सुरक्षित राहा.",
      subtitle:
        "CyberTab भारतातील नागरिकांना संशयास्पद संदेश ओळखण्यास, ऑनलाइन फसवणुकीचे प्रकार सोप्या भाषेत समजून घेण्यास आणि तक्रार मसुदा तयार करण्यास मदत करते.",
      ctaCheck: "स्कॅम तपासा",
      ctaChat: "AI शी बोला",
      ctaLearn: "सायबर सुरक्षा शिका",
      steps: [
        {
          num: "01",
          title: "ओळखा",
          desc: "कोणताही संशयास्पद SMS, व्हॉट्सअॅप संदेश, लिंक पेस्ट करा किंवा स्क्रीनशॉट अपलोड करा.",
        },
        {
          num: "02",
          title: "समजून घ्या",
          desc: "अवघड तांत्रिक शब्दांशिवाय सोप्या भाषेत धोक्याची चिन्हे आणि सुरक्षित राहण्याचे उपाय वाचा.",
        },
        {
          num: "03",
          title: "संरक्षण करा",
          desc: "भारतातील सामान्य ऑनलाइन फसवणूक कशी होते ते शिका आणि गरज पडल्यास तक्रार PDF मसुदा तयार करा.",
        },
      ],
      imageAlt: "घरात टॅबलेटवर शांतपणे माहिती पाहत असलेले भारतीय ज्येष्ठ दाम्पत्य",
    },
    detector: {
      ...ENGLISH_PACK.detector,
      heading: "AI स्कॅम डिटेक्टर",
      subheading:
        "संशयास्पद SMS, व्हॉट्सअॅप संदेश, ईमेल, लिंक पेस्ट करा किंवा स्क्रीनशॉट अपलोड करा. अनोळखी लिंकवर थेट क्लिक करू नका.",
      textLabel: "संशयास्पद संदेश, ईमेल किंवा लिंक",
      textPlaceholder: "संशयास्पद संदेश किंवा लिंक येथे पेस्ट करा...",
      uploadLabel: "स्क्रीनशॉट अपलोड करा (ऐच्छिक)",
      uploadButton: "स्क्रीनशॉट निवडा",
      removeImage: "फोटो काढा",
      analyzeButton: "स्कॅमची चिन्हे तपासा",
      analyzingButton: "तपासणी सुरू आहे...",
      clearButton: "साफ करा",
      resultHeading: "तपासणीचा निकाल",
      warningSignsTitle: "आढळलेली धोक्याची चिन्हे",
      recommendationsTitle: "तुम्ही पुढे काय करावे",
      disclaimerHeading: "महत्त्वाची सूचना",
      generateComplaintBtn: "Generate Complaint File",
      complaintHint: "तुम्हाला या घटनेची तक्रार करायची आहे का? पुनरावलोकनासाठी तक्रार PDF मसुदा तयार करा.",
      validationEmpty: "कृपया प्रथम संदेश, लिंक पेस्ट करा किंवा स्क्रीनशॉट अपलोड करा.",
    },
    agent: {
      ...ENGLISH_PACK.agent,
      badge: "स्वयंचलित बहु-टप्प्यांची तपासणी",
      heading: "AI सायबर सुरक्षा एजंट",
      subheading:
        "आमच्या AI एजंटला काय झाले ते सांगा. हा एजंट भारतीय फसवणुकीचे प्रकार तपासतो, संशयास्पद लिंक्स न उघडता सुरक्षितपणे तपासतो आणि तुमच्या परिस्थितीनुसार टप्प्याटप्प्याने सुरक्षा योजना तयार करतो.",
      inputLabel: "काय घडले ते सांगा",
      inputPlaceholder:
        "उदाहरण: कोणीतरी बँक अधिकारी असल्याचे सांगून फोन केला आणि लिंकवर क्लिक करायला किंवा OTP सांगायला लावला...",
      presetHeading: "उदाहरण परिस्थिती वापरून पहा:",
      presets: [
        {
          label: "व्हिडिओ कॉल 'डिजिटल अरेस्ट' धमकी",
          text: "Someone called me on WhatsApp video claiming to be from Mumbai Police / CBI. They say my Aadhaar is linked to an illegal parcel and are asking me to transfer Rs 50,000 for verification.",
          flags: { moneyLost: false, sharedOtpOrPin: false, installedRemoteApp: false, clickedUnknownLink: false },
        },
        {
          label: "बनावट बँक KYC लिंकवर क्लिक",
          text: "I received an SMS saying my SBI YONO account will be blocked today and I clicked bit.ly/sbi-kyc-update and entered my details.",
          flags: { moneyLost: false, sharedOtpOrPin: true, installedRemoteApp: false, clickedUnknownLink: true },
        },
        {
          label: "AnyDesk इन्स्टॉल / OTP शेअर",
          text: "A caller claiming to be from courier support asked me to install AnyDesk to receive my delivery and Rs 12,000 was deducted from my account.",
          flags: { moneyLost: true, sharedOtpOrPin: true, installedRemoteApp: true, clickedUnknownLink: false },
        },
      ],
      flagsLegend: "आधीच घडलेल्या गोष्टी निवडा (ऐच्छिक):",
      flagMoneyLost: "पैसे कट झाले आहेत",
      flagSharedOtp: "OTP किंवा UPI PIN शेअर केला",
      flagRemoteApp: "AnyDesk / TeamViewer इन्स्टॉल केले",
      flagClickedLink: "अनोळखी लिंकवर क्लिक केले",
      runButton: "AI सुरक्षा एजंट चालवा",
      runningButton: "एजंट तपासत आहे...",
      readyTitle: "तपासणीसाठी तयार",
      readySubtitle:
        "डाव्या बाजूला तुमची परिस्थिती लिहा. CyberTab AI एजंट सुरक्षा तपासणी करून तुमच्या निवडलेल्या भाषेत स्पष्ट कृती योजना तयार करेल.",
      runningStatus: "AI सुरक्षा एजंट फसवणुकीचे नमुने तपासून तुमची योजना तयार करत आहे...",
      stepsHeading: "एजंट तपासणीचे टप्पे",
      validationEmpty: "AI सुरक्षा एजंटला मदत करता यावी म्हणून कृपया काय झाले ते लिहा.",
      errorFallback: "AI सुरक्षा एजंट आत्ता तपासणी पूर्ण करू शकला नाही. कृपया पुन्हा प्रयत्न करा.",
      urgencyLabels: {
        "Immediate Action": "तातडीची कारवाई आवश्यक",
        Caution: "सावधगिरी आवश्यक",
        Guidance: "सुरक्षा मार्गदर्शन",
      },
      toolLabels: {
        inspectUrlSafety: "लिंकची सुरक्षित तपासणी केली",
        checkScamPatternDatabase: "भारतीय फसवणूक प्रकार तपासले",
        getOfficialSupportChannels: "अधिकृत हेल्पलाइन तपासल्या",
        buildVictimActionChecklist: "सुरक्षा कृती यादी तयार केली",
      },
      toolSummaries: {
        inspectUrlSafety: '"{host}" न उघडता मेमरीमध्ये सुरक्षितपणे तपासले.',
        checkScamPatternDatabaseMatched: "{count} ज्ञात भारतीय फसवणूक नमुने आढळले.",
        checkScamPatternDatabaseNone: "ज्ञात भारतीय फसवणूक नमुन्यांनुसार परिस्थिती तपासली.",
        getOfficialSupportChannels: "राष्ट्रीय हेल्पलाइन 1930, cybercrime.gov.in आणि बँक सूचना मिळाल्या.",
        buildVictimActionChecklist: "या घटनेसाठी {count} प्राधान्याचे सुरक्षा उपाय तयार केले.",
      },
    },
    complaint: {
      ...ENGLISH_PACK.complaint,
      heading: "सायबर क्राइम तक्रार मसुदा तयार करा",
      subheading: "फक्त तुम्हाला अचूक माहीत असलेली माहिती भरा. CyberTab कोणतीही माहिती मनाने जोडत नाही.",
      draftNoticeTitle: "मसुदा दस्तऐवज सूचना",
      draftNoticeBody:
        "ही PDF फक्त तुमच्या तपासणीसाठी एक मसुदा आहे. कृपया अधिकृत तक्रार cybercrime.gov.in वर किंवा 1930 वर कॉल करून नोंदवा.",
      fullName: "तुमचे पूर्ण नाव",
      phoneNumber: "मोबाईल नंबर",
      cityState: "शहर आणि राज्य",
      incidentDate: "घटनेची तारीख",
      reviewButton: "तक्रार दस्तऐवज तपासा",
      backToEditButton: "माहिती बदला",
      downloadPdfButton: "तक्रार PDF डाउनलोड करा",
      closeComplaintButton: "फॉर्म बंद करा",
    },
    chatbot: {
      ...ENGLISH_PACK.chatbot,
      heading: "AI सायबर सुरक्षा सहाय्यक",
      subheading: "संशयास्पद कॉल, UPI पेमेंट, OTP किंवा फसवणूक झाल्यानंतर काय करावे याबद्दल सोप्या मराठीत प्रश्न विचारा.",
      languageSyncLabel: "चॅटची भाषा",
      welcomeMessage:
        "नमस्कार! मी तुमचा CyberTab सुरक्षा मार्गदर्शक आहे. ऑनलाइन फसवणूक, सुरक्षित डिजिटल पेमेंट किंवा चुकीच्या लिंकवर क्लिक केल्यास काय करावे याबद्दल तुम्ही मला विचारू शकता.",
      suggestedHeading: "नेहमी विचारले जाणारे प्रश्न",
      suggestedQuestions: [
        "पैसे पाठवण्यासाठी कोणीतरी मला UPI PIN टाकायला सांगितले आहे. हे सुरक्षित आहे का?",
        "चुकून बनावट बँक KYC लिंकवर क्लिक झाले आहे. मी आता काय करू?",
        "बनावट 'डिजिटल अरेस्ट' पोलीस कॉल कसा ओळखावा?",
        "खात्यातून पैसे गेल्यास ताबडतोब कोणत्या क्रमांकावर कॉल करावा?",
      ],
      inputPlaceholder: "तुमचा सायबर सुरक्षा प्रश्न येथे लिहा...",
      sendButton: "पाठवा",
      thinkingLabel: "सोपे उत्तर तयार होत आहे...",
      errorRetry: "पुन्हा प्रयत्न करा",
      clearChat: "नवीन चॅट",
    },
    awareness: {
      ...ENGLISH_PACK.awareness,
      heading: "भारतातील सामान्य ऑनलाइन फसवणूक प्रकार",
      subheading: "फसवणूक करणारे लोकांना कसे फसवतात ते समजून घ्या आणि तुमची बचत सुरक्षित ठेवा.",
      helpline247: "24x7 हेल्पलाइन",
      emergencyHeading: "तातडीची पावले: फसवणूक झाल्यास लगेच काय करावे",
      emergencySubheading: "पहिल्या १ ते २ तासांत कारवाई केल्यास पैसे वाचण्याची शक्यता सर्वाधिक असते.",
      emergencySteps: [
        {
          title: "ताबडतोब 1930 वर कॉल करा",
          detail: "उशीर न करता राष्ट्रीय सायबर क्राइम हेल्पलाइन 1930 (24x7 टोल-फ्री) वर कॉल करा.",
        },
        {
          title: "cybercrime.gov.in वर तक्रार नोंदवा",
          detail: "भारत सरकारच्या अधिकृत पोर्टलवर व्यवहार क्रमांक आणि स्क्रीनशॉटसह तक्रार दाखल करा.",
        },
        {
          title: "बँक कार्ड आणि UPI ब्लॉक करा",
          detail: "तुमच्या बँकेच्या अधिकृत कस्टमर केअरवर लगेच कॉल करून कार्ड, UPI किंवा खाते गोठवा.",
        },
        {
          title: "सर्व पुरावे जतन करा",
          detail: "संदेश, कॉल नंबर, UTR क्रमांक आणि स्क्रीनशॉट सुरक्षित ठेवा; काहीही डिलीट करू नका.",
        },
      ],
    },
    footer: {
      ...ENGLISH_PACK.footer,
      tagline: "भारतातील डिजिटल नागरिकांना—विशेषतः ज्येष्ठ नागरिक आणि कुटुंबांना—ऑनलाइन सुरक्षित ठेवण्याचा उपक्रम.",
      links: {
        about: "CyberTab बद्दल",
        privacy: "गोपनीयता धोरण",
        terms: "नियम व अटी",
        resources: "सायबर सुरक्षा साधने",
        contact: "संपर्क व सहाय्य",
      },
      modalClose: "बंद करा",
    },
  },

  ml: {
    ...ENGLISH_PACK,
    nav: {
      home: "ഹോം",
      detector: "തട്ടിപ്പ് പരിശോധന",
      agent: "AI ഏജന്റ്",
      chatbot: "AI സഹായി",
      awareness: "സുരക്ഷാ ഗൈഡ്",
      primaryCta: "തട്ടിപ്പ് പരിശോധന",
    },
    accessibility: {
      languageLabel: "ഭാഷ",
      textSizeLabel: "അക്ഷര വലിപ്പം",
      normalSize: "സാധാരണം",
      largeSize: "വലുത്",
      helplineReminder: "ദേശീയ സൈബർ ക്രൈം ഹെൽപ്പ്‌ലൈൻ: 1930 · cybercrime.gov.in",
    },
    hero: {
      badge: "CyberTab · ഇന്ത്യൻ ഡിജിറ്റൽ പൗര പിന്തുണ",
      headline: "ജാഗ്രത പാലിക്കുക. സുരക്ഷിതരായിരിക്കുക. സൈബർ സുരക്ഷിതരായിരിക്കുക.",
      subtitle:
        "സംശയാസ്പദമായ സന്ദേശങ്ങൾ തിരിച്ചറിയാനും ഓൺലൈൻ തട്ടിപ്പുകൾ ലളിതമായ ഭാഷയിൽ മനസ്സിലാക്കാനും പരാതിയുടെ കരട് തയ്യാറാക്കാനും CyberTab ഇന്ത്യയിലെ പൗരന്മാരെ സഹായിക്കുന്നു.",
      ctaCheck: "തട്ടിപ്പ് പരിശോധിക്കുക",
      ctaChat: "AI-യുമായി സംസാരിക്കുക",
      ctaLearn: "സൈബർ സുരക്ഷ പഠിക്കുക",
      steps: [
        {
          num: "01",
          title: "തിരിച്ചറിയുക",
          desc: "സംശയാസ്പദമായ SMS, വാട്‌സ്ആപ്പ് സന്ദേശം, ലിങ്ക് എന്നിവ പേസ്റ്റ് ചെയ്യുക അല്ലെങ്കിൽ സ്ക്രീൻഷോട്ട് അപ്‌ലോഡ് ചെയ്യുക.",
        },
        {
          num: "02",
          title: "മനസ്സിലാക്കുക",
          desc: "സങ്കീർണ്ണമായ സാങ്കേതിക പദങ്ങളില്ലാതെ ലളിതമായ ഭാഷയിൽ മുന്നറിയിപ്പ് സൂചനകളും സുരക്ഷാ നിർദ്ദേശങ്ങളും വായിക്കുക.",
        },
        {
          num: "03",
          title: "സംരക്ഷിക്കുക",
          desc: "ഇന്ത്യയിലെ സാധാരണ ഓൺലൈൻ തട്ടിപ്പുകളെക്കുറിച്ച് അറിയുകയും ആവശ്യമുള്ളപ്പോൾ പരാതി PDF കരട് തയ്യാറാക്കുകയും ചെയ്യുക.",
        },
      ],
      imageAlt: "വീട്ടിൽ ടാബ്‌ലെറ്റിൽ വിവരങ്ങൾ ശാന്തമായി നോക്കുന്ന ഇന്ത്യൻ മുതിർന്ന ദമ്പതികൾ",
    },
    detector: {
      ...ENGLISH_PACK.detector,
      heading: "AI തട്ടിപ്പ് ഡിറ്റക്ടർ",
      subheading:
        "സംശയാസ്പദമായ SMS, വാട്‌സ്ആപ്പ് സന്ദേശം, ഇമെയിൽ, ലിങ്ക് എന്നിവ പേസ്റ്റ് ചെയ്യുക അല്ലെങ്കിൽ സ്ക്രീൻഷോട്ട് അപ്‌ലോഡ് ചെയ്യുക. അപരിചിതമായ ലിങ്കുകളിൽ നേരിട്ട് ക്ലിക്ക് ചെയ്യരുത്.",
      textLabel: "സംശയാസ്പദമായ സന്ദേശം, ഇമെയിൽ അല്ലെങ്കിൽ ലിങ്ക്",
      textPlaceholder: "സംശയാസ്പദമായ സന്ദേശം അല്ലെങ്കിൽ ലിങ്ക് ഇവിടെ പേസ്റ്റ് ചെയ്യുക...",
      uploadLabel: "സ്ക്രീൻഷോട്ട് അപ്‌ലോഡ് ചെയ്യുക (ഐച്ഛികം)",
      uploadButton: "സ്ക്രീൻഷോട്ട് തിരഞ്ഞെടുക്കുക",
      removeImage: "ചിത്രം നീക്കം ചെയ്യുക",
      analyzeButton: "തട്ടിപ്പ് ലക്ഷണങ്ങൾ പരിശോധിക്കുക",
      analyzingButton: "പരിശോധിക്കുന്നു...",
      clearButton: "മായ്ക്കുക",
      resultHeading: "പരിശോധനാ ഫലം",
      warningSignsTitle: "കണ്ടെത്തിയ മുന്നറിയിപ്പ് സൂചനകൾ",
      recommendationsTitle: "നിങ്ങൾ അടുത്തതായി ചെയ്യേണ്ടത്",
      disclaimerHeading: "പ്രധാന അറിയിപ്പ്",
      generateComplaintBtn: "Generate Complaint File",
      complaintHint: "ഈ സംഭവത്തെക്കുറിച്ച് പരാതി നൽകണോ? പരിശോധനയ്ക്കായി പരാതി PDF കരട് തയ്യാറാക്കുക.",
      validationEmpty: "ദയവായി ആദ്യം ഒരു സന്ദേശം, ലിങ്ക് പേസ്റ്റ് ചെയ്യുക അല്ലെങ്കിൽ സ്ക്രീൻഷോട്ട് അപ്‌ലോഡ് ചെയ്യുക.",
    },
    agent: {
      ...ENGLISH_PACK.agent,
      badge: "സ്വയം പ്രവർത്തിക്കുന്ന ബഹു-ഘട്ട അന്വേഷണം",
      heading: "AI സൈബർ സുരക്ഷാ ഏജന്റ്",
      subheading:
        "എന്താണ് സംഭവിച്ചതെന്ന് ഞങ്ങളുടെ AI ഏജന്റിനോട് പറയുക. ഇത് ഇന്ത്യൻ തട്ടിപ്പ് രീതികൾ പരിശോധിക്കുകയും, സംശയാസ്പദമായ ലിങ്കുകൾ തുറക്കാതെ സുരക്ഷിതമായി വിലയിരുത്തുകയും നിങ്ങളുടെ സാഹചര്യത്തിനനുസരിച്ച് ഘട്ടം ഘട്ടമായുള്ള സുരക്ഷാ പദ്ധതി തയ്യാറാക്കുകയും ചെയ്യുന്നു.",
      inputLabel: "എന്താണ് സംഭവിച്ചതെന്ന് വിവരിക്കുക",
      inputPlaceholder:
        "ഉദാഹരണം: ബാങ്ക് ഉദ്യോഗസ്ഥനാണെന്ന് പറഞ്ഞ് ഒരാൾ വിളിച്ച് ലിങ്കിൽ ക്ലിക്ക് ചെയ്യാനോ OTP പറയാനോ ആവശ്യപ്പെട്ടു...",
      presetHeading: "ഒരു ഉദാഹരണ സാഹചര്യം പരീക്ഷിക്കുക:",
      presets: [
        {
          label: "വീഡിയോ കോൾ 'ഡിജിറ്റൽ അറസ്റ്റ്' ഭീഷണി",
          text: "Someone called me on WhatsApp video claiming to be from Mumbai Police / CBI. They say my Aadhaar is linked to an illegal parcel and are asking me to transfer Rs 50,000 for verification.",
          flags: { moneyLost: false, sharedOtpOrPin: false, installedRemoteApp: false, clickedUnknownLink: false },
        },
        {
          label: "വ്യാജ ബാങ്ക് KYC ലിങ്കിൽ ക്ലിക്ക് ചെയ്തു",
          text: "I received an SMS saying my SBI YONO account will be blocked today and I clicked bit.ly/sbi-kyc-update and entered my details.",
          flags: { moneyLost: false, sharedOtpOrPin: true, installedRemoteApp: false, clickedUnknownLink: true },
        },
        {
          label: "AnyDesk ഇൻസ്റ്റാൾ / OTP പങ്കിട്ടു",
          text: "A caller claiming to be from courier support asked me to install AnyDesk to receive my delivery and Rs 12,000 was deducted from my account.",
          flags: { moneyLost: true, sharedOtpOrPin: true, installedRemoteApp: true, clickedUnknownLink: false },
        },
      ],
      flagsLegend: "ഇതിനകം സംഭവിച്ചവ തിരഞ്ഞെടുക്കുക (ഐച്ഛികം):",
      flagMoneyLost: "പണം നഷ്ടപ്പെട്ടു",
      flagSharedOtp: "OTP അല്ലെങ്കിൽ UPI PIN പങ്കിട്ടു",
      flagRemoteApp: "AnyDesk / TeamViewer ഇൻസ്റ്റാൾ ചെയ്തു",
      flagClickedLink: "അപരിചിതമായ ലിങ്കിൽ ക്ലിക്ക് ചെയ്തു",
      runButton: "AI സുരക്ഷാ ഏജന്റ് പ്രവർത്തിപ്പിക്കുക",
      runningButton: "ഏജന്റ് പരിശോധിക്കുന്നു...",
      readyTitle: "പരിശോധനയ്ക്ക് തയ്യാർ",
      readySubtitle:
        "ഇടതുവശത്ത് നിങ്ങളുടെ സാഹചര്യം വിവരിക്കുക. CyberTab AI ഏജന്റ് സുരക്ഷാ പരിശോധനകൾ നടത്തി നിങ്ങൾ തിരഞ്ഞെടുത്ത ഭാഷയിൽ വ്യക്തമായ കർമ്മപദ്ധതി നൽകും.",
      runningStatus: "AI സുരക്ഷാ ഏജന്റ് തട്ടിപ്പ് രീതികൾ പരിശോധിച്ച് പദ്ധതി തയ്യാറാക്കുന്നു...",
      stepsHeading: "ഏജന്റ് പരിശോധനാ ഘട്ടങ്ങൾ",
      validationEmpty: "AI സുരക്ഷാ ഏജന്റിന് സഹായിക്കാൻ ദയവായി എന്താണ് സംഭവിച്ചതെന്ന് വിവരിക്കുക.",
      errorFallback: "AI സുരക്ഷാ ഏജന്റിന് അന്വേഷണം പൂർത്തിയാക്കാൻ കഴിഞ്ഞില്ല. ദയവായി വീണ്ടും ശ്രമിക്കുക.",
      urgencyLabels: {
        "Immediate Action": "അടിയന്തര നടപടി ആവശ്യമാണ്",
        Caution: "ജാഗ്രത ആവശ്യമാണ്",
        Guidance: "സുരക്ഷാ മാർഗ്ഗനിർദ്ദേശം",
      },
      toolLabels: {
        inspectUrlSafety: "ലിങ്ക് സുരക്ഷിതമായി പരിശോധിച്ചു",
        checkScamPatternDatabase: "ഇന്ത്യൻ തട്ടിപ്പ് രീതികൾ പരിശോധിച്ചു",
        getOfficialSupportChannels: "ഔദ്യോഗിക ഹെൽപ്പ്‌ലൈനുകൾ സ്ഥിരീകരിച്ചു",
        buildVictimActionChecklist: "പ്രത്യേക സുരക്ഷാ പട്ടിക തയ്യാറാക്കി",
      },
      toolSummaries: {
        inspectUrlSafety: '"{host}" തുറക്കാതെ തന്നെ മെമ്മറിയിൽ സുരക്ഷിതമായി പരിശോധിച്ചു.',
        checkScamPatternDatabaseMatched: "അറിയപ്പെടുന്ന {count} ഇന്ത്യൻ തട്ടിപ്പ് രീതി(കൾ) കണ്ടെത്തി.",
        checkScamPatternDatabaseNone: "അറിയപ്പെടുന്ന ഇന്ത്യൻ തട്ടിപ്പ് രീതികളുമായി സാഹചര്യം പരിശോധിച്ചു.",
        getOfficialSupportChannels: "ദേശീയ ഹെൽപ്പ്‌ലൈൻ 1930, cybercrime.gov.in, ബാങ്ക് നിർദ്ദേശങ്ങൾ എന്നിവ ലഭ്യമാക്കി.",
        buildVictimActionChecklist: "ഈ സംഭവത്തിനായി {count} മുൻഗണനാ സുരക്ഷാ നടപടികൾ തയ്യാറാക്കി.",
      },
    },
    complaint: {
      ...ENGLISH_PACK.complaint,
      heading: "സൈബർ ക്രൈം പരാതി കരട് തയ്യാറാക്കുക",
      subheading: "നിങ്ങൾക്ക് കൃത്യമായി അറിയാവുന്ന വിവരങ്ങൾ മാത്രം നൽകുക. CyberTab വിവരങ്ങൾ സ്വന്തമായി ചേർക്കില്ല.",
      draftNoticeTitle: "കരട് രേഖാ അറിയിപ്പ്",
      draftNoticeBody:
        "ഈ PDF നിങ്ങളുടെ പരിശോധനയ്ക്കുള്ള ഒരു കരട് മാത്രമാണ്. ഔദ്യോഗിക പരാതി cybercrime.gov.in വഴിയോ 1930 എന്ന നമ്പറിൽ വിളിച്ചോ നൽകുക.",
      fullName: "നിങ്ങളുടെ മുഴുവൻ പേര്",
      phoneNumber: "മൊബൈൽ നമ്പർ",
      cityState: "നഗരവും സംസ്ഥാനവും",
      incidentDate: "സംഭവം നടന്ന തീയതി",
      reviewButton: "പരാതി രേഖ പരിശോധിക്കുക",
      backToEditButton: "വിവരങ്ങൾ തിരുത്തുക",
      downloadPdfButton: "പരാതി PDF ഡൗൺലോഡ് ചെയ്യുക",
      closeComplaintButton: "ഫോം അടയ്ക്കുക",
    },
    chatbot: {
      ...ENGLISH_PACK.chatbot,
      heading: "AI സൈബർ സുരക്ഷാ സഹായി",
      subheading: "സംശയാസ്പദമായ കോളുകൾ, UPI പേയ്‌മെന്റുകൾ, OTP അല്ലെങ്കിൽ തട്ടിപ്പിന് ശേഷം എന്ത് ചെയ്യണം എന്ന് ലളിതമായ മലയാളത്തിൽ ചോദിക്കുക.",
      languageSyncLabel: "ചാറ്റ് ഭാഷ",
      welcomeMessage:
        "നമസ്കാരം! ഞാൻ നിങ്ങളുടെ CyberTab സുരക്ഷാ വഴികാട്ടിയാണ്. ഓൺലൈൻ തട്ടിപ്പുകൾ, സുരക്ഷിത ഡിജിറ്റൽ പേയ്‌മെന്റുകൾ, അല്ലെങ്കിൽ തെറ്റായ ലിങ്കിൽ ക്ലിക്ക് ചെയ്താൽ എന്ത് ചെയ്യണം എന്നിവയെക്കുറിച്ച് ചോദിക്കാം.",
      suggestedHeading: "പൊതുവായ ചോദ്യങ്ങൾ",
      suggestedQuestions: [
        "പണം ലഭിക്കാൻ UPI PIN നൽകാൻ ഒരാൾ ആവശ്യപ്പെട്ടു. ഇത് സുരക്ഷിതമാണോ?",
        "അബദ്ധത്തിൽ വ്യാജ ബാങ്ക് KYC ലിങ്കിൽ ക്ലിക്ക് ചെയ്തു. ഇപ്പോൾ ഞാൻ എന്ത് ചെയ്യണം?",
        "വ്യാജ 'ഡിജിറ്റൽ അറസ്റ്റ്' പോലീസ് കോൾ എങ്ങനെ തിരിച്ചറിയാം?",
        "അക്കൗണ്ടിൽ നിന്ന് പണം നഷ്ടപ്പെട്ടാൽ ഉടൻ ഏത് നമ്പറിലാണ് വിളിക്കേണ്ടത്?",
      ],
      inputPlaceholder: "നിങ്ങളുടെ സൈബർ സുരക്ഷാ ചോദ്യം ഇവിടെ ടൈപ്പ് ചെയ്യുക...",
      sendButton: "അയയ്ക്കുക",
      thinkingLabel: "വ്യക്തമായ ഉത്തരം തയ്യാറാക്കുന്നു...",
      errorRetry: "വീണ്ടും ശ്രമിക്കുക",
      clearChat: "പുതിയ ചാറ്റ്",
    },
    awareness: {
      ...ENGLISH_PACK.awareness,
      heading: "ഇന്ത്യയിലെ സാധാരണ ഓൺലൈൻ തട്ടിപ്പുകൾ",
      subheading: "തട്ടിപ്പുകാർ ആളുകളെ എങ്ങനെ കബളിപ്പിക്കുന്നു എന്ന് മനസ്സിലാക്കി നിങ്ങളുടെ സമ്പാദ്യം സുരക്ഷിതമാക്കുക.",
      helpline247: "24x7 ഹെൽപ്പ്‌ലൈൻ",
      emergencyHeading: "അടിയന്തര നടപടി: തട്ടിപ്പ് നടന്നാൽ ഉടൻ ചെയ്യേണ്ടത്",
      emergencySubheading: "ആദ്യ 1 മുതൽ 2 മണിക്കൂറിനുള്ളിൽ നടപടിയെടുത്താൽ പണം തിരിച്ചുപിടിക്കാനുള്ള സാധ്യത കൂടുതലാണ്.",
      emergencySteps: [
        {
          title: "ഉടൻ 1930-ൽ വിളിക്കുക",
          detail: "ഒട്ടും വൈകാതെ ദേശീയ സൈബർ ക്രൈം ഹെൽപ്പ്‌ലൈൻ 1930 (24x7 ടോൾ ഫ്രീ) എന്ന നമ്പറിൽ വിളിക്കുക.",
        },
        {
          title: "cybercrime.gov.in-ൽ റിപ്പോർട്ട് ചെയ്യുക",
          detail: "ഇന്ത്യൻ സർക്കാരിന്റെ ഔദ്യോഗിക പോർട്ടലിൽ ട്രാൻസാക്ഷൻ ID-യും സ്ക്രീൻഷോട്ടുകളും സഹിതം പരാതി നൽകുക.",
        },
        {
          title: "ബാങ്ക് കാർഡും UPI-യും ബ്ലോക്ക് ചെയ്യുക",
          detail: "നിങ്ങളുടെ ബാങ്കിന്റെ ഔദ്യോഗിക കസ്റ്റമർ കെയറിൽ ഉടൻ വിളിച്ച് കാർഡ്, UPI അല്ലെങ്കിൽ അക്കൗണ്ട് മരവിപ്പിക്കുക.",
        },
        {
          title: "എല്ലാ തെളിവുകളും സൂക്ഷിക്കുക",
          detail: "സന്ദേശങ്ങൾ, കോൾ നമ്പറുകൾ, UTR നമ്പറുകൾ, സ്ക്രീൻഷോട്ടുകൾ എന്നിവ ഡിലീറ്റ് ചെയ്യാതെ സൂക്ഷിക്കുക.",
        },
      ],
    },
    footer: {
      ...ENGLISH_PACK.footer,
      tagline: "ഇന്ത്യയിലെ ഡിജിറ്റൽ പൗരന്മാരെ—പ്രത്യേകിച്ച് മുതിർന്ന പൗരന്മാരെയും കുടുംബങ്ങളെയും—ഓൺലൈനിൽ സുരക്ഷിതരാക്കുന്നതിനുള്ള സംരംഭം.",
      links: {
        about: "CyberTab-നെക്കുറിച്ച്",
        privacy: "സ്വകാര്യതാ നയം",
        terms: "നിബന്ധനകളും വ്യവസ്ഥകളും",
        resources: "സൈബർ സുരക്ഷാ വിഭവങ്ങൾ",
        contact: "ബന്ധപ്പെടാനും സഹായത്തിനും",
      },
      modalClose: "അടയ്ക്കുക",
    },
  },

  pa: {
    ...ENGLISH_PACK,
    nav: {
      home: "ਹੋਮ",
      detector: "ਘੁਟਾਲਾ ਜਾਂਚੋ",
      agent: "AI ਏਜੰਟ",
      chatbot: "AI ਸਹਾਇਕ",
      awareness: "ਸੁਰੱਖਿਆ ਗਾਈਡ",
      primaryCta: "ਘੁਟਾਲਾ ਜਾਂਚੋ",
    },
    accessibility: {
      languageLabel: "ਭਾਸ਼ਾ",
      textSizeLabel: "ਅੱਖਰਾਂ ਦਾ ਆਕਾਰ",
      normalSize: "ਆਮ",
      largeSize: "ਵੱਡਾ",
      helplineReminder: "ਰਾਸ਼ਟਰੀ ਸਾਈਬਰ ਕ੍ਰਾਈਮ ਹੈਲਪਲਾਈਨ: 1930 · cybercrime.gov.in",
    },
    hero: {
      badge: "CyberTab · ਭਾਰਤੀ ਡਿਜੀਟਲ ਨਾਗਰਿਕ ਸਹਾਇਤਾ",
      headline: "ਸਾਵਧਾਨ ਰਹੋ। ਸੁਰੱਖਿਅਤ ਰਹੋ। ਸਾਈਬਰ ਸੁਰੱਖਿਅਤ ਰਹੋ।",
      subtitle:
        "CyberTab ਭਾਰਤ ਦੇ ਨਾਗਰਿਕਾਂ ਨੂੰ ਸ਼ੱਕੀ ਸੁਨੇਹਿਆਂ ਦੀ ਪਛਾਣ ਕਰਨ, ਆਨਲਾਈਨ ਧੋਖਾਧੜੀ ਦੇ ਤਰੀਕਿਆਂ ਨੂੰ ਸੌਖੀ ਭਾਸ਼ਾ ਵਿੱਚ ਸਮਝਣ ਅਤੇ ਸ਼ਿਕਾਇਤ ਦਾ ਖਰੜਾ ਤਿਆਰ ਕਰਨ ਵਿੱਚ ਮਦਦ ਕਰਦਾ ਹੈ।",
      ctaCheck: "ਘੁਟਾਲਾ ਜਾਂਚੋ",
      ctaChat: "AI ਨਾਲ ਗੱਲ ਕਰੋ",
      ctaLearn: "ਸਾਈਬਰ ਸੁਰੱਖਿਆ ਸਿੱਖੋ",
      steps: [
        {
          num: "01",
          title: "ਪਛਾਣੋ",
          desc: "ਕੋਈ ਵੀ ਸ਼ੱਕੀ SMS, ਵਟਸਐਪ ਸੁਨੇਹਾ, ਲਿੰਕ ਪੇਸਟ ਕਰੋ ਜਾਂ ਸਕ੍ਰੀਨਸ਼ਾਟ ਅੱਪਲੋਡ ਕਰੋ।",
        },
        {
          num: "02",
          title: "ਸਮਝੋ",
          desc: "ਔਖੇ ਤਕਨੀਕੀ ਸ਼ਬਦਾਂ ਤੋਂ ਬਿਨਾਂ ਸੌਖੀ ਭਾਸ਼ਾ ਵਿੱਚ ਖਤਰੇ ਦੇ ਸੰਕੇਤ ਅਤੇ ਸੁਰੱਖਿਆ ਦੇ ਤਰੀਕੇ ਪੜ੍ਹੋ।",
        },
        {
          num: "03",
          title: "ਬਚਾਅ ਕਰੋ",
          desc: "ਭਾਰਤ ਵਿੱਚ ਆਮ ਆਨਲਾਈਨ ਧੋਖਾਧੜੀਆਂ ਬਾਰੇ ਜਾਣੋ ਅਤੇ ਲੋੜ ਪੈਣ 'ਤੇ ਸ਼ਿਕਾਇਤ PDF ਖਰੜਾ ਤਿਆਰ ਕਰੋ।",
        },
      ],
      imageAlt: "ਘਰ ਵਿੱਚ ਟੈਬਲੇਟ 'ਤੇ ਸ਼ਾਂਤੀ ਨਾਲ ਜਾਣਕਾਰੀ ਦੇਖ ਰਿਹਾ ਇੱਕ ਭਾਰਤੀ ਬਜ਼ੁਰਗ ਜੋੜਾ",
    },
    detector: {
      ...ENGLISH_PACK.detector,
      heading: "AI ਘੁਟਾਲਾ ਡਿਟੈਕਟਰ",
      subheading:
        "ਸ਼ੱਕੀ SMS, ਵਟਸਐਪ ਸੁਨੇਹਾ, ਈਮੇਲ, ਲਿੰਕ ਪੇਸਟ ਕਰੋ ਜਾਂ ਸਕ੍ਰੀਨਸ਼ਾਟ ਅੱਪਲੋਡ ਕਰੋ। ਅਣਜਾਣ ਲਿੰਕਾਂ 'ਤੇ ਸਿੱਧਾ ਕਲਿੱਕ ਨਾ ਕਰੋ।",
      textLabel: "ਸ਼ੱਕੀ ਸੁਨੇਹਾ, ਈਮੇਲ ਜਾਂ ਲਿੰਕ",
      textPlaceholder: "ਇੱਥੇ ਸ਼ੱਕੀ ਸੁਨੇਹਾ ਜਾਂ ਲਿੰਕ ਪੇਸਟ ਕਰੋ...",
      uploadLabel: "ਸਕ੍ਰੀਨਸ਼ਾਟ ਅੱਪਲੋਡ ਕਰੋ (ਵਿਕਲਪਿਕ)",
      uploadButton: "ਸਕ੍ਰੀਨਸ਼ਾਟ ਚੁਣੋ",
      removeImage: "ਫੋਟੋ ਹਟਾਓ",
      analyzeButton: "ਧੋਖਾਧੜੀ ਦੇ ਸੰਕੇਤ ਜਾਂਚੋ",
      analyzingButton: "ਜਾਂਚ ਹੋ ਰਹੀ ਹੈ...",
      clearButton: "ਸਾਫ਼ ਕਰੋ",
      resultHeading: "ਜਾਂਚ ਦਾ ਨਤੀਜਾ",
      warningSignsTitle: "ਮਿਲੇ ਖਤਰੇ ਦੇ ਸੰਕੇਤ",
      recommendationsTitle: "ਤੁਹਾਨੂੰ ਅੱਗੇ ਕੀ ਕਰਨਾ ਚਾਹੀਦਾ ਹੈ",
      disclaimerHeading: "ਜ਼ਰੂਰੀ ਸੂਚਨਾ",
      generateComplaintBtn: "Generate Complaint File",
      complaintHint: "ਕੀ ਤੁਸੀਂ ਇਸ ਘਟਨਾ ਦੀ ਸ਼ਿਕਾਇਤ ਦਰਜ ਕਰਨਾ ਚਾਹੁੰਦੇ ਹੋ? ਸਮੀਖਿਆ ਲਈ ਸ਼ਿਕਾਇਤ PDF ਖਰੜਾ ਤਿਆਰ ਕਰੋ।",
      validationEmpty: "ਕਿਰਪਾ ਕਰਕੇ ਪਹਿਲਾਂ ਕੋਈ ਸੁਨੇਹਾ, ਲਿੰਕ ਪੇਸਟ ਕਰੋ ਜਾਂ ਸਕ੍ਰੀਨਸ਼ਾਟ ਅੱਪਲੋਡ ਕਰੋ।",
    },
    agent: {
      ...ENGLISH_PACK.agent,
      badge: "ਸਵੈਚਾਲਿਤ ਬਹੁ-ਪੜਾਅ ਜਾਂਚ",
      heading: "AI ਸਾਈਬਰ ਸੁਰੱਖਿਆ ਏਜੰਟ",
      subheading:
        "ਸਾਡੇ AI ਏਜੰਟ ਨੂੰ ਦੱਸੋ ਕਿ ਕੀ ਹੋਇਆ। ਇਹ ਭਾਰਤੀ ਘੁਟਾਲੇ ਦੇ ਤਰੀਕਿਆਂ ਦੀ ਜਾਂਚ ਕਰਦਾ ਹੈ, ਸ਼ੱਕੀ ਲਿੰਕਾਂ ਨੂੰ ਖੋਲ੍ਹੇ ਬਿਨਾਂ ਸੁਰੱਖਿਅਤ ਢੰਗ ਨਾਲ ਪਰਖਦਾ ਹੈ ਅਤੇ ਤੁਹਾਡੀ ਸਥਿਤੀ ਮੁਤਾਬਕ ਪੜਾਅਵਾਰ ਸੁਰੱਖਿਆ ਯੋਜਨਾ ਤਿਆਰ ਕਰਦਾ ਹੈ।",
      inputLabel: "ਦੱਸੋ ਕਿ ਕੀ ਹੋਇਆ",
      inputPlaceholder:
        "ਉਦਾਹਰਨ: ਕਿਸੇ ਨੇ ਬੈਂਕ ਅਧਿਕਾਰੀ ਬਣ ਕੇ ਫੋਨ ਕੀਤਾ ਅਤੇ ਲਿੰਕ 'ਤੇ ਕਲਿੱਕ ਕਰਨ ਜਾਂ OTP ਦੱਸਣ ਲਈ ਕਿਹਾ...",
      presetHeading: "ਉਦਾਹਰਨ ਸਥਿਤੀ ਅਜ਼ਮਾਓ:",
      presets: [
        {
          label: "ਵੀਡੀਓ ਕਾਲ 'ਡਿਜੀਟਲ ਅਰੈਸਟ' ਧਮਕੀ",
          text: "Someone called me on WhatsApp video claiming to be from Mumbai Police / CBI. They say my Aadhaar is linked to an illegal parcel and are asking me to transfer Rs 50,000 for verification.",
          flags: { moneyLost: false, sharedOtpOrPin: false, installedRemoteApp: false, clickedUnknownLink: false },
        },
        {
          label: "ਨਕਲੀ ਬੈਂਕ KYC ਲਿੰਕ 'ਤੇ ਕਲਿੱਕ",
          text: "I received an SMS saying my SBI YONO account will be blocked today and I clicked bit.ly/sbi-kyc-update and entered my details.",
          flags: { moneyLost: false, sharedOtpOrPin: true, installedRemoteApp: false, clickedUnknownLink: true },
        },
        {
          label: "AnyDesk ਇੰਸਟਾਲ / OTP ਸਾਂਝਾ ਕੀਤਾ",
          text: "A caller claiming to be from courier support asked me to install AnyDesk to receive my delivery and Rs 12,000 was deducted from my account.",
          flags: { moneyLost: true, sharedOtpOrPin: true, installedRemoteApp: true, clickedUnknownLink: false },
        },
      ],
      flagsLegend: "ਜੋ ਪਹਿਲਾਂ ਹੀ ਹੋ ਚੁੱਕਾ ਹੈ ਉਸਨੂੰ ਚੁਣੋ (ਵਿਕਲਪਿਕ):",
      flagMoneyLost: "ਪੈਸੇ ਕੱਟੇ ਗਏ ਹਨ",
      flagSharedOtp: "OTP ਜਾਂ UPI PIN ਸਾਂਝਾ ਕੀਤਾ",
      flagRemoteApp: "AnyDesk / TeamViewer ਇੰਸਟਾਲ ਕੀਤਾ",
      flagClickedLink: "ਅਣਜਾਣ ਲਿੰਕ 'ਤੇ ਕਲਿੱਕ ਕੀਤਾ",
      runButton: "AI ਸੁਰੱਖਿਆ ਏਜੰਟ ਚਲਾਓ",
      runningButton: "ਏਜੰਟ ਜਾਂਚ ਕਰ ਰਿਹਾ ਹੈ...",
      readyTitle: "ਜਾਂਚ ਲਈ ਤਿਆਰ",
      readySubtitle:
        "ਖੱਬੇ ਪਾਸੇ ਆਪਣੀ ਸਥਿਤੀ ਲਿਖੋ। CyberTab AI ਏਜੰਟ ਸੁਰੱਖਿਆ ਜਾਂਚ ਕਰਕੇ ਤੁਹਾਡੀ ਚੁਣੀ ਹੋਈ ਭਾਸ਼ਾ ਵਿੱਚ ਸਪੱਸ਼ਟ ਕਾਰਵਾਈ ਯੋਜਨਾ ਤਿਆਰ ਕਰੇਗਾ।",
      runningStatus: "AI ਸੁਰੱਖਿਆ ਏਜੰਟ ਤਰੀਕਿਆਂ ਦੀ ਜਾਂਚ ਕਰ ਰਿਹਾ ਹੈ ਅਤੇ ਤੁਹਾਡੀ ਯੋਜਨਾ ਬਣਾ ਰਿਹਾ ਹੈ...",
      stepsHeading: "ਏਜੰਟ ਜਾਂਚ ਦੇ ਪੜਾਅ",
      validationEmpty: "AI ਸੁਰੱਖਿਆ ਏਜੰਟ ਮਦਦ ਕਰ ਸਕੇ ਇਸ ਲਈ ਕਿਰਪਾ ਕਰਕੇ ਦੱਸੋ ਕਿ ਕੀ ਹੋਇਆ।",
      errorFallback: "AI ਸੁਰੱਖਿਆ ਏਜੰਟ ਹੁਣੇ ਜਾਂਚ ਪੂਰੀ ਨਹੀਂ ਕਰ ਸਕਿਆ। ਕਿਰਪਾ ਕਰਕੇ ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ।",
      urgencyLabels: {
        "Immediate Action": "ਤੁਰੰਤ ਕਾਰਵਾਈ ਜ਼ਰੂਰੀ",
        Caution: "ਸਾਵਧਾਨੀ ਜ਼ਰੂਰੀ",
        Guidance: "ਸੁਰੱਖਿਆ ਮਾਰਗਦਰਸ਼ਨ",
      },
      toolLabels: {
        inspectUrlSafety: "ਲਿੰਕ ਦੀ ਸੁਰੱਖਿਅਤ ਜਾਂਚ ਕੀਤੀ ਗਈ",
        checkScamPatternDatabase: "ਭਾਰਤੀ ਘੁਟਾਲੇ ਦੇ ਤਰੀਕੇ ਜਾਂਚੇ ਗਏ",
        getOfficialSupportChannels: "ਅਧਿਕਾਰਤ ਹੈਲਪਲਾਈਨ ਤਸਦੀਕ ਕੀਤੀ ਗਈ",
        buildVictimActionChecklist: "ਸੁਰੱਖਿਆ ਚੈਕਲਿਸਟ ਤਿਆਰ ਕੀਤੀ ਗਈ",
      },
      toolSummaries: {
        inspectUrlSafety: '"{host}" ਨੂੰ ਖੋਲ੍ਹੇ ਬਿਨਾਂ ਮੈਮੋਰੀ ਵਿੱਚ ਸੁਰੱਖਿਅਤ ਢੰਗ ਨਾਲ ਜਾਂਚਿਆ ਗਿਆ।',
        checkScamPatternDatabaseMatched: "{count} ਜਾਣੇ-ਪਛਾਣੇ ਭਾਰਤੀ ਘੁਟਾਲੇ ਦੇ ਤਰੀਕੇ ਮਿਲੇ।",
        checkScamPatternDatabaseNone: "ਜਾਣੇ-ਪਛਾਣੇ ਭਾਰਤੀ ਘੁਟਾਲੇ ਦੇ ਤਰੀਕਿਆਂ ਨਾਲ ਸਥਿਤੀ ਦੀ ਜਾਂਚ ਕੀਤੀ ਗਈ।",
        getOfficialSupportChannels: "ਰਾਸ਼ਟਰੀ ਹੈਲਪਲਾਈਨ 1930, cybercrime.gov.in ਅਤੇ ਬੈਂਕ ਨਿਰਦੇਸ਼ ਪ੍ਰਾਪਤ ਕੀਤੇ ਗਏ।",
        buildVictimActionChecklist: "ਇਸ ਘਟਨਾ ਲਈ {count} ਤਰਜੀਹੀ ਸੁਰੱਖਿਆ ਕਦਮ ਤਿਆਰ ਕੀਤੇ ਗਏ।",
      },
    },
    complaint: {
      ...ENGLISH_PACK.complaint,
      heading: "ਸਾਈਬਰ ਕ੍ਰਾਈਮ ਸ਼ਿਕਾਇਤ ਖਰੜਾ ਤਿਆਰ ਕਰੋ",
      subheading: "ਸਿਰਫ਼ ਉਹੀ ਜਾਣਕਾਰੀ ਭਰੋ ਜੋ ਤੁਹਾਨੂੰ ਸਹੀ ਪਤਾ ਹੈ। CyberTab ਆਪਣੇ ਵੱਲੋਂ ਕੋਈ ਜਾਣਕਾਰੀ ਨਹੀਂ ਜੋੜਦਾ।",
      draftNoticeTitle: "ਖਰੜਾ ਦਸਤਾਵੇਜ਼ ਸੂਚਨਾ",
      draftNoticeBody:
        "ਇਹ PDF ਸਿਰਫ਼ ਤੁਹਾਡੀ ਸਮੀਖਿਆ ਲਈ ਇੱਕ ਖਰੜਾ ਹੈ। ਕਿਰਪਾ ਕਰਕੇ ਅਧਿਕਾਰਤ ਸ਼ਿਕਾਇਤ cybercrime.gov.in 'ਤੇ ਜਾਂ 1930 'ਤੇ ਕਾਲ ਕਰਕੇ ਦਰਜ ਕਰੋ।",
      fullName: "ਤੁਹਾਡਾ ਪੂਰਾ ਨਾਮ",
      phoneNumber: "ਮੋਬਾਈਲ ਨੰਬਰ",
      cityState: "ਸ਼ਹਿਰ ਅਤੇ ਰਾਜ",
      incidentDate: "ਘਟਨਾ ਦੀ ਮਿਤੀ",
      reviewButton: "ਸ਼ਿਕਾਇਤ ਦਸਤਾਵੇਜ਼ ਦੇਖੋ",
      backToEditButton: "ਵੇਰਵੇ ਬਦਲੋ",
      downloadPdfButton: "ਸ਼ਿਕਾਇਤ PDF ਡਾਊਨਲੋਡ ਕਰੋ",
      closeComplaintButton: "ਫਾਰਮ ਬੰਦ ਕਰੋ",
    },
    chatbot: {
      ...ENGLISH_PACK.chatbot,
      heading: "AI ਸਾਈਬਰ ਸੁਰੱਖਿਆ ਸਹਾਇਕ",
      subheading: "ਸ਼ੱਕੀ ਕਾਲਾਂ, UPI ਭੁਗਤਾਨ, OTP ਜਾਂ ਧੋਖਾਧੜੀ ਤੋਂ ਬਾਅਦ ਕੀ ਕਰੀਏ—ਇਸ ਬਾਰੇ ਸੌਖੀ ਪੰਜਾਬੀ ਵਿੱਚ ਕੋਈ ਵੀ ਸਵਾਲ ਪੁੱਛੋ।",
      languageSyncLabel: "ਚੈਟ ਦੀ ਭਾਸ਼ਾ",
      welcomeMessage:
        "ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ! ਮੈਂ ਤੁਹਾਡਾ CyberTab ਸੁਰੱਖਿਆ ਮਾਰਗਦਰਸ਼ਕ ਹਾਂ। ਤੁਸੀਂ ਮੈਨੂੰ ਆਨਲਾਈਨ ਧੋਖਾਧੜੀ, ਸੁਰੱਖਿਅਤ ਡਿਜੀਟਲ ਭੁਗਤਾਨ ਜਾਂ ਗਲਤ ਲਿੰਕ 'ਤੇ ਕਲਿੱਕ ਹੋਣ 'ਤੇ ਕੀ ਕਰਨਾ ਚਾਹੀਦਾ ਹੈ, ਇਸ ਬਾਰੇ ਕੁਝ ਵੀ ਪੁੱਛ ਸਕਦੇ ਹੋ।",
      suggestedHeading: "ਆਮ ਸਵਾਲ",
      suggestedQuestions: [
        "ਕਿਸੇ ਨੇ ਪੈਸੇ ਭੇਜਣ ਲਈ ਮੈਨੂੰ UPI PIN ਪਾਉਣ ਲਈ ਕਿਹਾ ਹੈ। ਕੀ ਇਹ ਸੁਰੱਖਿਅਤ ਹੈ?",
        "ਗਲਤੀ ਨਾਲ ਨਕਲੀ ਬੈਂਕ KYC ਲਿੰਕ 'ਤੇ ਕਲਿੱਕ ਹੋ ਗਿਆ। ਮੈਨੂੰ ਹੁਣ ਕੀ ਕਰਨਾ ਚਾਹੀਦਾ ਹੈ?",
        "ਨਕਲੀ 'ਡਿਜੀਟਲ ਅਰੈਸਟ' ਪੁਲਿਸ ਕਾਲ ਦੀ ਪਛਾਣ ਕਿਵੇਂ ਕਰੀਏ?",
        "ਖਾਤੇ ਵਿੱਚੋਂ ਪੈਸੇ ਕੱਟੇ ਜਾਣ 'ਤੇ ਤੁਰੰਤ ਕਿਸ ਨੰਬਰ 'ਤੇ ਕਾਲ ਕਰਨੀ ਚਾਹੀਦੀ ਹੈ?",
      ],
      inputPlaceholder: "ਆਪਣਾ ਸਾਈਬਰ ਸੁਰੱਖਿਆ ਸਵਾਲ ਇੱਥੇ ਲਿਖੋ...",
      sendButton: "ਭੇਜੋ",
      thinkingLabel: "ਸੌਖਾ ਜਵਾਬ ਤਿਆਰ ਹੋ ਰਿਹਾ ਹੈ...",
      errorRetry: "ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ",
      clearChat: "ਨਵੀਂ ਚੈਟ",
    },
    awareness: {
      ...ENGLISH_PACK.awareness,
      heading: "ਭਾਰਤ ਵਿੱਚ ਹੋਣ ਵਾਲੇ ਆਮ ਆਨਲਾਈਨ ਘੁਟਾਲੇ",
      subheading: "ਜਾਣੋ ਕਿ ਠੱਗ ਲੋਕਾਂ ਨੂੰ ਕਿਵੇਂ ਫਸਾਉਂਦੇ ਹਨ ਅਤੇ ਆਪਣੀ ਕਮਾਈ ਨੂੰ ਸੁਰੱਖਿਅਤ ਰੱਖਣ ਦੇ ਸੌਖੇ ਤਰੀਕੇ।",
      helpline247: "24x7 ਹੈਲਪਲਾਈਨ",
      emergencyHeading: "ਐਮਰਜੈਂਸੀ ਕਦਮ: ਧੋਖਾਧੜੀ ਹੋਣ 'ਤੇ ਤੁਰੰਤ ਕੀ ਕਰੀਏ",
      emergencySubheading: "ਪਹਿਲੇ 1 ਤੋਂ 2 ਘੰਟਿਆਂ ਦੇ ਅੰਦਰ ਕਾਰਵਾਈ ਕਰਨ ਨਾਲ ਪੈਸੇ ਬਚਣ ਦੀ ਸੰਭਾਵਨਾ ਸਭ ਤੋਂ ਵੱਧ ਹੁੰਦੀ ਹੈ।",
      emergencySteps: [
        {
          title: "ਤੁਰੰਤ 1930 'ਤੇ ਕਾਲ ਕਰੋ",
          detail: "ਬਿਨਾਂ ਦੇਰੀ ਕੀਤੇ ਰਾਸ਼ਟਰੀ ਸਾਈਬਰ ਕ੍ਰਾਈਮ ਹੈਲਪਲਾਈਨ 1930 (24x7 ਟੋਲ-ਫ੍ਰੀ) 'ਤੇ ਕਾਲ ਕਰੋ।",
        },
        {
          title: "cybercrime.gov.in 'ਤੇ ਰਿਪੋਰਟ ਕਰੋ",
          detail: "ਭਾਰਤ ਸਰਕਾਰ ਦੇ ਅਧਿਕਾਰਤ ਪੋਰਟਲ 'ਤੇ ਟ੍ਰਾਂਜ਼ੈਕਸ਼ਨ ID ਅਤੇ ਸਕ੍ਰੀਨਸ਼ਾਟ ਨਾਲ ਸ਼ਿਕਾਇਤ ਦਰਜ ਕਰੋ।",
        },
        {
          title: "ਬੈਂਕ ਕਾਰਡ ਅਤੇ UPI ਬਲਾਕ ਕਰਵਾਓ",
          detail: "ਆਪਣੇ ਬੈਂਕ ਦੇ ਅਧਿਕਾਰਤ ਕਸਟਮਰ ਕੇਅਰ 'ਤੇ ਤੁਰੰਤ ਕਾਲ ਕਰਕੇ ਕਾਰਡ, UPI ਜਾਂ ਖਾਤਾ ਫ੍ਰੀਜ਼ ਕਰਵਾਓ।",
        },
        {
          title: "ਸਾਰੇ ਸਬੂਤ ਸੰਭਾਲ ਕੇ ਰੱਖੋ",
          detail: "ਸੁਨੇਹੇ, ਕਾਲ ਨੰਬਰ, UTR ਨੰਬਰ ਅਤੇ ਸਕ੍ਰੀਨਸ਼ਾਟ ਸੁਰੱਖਿਅਤ ਰੱਖੋ; ਕੁਝ ਵੀ ਡਿਲੀਟ ਨਾ ਕਰੋ।",
        },
      ],
    },
    footer: {
      ...ENGLISH_PACK.footer,
      tagline: "ਭਾਰਤ ਦੇ ਡਿਜੀਟਲ ਨਾਗਰਿਕਾਂ—ਖਾਸ ਕਰਕੇ ਬਜ਼ੁਰਗ ਨਾਗਰਿਕਾਂ ਅਤੇ ਪਰਿਵਾਰਾਂ—ਨੂੰ ਆਨਲਾਈਨ ਸੁਰੱਖਿਅਤ ਰੱਖਣ ਦੀ ਪਹਿਲ।",
      links: {
        about: "CyberTab ਬਾਰੇ",
        privacy: "ਗੋਪਨੀਯਤਾ ਨੀਤੀ",
        terms: "ਨਿਯਮ ਅਤੇ ਸ਼ਰਤਾਂ",
        resources: "ਸਾਈਬਰ ਸੁਰੱਖਿਆ ਸਰੋਤ",
        contact: "ਸੰਪਰਕ ਅਤੇ ਸਹਾਇਤਾ",
      },
      modalClose: "ਬੰਦ ਕਰੋ",
    },
  },
};
