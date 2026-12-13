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
    gujarati: string;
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
    qDeteriorating: string;
    qWhoWithYou: string;
    qLackedEssentials: string;
    qTrappedOrInjured: string;
  };
  analysis: {
    situationSummary: string;
    aiClassification: string;
    identifiedRisks: string;
    actionPlan: string;
    timeBasedPlan: string;
    doNow: string;
    doNot: string;
    next10Min: string;
    next1Hour: string;
    tonight: string;
    readAloud: string;
    stopReading: string;
    sosTitle: string;
    copySos: string;
    shareWhatsapp: string;
    weatherTitle: string;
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
      gujarati: "ગુજરાતી (Gujarati)",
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
      locationLabel: "1. Where are you? (Location Details)",
      locationPlaceholder: "e.g., Kurla West, Mumbai, Maharashtra",
      useGps: "Use Current Location",
      analyzeButton: "Analyze Situation",
      analyzingText: "Structuring crisis intelligence...",
      clearButton: "Clear",
      examplesLabel: "Sample Scenarios",
      qDeteriorating: "2. Is the situation getting worse?",
      qWhoWithYou: "3. Who is with you?",
      qLackedEssentials: "4. What resources or essentials do you lack?",
      qTrappedOrInjured: "Is anyone trapped, injured, or in immediate danger?",
    },
    analysis: {
      situationSummary: "Situation Summary",
      aiClassification: "AI Classification & Severity",
      identifiedRisks: "Identified Risks",
      actionPlan: "Prioritized Action Checklist",
      timeBasedPlan: "Time-Based Emergency Action Plan",
      doNow: "DO NOW",
      doNot: "DO NOT",
      next10Min: "NEXT 10 MINUTES",
      next1Hour: "NEXT 1 HOUR",
      tonight: "TONIGHT",
      readAloud: "Read Aloud",
      stopReading: "Stop Reading",
      sosTitle: "SOS Message & Sharing",
      copySos: "Copy SOS",
      shareWhatsapp: "Share via WhatsApp",
      weatherTitle: "Local Weather Risk",
      resourceMatching: "Matching Demo Resources",
      structuredReport: "Structured Incident Report",
      humanVerification: "Human Verification & Review",
      disclaimer:
        "AI-generated insights are preliminary. For life-threatening emergencies in India, call 112. Verify critical information with authorized emergency services before taking action.",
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
      gujarati: "ગુજરાતી",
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
      locationLabel: "1. आप कहाँ हैं? (स्थान विवरण)",
      locationPlaceholder: "उदा., कुर्ला पश्चिम, मुंबई, महाराष्ट्र",
      useGps: "वर्तमान स्थान उपयोग करें",
      analyzeButton: "स्थिति का विश्लेषण करें",
      analyzingText: "संकट जानकारी संरचित की जा रही है...",
      clearButton: "साफ़ करें",
      examplesLabel: "नमूना परिदृश्य",
      qDeteriorating: "2. क्या स्थिति और बिगड़ रही है?",
      qWhoWithYou: "3. आपके साथ कौन है?",
      qLackedEssentials: "4. आपके पास किन आवश्यक संसाधनों की कमी है?",
      qTrappedOrInjured: "क्या कोई फंसा हुआ है, घायल है, या तत्काल खतरे में है?",
    },
    analysis: {
      situationSummary: "स्थिति सारांश",
      aiClassification: "AI वर्गीकरण और गंभीरता",
      identifiedRisks: "पहचाने गए जोखिम",
      actionPlan: "प्राथमिकता कार्य सूची",
      timeBasedPlan: "समय-आधारित आपातकालीन कार्य योजना",
      doNow: "अभी करें (DO NOW)",
      doNot: "यह न करें (DO NOT)",
      next10Min: "अगले 10 मिनट",
      next1Hour: "अगला 1 घंटा",
      tonight: "आज रात",
      readAloud: "सुनें",
      stopReading: "पढ़ना रोकें",
      sosTitle: "SOS संदेश और साझाकरण",
      copySos: "SOS कॉपी करें",
      shareWhatsapp: "WhatsApp पर साझा करें",
      weatherTitle: "स्थानीय मौसम जोखिम",
      resourceMatching: "उपयुक्त डेमो संसाधन",
      structuredReport: "संरचित घटना रिपोर्ट",
      humanVerification: "मानव सत्यापन और समीक्षा",
      disclaimer:
        "AI-जनित जानकारी प्रारंभिक है। भारत में जीवन-घातक आपात स्थिति के लिए 112 पर कॉल करें। कार्रवाई से पहले अधिकृत सेवाओं से सत्यापित करें।",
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
  gu: {
    nav: {
      dashboard: "ડેશબોર્ડ",
      report: "પરિસ્થિતિ નોંધાવો",
      incidents: "ઘટનાઓ",
      map: "કટોકટી નકશો",
      resources: "સંસાધન નિર્દેશિકા",
      reports: "રિપોર્ટ કેન્દ્ર",
      settings: "સેટિંગ્સ",
      landing: "મુખ્ય પૃષ્ઠ",
      launchPlatform: "પ્લેટફોર્મ ખોલો",
    },
    common: {
      demoEnvironment: "ડેમો વાતાવરણ",
      searchPlaceholder: "ઘટનાઓ, સ્થળ અથવા ID શોધો...",
      language: "ભાષા",
      english: "English",
      hindi: "हिंदी",
      gujarati: "ગુજરાતી",
      view: "જુઓ",
      save: "સાચવો",
      cancel: "રદ કરો",
      reset: "રીસેટ કરો",
      downloadTxt: "TXT ડાઉનલોડ",
      downloadCsv: "CSV ડાઉનલોડ",
      print: "રિપોર્ટ પ્રિન્ટ કરો",
      copy: "રિપોર્ટ કૉપિ કરો",
      verified: "ચકાસાયેલ",
      unverified: "પ્રારંભિક",
      tryDemoScenario: "ડેમો પરિસ્થિતિ અજમાવો",
      all: "બધું",
      noResults: "કોઈ મેળ ખાતો રેકોર્ડ મળ્યો નથી.",
    },
    dashboard: {
      title: "કટોકટી માહિતી અવલોકન",
      subtitle:
        "આવતી પરિસ્થિતિઓનું નિરીક્ષણ કરો, જોખમો સમજો અને યોગ્ય પ્રતિસાદનું સંકલન કરો.",
      welcome: "સ્વાગત છે, સંયોજક",
      totalIncidents: "કુલ ઘટનાઓ",
      criticalIncidents: "ગંભીર ઘટનાઓ",
      activePlans: "સક્રિય કાર્ય યોજનાઓ",
      availableResources: "ઉપલબ્ધ સંસાધનો",
      trendTitle: "ઘટના વલણ અવલોકન",
      distributionTitle: "શ્રેણી વિતરણ",
      recentIncidents: "તાજેતરની ઘટનાઓ",
      liveOverview: "ત્વરિત પ્રતિસાદ અવલોકન",
      reportNew: "નવી પરિસ્થિતિ નોંધાવો",
    },
    report: {
      title: "પરિસ્થિતિની જાણ કરો",
      subtitle:
        "શું થઈ રહ્યું છે તે જણાવો. LIFEBridge AI માહિતીને વ્યવસ્થિત કટોકટી રિપોર્ટમાં ગોઠવવામાં મદદ કરશે.",
      textTab: "ટેક્સ્ટ",
      imageTab: "ફોટો",
      voiceTab: "અવાજ",
      screenshotTab: "સ્ક્રીનશૉટ",
      placeholder:
        "શું થઈ રહ્યું છે તે જણાવો. સ્થળ, અસરગ્રસ્ત લોકો, જોખમો અને તાત્કાલિક જરૂરિયાતો લખો...",
      locationLabel: "1. તમે ક્યાં છો? (સ્થળની વિગતો)",
      locationPlaceholder: "દા.ત., અડાજણ, સુરત, ગુજરાત",
      useGps: "વર્તમાન સ્થળ વાપરો",
      analyzeButton: "પરિસ્થિતિનું વિશ્લેષણ કરો",
      analyzingText: "કટોકટી માહિતી ગોઠવાઈ રહી છે...",
      clearButton: "સાફ કરો",
      examplesLabel: "નમૂના પરિસ્થિતિઓ",
      qDeteriorating: "2. શું પરિસ્થિતિ વધુ બગડી રહી છે?",
      qWhoWithYou: "3. તમારી સાથે કોણ છે?",
      qLackedEssentials: "4. તમારી પાસે કઈ આવશ્યક વસ્તુઓની અછત છે?",
      qTrappedOrInjured: "શું કોઈ ફસાયેલું છે, ઘાયલ છે કે તાત્કાલિક જોખમમાં છે?",
    },
    analysis: {
      situationSummary: "પરિસ્થિતિ સારાંશ",
      aiClassification: "AI વર્ગીકરણ અને ગંભીરતા",
      identifiedRisks: "ઓળખાયેલા જોખમો",
      actionPlan: "પ્રાથમિક કાર્ય સૂચિ",
      timeBasedPlan: "સમય-આધારિત કટોકટી કાર્ય યોજના",
      doNow: "હવે કરો (DO NOW)",
      doNot: "આ ન કરો (DO NOT)",
      next10Min: "આગામી 10 મિનિટ",
      next1Hour: "આગામી 1 કલાક",
      tonight: "આજે રાત્રે",
      readAloud: "સાંભળો",
      stopReading: "વાંચન બંધ કરો",
      sosTitle: "SOS સંદેશ અને શેરિંગ",
      copySos: "SOS કૉપિ કરો",
      shareWhatsapp: "WhatsApp દ્વારા મોકલો",
      weatherTitle: "સ્થાનિક હવામાન જોખમ",
      resourceMatching: "સુસંગત ડેમો સંસાધનો",
      structuredReport: "વ્યવસ્થિત ઘટના રિપોર્ટ",
      humanVerification: "માનવ ચકાસણી અને સમીક્ષા",
      disclaimer:
        "AI-આધારિત માહિતી પ્રારંભિક છે. ભારતમાં જીવલેણ કટોકટી માટે 112 પર કૉલ કરો. પગલાં લેતા પહેલા અધિકૃત સેવાઓ સાથે ચકાસણી કરો.",
      markVerified: "માહિતી ચકાસાયેલ ચિહ્નિત કરો",
      saveReport: "રિપોર્ટ સાચવો",
      confidenceLabel: "ઉદાહરણાત્મક ડેમો સ્કોર",
    },
    incidents: {
      title: "ઘટના વ્યવસ્થાપન",
      subtitle: "તમામ વિસ્તારોની નોંધાયેલી પરિસ્થિતિઓને ટ્રૅક અને અપડેટ કરો.",
      statusLabel: "સ્થિતિ",
      urgencyLabel: "તાત્કાલિકતા",
      categoryLabel: "શ્રેણી",
    },
    resources: {
      title: "સંસાધન નિર્દેશિકા",
      subtitle:
        "કાલ્પનિક ડેમો રાહત કેન્દ્રો, તબીબી એકમો, આશ્રયસ્થાનો અને સહાય કેન્દ્રો શોધો.",
      fictionalNotice:
        "સૂચિબદ્ધ તમામ સંસ્થાઓ અને ફોન નંબરો માત્ર હેકાથોન પ્રદર્શન માટે કાલ્પનિક ડેમો છે.",
      matchScore: "સુસંગતતા સ્કોર",
    },
    map: {
      title: "કટોકટી નિરીક્ષણ નકશો",
      subtitle: "ભારતભરમાં સિમ્યુલેટેડ કટોકટી ઘટનાઓનો ઇન્ટરેક્ટિવ નકશો.",
      simulatedNotice:
        "નકશા પરના તમામ ચિહ્નો સિમ્યુલેટેડ ડેમો ઘટનાઓ દર્શાવે છે, વાસ્તવિક કટોકટી નહીં.",
    },
    reports: {
      title: "રિપોર્ટ કેન્દ્ર",
      subtitle:
        "વ્યવસ્થિત પરિસ્થિતિ રિપોર્ટ્સ, વિશ્લેષણ સારાંશ અને નિકાસયોગ્ય રેકોર્ડ્સ જુઓ.",
      totalReports: "સાચવેલા રિપોર્ટ્સ",
    },
    settings: {
      title: "એપ્લિકેશન સેટિંગ્સ",
      subtitle:
        "ભાષા પસંદગીઓ, સુલભતા વિકલ્પો, સૂચનાઓ અને ડેમો ડેટા મેનેજ કરો.",
      profileSection: "ડેમો પ્રોફાઇલ",
      languageSection: "ભાષા પસંદગીઓ",
      accessibilitySection: "સુલભતા અને ડિસ્પ્લે",
      notificationsSection: "સૂચના પસંદગીઓ",
      dataSection: "ડેમો ડેટા મેનેજમેન્ટ",
      resetDemoData: "ડેમો ડેટા રીસેટ કરો",
    },
  },
};
