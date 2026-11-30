import type { TranslationPack } from "../types";

export const ENGLISH_PACK: TranslationPack = {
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
    eyebrow: "CyberTab · India Digital Citizen Support",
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
    imageAlt:
      "An Indian couple in their late 50s calmly reviewing information together on a tablet at home",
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
    validationFileSize:
      "The selected screenshot is larger than 5 MB. Please choose a smaller image.",
    fallbackError: "Unable to analyze the message right now. Please try again in a moment.",
  },
  agent: {
    eyebrow: "Autonomous Multi-Step Investigation",
    heading: "AI Cyber Safety Agent",
    subheading:
      "Tell our AI Agent what happened. It automatically checks Indian scam patterns, safely inspects suspicious links without opening them, and builds a step-by-step protection plan tailored to your situation.",
    situationLabel: "Describe what happened",
    situationPlaceholder:
      "Example: Someone called claiming to be from my bank and asked me to click a link or share an OTP...",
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
    readyHeading: "Ready to Investigate",
    readyBody:
      "Describe your situation on the left. The CyberTab AI Agent will run safety checks and build a clear step-by-step action plan in your selected language.",
    investigatingLabel: "AI Safety Agent is checking patterns and preparing your plan...",
    stepsHeading: "Agent Investigation Steps",
    urgencyLabels: {
      "Immediate Action": "Immediate Action",
      Caution: "Caution",
      Guidance: "Guidance",
    },
    validationEmpty: "Please describe what happened so the AI Safety Agent can help.",
    fallbackError:
      "The AI Safety Agent could not complete the investigation right now. Please try again.",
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
    evidenceNotesHint:
      "For example: bank SMS alert reference, call recording saved, screenshot saved.",
    reviewButton: "Review Complaint Document",
    backToEditButton: "Edit Details",
    downloadPdfButton: "Download Complaint PDF",
    closeComplaintButton: "Hide Form",
    pdfSuccessMessage:
      "Your complaint draft PDF has been downloaded. Please review it carefully before submitting through official channels.",
    pdfErrorMessage: "Could not generate the PDF file in this browser. Please try again.",
    validationRequired:
      "Please enter your full name, mobile number, city/state, incident date, and description.",
    previewTitle: "CYBERCRIME COMPLAINT DRAFT",
    previewSubtitle:
      "Prepared for Personal Review & Official Submission (Helpline 1930 / cybercrime.gov.in)",
    sectionComplainant: "Complainant Details",
    sectionIncident: "Incident Summary",
    sectionFinancial: "Financial Transaction Details",
    sectionDescription: "Detailed Incident Description",
    sectionEvidence: "Evidence & Scam Analysis Reference",
    sectionChannels: "Official Submission Channels",
    notProvided: "Not provided by user",
    officialChannelNote:
      "This is a personal draft prepared using CyberTab. Please review all details carefully and submit officially at https://cybercrime.gov.in or by calling the National Cybercrime Helpline 1930 (available 24x7 across India), or by visiting your nearest Cyber Police Station.",
    fieldAnalyzedAt: "Analyzed On",
    fieldRiskAssessment: "AI Risk Indicator",
    fieldCategory: "Detected Pattern",
    fieldSubmittedText: "Submitted Message / Link (Plain Text)",
    fieldScreenshot: "Uploaded Screenshot File",
    screenshotAttachedLabel: "Screenshot attached during check",
    pageLabel: "Page",
    ofLabel: "of",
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
    fallbackError: "Unable to reach the Cyber Safety Assistant. Please try again.",
  },
  awareness: {
    heading: "Common Online Scams in India",
    subheading:
      "Learn how fraudsters trick citizens, see real-life warning examples, and follow simple habits to protect your savings.",
    trickLabel: "What the scammer says",
    truthLabel: "The truth you should know",
    tipsLabel: "Simple ways to stay safe",
    cards: [
      {
        id: "upi",
        title: "UPI & QR Code Fraud",
        summary:
          "Scammers trick people into entering their UPI PIN by promising cashback, refunds, or buyer payments.",
        exampleTrick:
          "I am sending you Rs 5,000 for your sofa. Just scan this QR code and enter your UPI PIN to receive it.",
        realityCheck:
          "You NEVER need to enter a UPI PIN or scan a QR code to receive money. Entering your PIN always sends money OUT of your account.",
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
        summary:
          "Urgent SMS or WhatsApp alerts threaten that your bank account, SIM card, or electricity will stop tonight.",
        exampleTrick:
          "Your SBI KYC has expired. Click bit.ly/sbi-update within 2 hours or your account will be blocked.",
        realityCheck:
          "Banks never ask you to update KYC through shortened links in SMS or WhatsApp. Lookalike websites steal your login and card details.",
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
        summary:
          "Callers posing as courier staff, customer care, or bank officers ask for your OTP or ask you to install screen-sharing apps.",
        exampleTrick:
          "Sir, your courier is stuck. Please install AnyDesk / TeamViewer or read out the 6-digit OTP to verify.",
        realityCheck:
          "Sharing an OTP lets criminals approve payments from your account. Screen-sharing apps let strangers watch everything on your phone screen.",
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
        summary:
          "Messages promise easy daily income for liking videos, rating hotels, or packing items from home.",
        exampleTrick:
          "Earn Rs 3,000 daily part-time! Complete small Telegram tasks and deposit Rs 2,000 to unlock bigger payouts.",
        realityCheck:
          "Genuine employers never ask you to pay registration fees or security deposits before giving you work.",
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
        summary:
          "Fraudsters pretend to be CBI, police, customs, or TRAI officers on video calls claiming your Aadhaar or parcel is linked to a crime.",
        exampleTrick:
          "This is Mumbai Cyber Crime Police. You are under 'Digital Arrest'. Stay on Skype video call and transfer money to verify your account.",
        realityCheck:
          "Indian Police, CBI, and courts NEVER conduct 'Digital Arrests' on WhatsApp or Skype, and NEVER ask citizens to transfer money for verification.",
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
        summary:
          "Fake ads on social media offer branded phones, sarees, or electronics at 80% off, or demand small delivery fees via links.",
        exampleTrick:
          "Festive Mega Sale! Branded Smart TV for Rs 4,999 only—pay online now, no Cash on Delivery.",
        realityCheck:
          "Scam websites copy photos of real stores and disappear once you pay. Fake courier SMS messages also steal card details for a Rs 5 re-delivery fee.",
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
    helplineBadge: "24x7 Helpline",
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
    tagline:
      "Empowering India's digital citizens—especially senior citizens and families—to stay safe online.",
    links: {
      about: "About CyberTab",
      privacy: "Privacy Policy",
      terms: "Terms and Conditions",
      resources: "Cyber Safety Resources",
      contact: "Contact and Support",
    },
    copyright: "CyberTab · Citizen Cyber Safety Initiative",
    helplineNote: "Helpline 1930 · cybercrime.gov.in",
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
