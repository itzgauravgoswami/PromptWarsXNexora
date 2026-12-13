import type { LanguageCode } from "@/types";

export interface TranslationDictionary {
  nav: {
    dashboard: string;
    report: string;
    incidents: string;
    map: string;
    resources: string;
    reports: string;
    settings: string;
    landing: string;
    launchPlatform: string;
  };
  common: {
    demoEnvironment: string;
    searchPlaceholder: string;
    language: string;
    english: string;
    hindi: string;
    view: string;
    save: string;
    cancel: string;
    reset: string;
    downloadTxt: string;
    downloadCsv: string;
    print: string;
    copy: string;
    verified: string;
    unverified: string;
    tryDemoScenario: string;
    all: string;
    noResults: string;
  };
  dashboard: {
    title: string;
    subtitle: string;
    welcome: string;
    totalIncidents: string;
    criticalIncidents: string;
    activePlans: string;
    availableResources: string;
    trendTitle: string;
    distributionTitle: string;
    recentIncidents: string;
    liveOverview: string;
    reportNew: string;
  };
  report: {
    title: string;
    subtitle: string;
    textTab: string;
    imageTab: string;
    voiceTab: string;
    screenshotTab: string;
    placeholder: string;
    locationLabel: string;
    locationPlaceholder: string;
    useGps: string;
    analyzeButton: string;
    analyzingText: string;
    clearButton: string;
    examplesLabel: string;
  };
  analysis: {
    situationSummary: string;
    aiClassification: string;
    identifiedRisks: string;
    actionPlan: string;
    resourceMatching: string;
    structuredReport: string;
    humanVerification: string;
    disclaimer: string;
    markVerified: string;
    saveReport: string;
    confidenceLabel: string;
  };
  incidents: {
    title: string;
    subtitle: string;
    statusLabel: string;
    urgencyLabel: string;
    categoryLabel: string;
  };
  resources: {
    title: string;
    subtitle: string;
    fictionalNotice: string;
    matchScore: string;
  };
  map: {
    title: string;
    subtitle: string;
    simulatedNotice: string;
  };
  reports: {
    title: string;
    subtitle: string;
    totalReports: string;
  };
  settings: {
    title: string;
    subtitle: string;
    profileSection: string;
    languageSection: string;
    accessibilitySection: string;
    notificationsSection: string;
    dataSection: string;
    resetDemoData: string;
  };
}

export const TRANSLATIONS: Record<LanguageCode, TranslationDictionary> = {
  en: {
    nav: {
      dashboard: "Dashboard",
      report: "Report Situation",
      incidents: "Incidents",
      map: "Crisis Map",
      resources: "Resources",
      reports: "Reports Center",
      settings: "Settings",
      landing: "Landing Page",
      launchPlatform: "Launch Platform",
    },
    common: {
      demoEnvironment: "DEMO ENVIRONMENT",
      searchPlaceholder: "Search incidents, locations, or IDs...",
      language: "Language",
      english: "English",
      hindi: "हिंदी (Hindi)",
      view: "View",
      save: "Save",
      cancel: "Cancel",
      reset: "Reset",
      downloadTxt: "Download TXT",
      downloadCsv: "Download CSV",
      print: "Print Report",
      copy: "Copy Report",
      verified: "Verified",
      unverified: "Preliminary",
      tryDemoScenario: "Try Demo Scenario",
      all: "All",
      noResults: "No matching records found.",
    },
    dashboard: {
      title: "Crisis Intelligence Overview",
      subtitle:
        "Monitor incoming situations, understand emerging risks, and coordinate meaningful responses.",
      welcome: "Welcome back, Coordinator",
      totalIncidents: "Total Incidents",
      criticalIncidents: "Critical Incidents",
      activePlans: "Active Response Plans",
      availableResources: "Available Resources",
      trendTitle: "Incident Trend Overview",
      distributionTitle: "Category Distribution",
      recentIncidents: "Recent Incidents",
      liveOverview: "Live Response Overview",
      reportNew: "Report Situation",
    },
    report: {
      title: "Report a Situation",
      subtitle:
        "Share what is happening. LIFEBridge AI will help organize the information into a structured situation report.",
      textTab: "Text",
      imageTab: "Image",
      voiceTab: "Voice",
      screenshotTab: "Screenshot",
      placeholder:
        "Describe what is happening. Include the location, people affected, visible risks, and any urgent information...",
      locationLabel: "Location Details",
      locationPlaceholder: "e.g., Kurla West, Mumbai, Maharashtra",
      useGps: "Use Current Location",
      analyzeButton: "Analyze Situation",
      analyzingText: "Structuring crisis intelligence...",
      clearButton: "Clear",
      examplesLabel: "Sample Scenarios",
    },
    analysis: {
      situationSummary: "Situation Summary",
      aiClassification: "AI Classification",
      identifiedRisks: "Identified Risks",
      actionPlan: "Prioritized Action Plan",
      resourceMatching: "Matching Demo Resources",
      structuredReport: "Structured Incident Report",
      humanVerification: "Human Verification & Review",
      disclaimer:
        "AI-generated insights are preliminary. Verify critical information with authorized emergency services before taking action.",
      markVerified: "Mark Information Verified",
      saveReport: "Save Report",
      confidenceLabel: "Illustrative demo score",
    },
    incidents: {
      title: "Incident Management",
      subtitle:
        "Track, filter, verify, and update reported situations across regions.",
      statusLabel: "Status",
      urgencyLabel: "Urgency",
      categoryLabel: "Category",
    },
    resources: {
      title: "Resource Directory",
      subtitle:
        "Discover fictional demo relief centers, medical units, shelters, and community support hubs.",
      fictionalNotice:
        "All listed organizations and phone numbers are fictional demo entries for hackathon illustration only.",
      matchScore: "Suitability Match",
    },
    map: {
      title: "Crisis Monitoring Map",
      subtitle:
        "Interactive geographic view of simulated crisis incidents across India.",
      simulatedNotice:
        "All map markers represent simulated demo incidents, not confirmed live emergencies.",
    },
    reports: {
      title: "Reports Center",
      subtitle:
        "Review structured situation reports, analytics summaries, and exportable records.",
      totalReports: "Saved Reports",
    },
    settings: {
      title: "Application Settings",
      subtitle:
        "Configure language preferences, accessibility options, notifications, and demo storage.",
      profileSection: "Demo Profile",
      languageSection: "Language Preferences",
      accessibilitySection: "Accessibility & Display",
      notificationsSection: "Notification Preferences",
      dataSection: "Demo Data Management",
      resetDemoData: "Reset Demo Data",
    },
  },
  hi: {
    nav: {
      dashboard: "डैशबोर्ड",
      report: "स्थिति रिपोर्ट करें",
      incidents: "घटनाएं",
      map: "संकट मानचित्र",
      resources: "संसाधन निर्देशिका",
      reports: "रिपोर्ट केंद्र",
      settings: "सेटिंग्स",
      landing: "मुख्य पृष्ठ",
      launchPlatform: "प्लेटफ़ॉर्म खोलें",
    },
    common: {
      demoEnvironment: "डेमो वातावरण",
      searchPlaceholder: "घटनाएं, स्थान या आईडी खोजें...",
      language: "भाषा",
      english: "English",
      hindi: "हिंदी",
      view: "देखें",
      save: "सहेजें",
      cancel: "रद्द करें",
      reset: "रीसेट करें",
      downloadTxt: "TXT डाउनलोड",
      downloadCsv: "CSV डाउनलोड",
      print: "रिपोर्ट प्रिंट करें",
      copy: "रिपोर्ट कॉपी करें",
      verified: "सत्यापित",
      unverified: "प्रारंभिक",
      tryDemoScenario: "डेमो परिदृश्य आज़माएं",
      all: "सभी",
      noResults: "कोई मेल खाने वाला रिकॉर्ड नहीं मिला।",
    },
    dashboard: {
      title: "संकट बुद्धिमत्ता अवलोकन",
      subtitle:
        "आने वाली स्थितियों की निगरानी करें, उभरते जोखिमों को समझें और सार्थक प्रतिक्रिया का समन्वय करें।",
      welcome: "वापसी पर स्वागत है, समन्वयक",
      totalIncidents: "कुल घटनाएं",
      criticalIncidents: "गंभीर घटनाएं",
      activePlans: "सक्रिय कार्य योजनाएं",
      availableResources: "उपलब्ध संसाधन",
      trendTitle: "घटना प्रवृत्ति अवलोकन",
      distributionTitle: "श्रेणी वितरण",
      recentIncidents: "हाल की घटनाएं",
      liveOverview: "त्वरित प्रतिक्रिया अवलोकन",
      reportNew: "नई रिपोर्ट दर्ज करें",
    },
    report: {
      title: "स्थिति की रिपोर्ट करें",
      subtitle:
        "जो हो रहा है उसे साझा करें। LIFEBridge AI जानकारी को एक संरचित स्थिति रिपोर्ट में व्यवस्थित करने में मदद करेगा।",
      textTab: "टेक्स्ट",
      imageTab: "फ़ोटो",
      voiceTab: "आवाज़",
      screenshotTab: "स्क्रीनशॉट",
      placeholder:
        "बताएं कि क्या हो रहा है। स्थान, प्रभावित लोग, संभावित जोखिम और आवश्यक जानकारी शामिल करें...",
      locationLabel: "स्थान विवरण",
      locationPlaceholder: "उदा., कुर्ला पश्चिम, मुंबई, महाराष्ट्र",
      useGps: "वर्तमान स्थान उपयोग करें",
      analyzeButton: "स्थिति का विश्लेषण करें",
      analyzingText: "संकट जानकारी संरचित की जा रही है...",
      clearButton: "साफ़ करें",
      examplesLabel: "नमूना परिदृश्य",
    },
    analysis: {
      situationSummary: "स्थिति सारांश",
      aiClassification: "AI वर्गीकरण",
      identifiedRisks: "पहचाने गए जोखिम",
      actionPlan: "प्राथमिकता कार्य योजना",
      resourceMatching: "उपयुक्त डेमो संसाधन",
      structuredReport: "संरचित घटना रिपोर्ट",
      humanVerification: "मानव सत्यापन और समीक्षा",
      disclaimer:
        "AI-जनित जानकारी प्रारंभिक है। कार्रवाई करने से पहले अधिकृत आपातकालीन सेवाओं से महत्वपूर्ण जानकारी सत्यापित करें।",
      markVerified: "जानकारी सत्यापित चिह्नित करें",
      saveReport: "रिपोर्ट सहेजें",
      confidenceLabel: "उदाहरणात्मक डेमो स्कोर",
    },
    incidents: {
      title: "घटना प्रबंधन",
      subtitle:
        "सभी क्षेत्रों की रिपोर्ट की गई स्थितियों को ट्रैक, फ़िल्टर, सत्यापित और अपडेट करें।",
      statusLabel: "स्थिति",
      urgencyLabel: "तात्कालिकता",
      categoryLabel: "श्रेणी",
    },
    resources: {
      title: "संसाधन निर्देशिका",
      subtitle:
        "काल्पनिक डेमो राहत केंद्र, चिकित्सा इकाइयां, आश्रय और सामुदायिक सहायता केंद्र खोजें।",
      fictionalNotice:
        "सूचीबद्ध सभी संगठन और फ़ोन नंबर केवल हैकथॉन प्रदर्शन के लिए काल्पनिक डेमो प्रविष्टियां हैं।",
      matchScore: "उपयुक्तता स्कोर",
    },
    map: {
      title: "संकट निगरानी मानचित्र",
      subtitle: "भारत भर में सिम्युलेटेड संकट घटनाओं का इंटरैक्टिव मानचित्र।",
      simulatedNotice:
        "सभी मानचित्र मार्कर सिम्युलेटेड डेमो घटनाएं दर्शाते हैं, वास्तविक आपात स्थिति नहीं।",
    },
    reports: {
      title: "रिपोर्ट केंद्र",
      subtitle:
        "संरचित स्थिति रिपोर्ट, विश्लेषण सारांश और निर्यात योग्य रिकॉर्ड देखें।",
      totalReports: "सहेजी गई रिपोर्ट",
    },
    settings: {
      title: "एप्लिकेशन सेटिंग्स",
      subtitle:
        "भाषा प्राथमिकताएं, एक्सेसिबिलिटी विकल्प, सूचनाएं और डेमो डेटा प्रबंधित करें।",
      profileSection: "डेमो प्रोफ़ाइल",
      languageSection: "भाषा प्राथमिकताएं",
      accessibilitySection: "एक्सेसिबिलिटी और डिस्प्ले",
      notificationsSection: "सूचना प्राथमिकताएं",
      dataSection: "डेमो डेटा प्रबंधन",
      resetDemoData: "डेमो डेटा रीसेट करें",
    },
  },
};
