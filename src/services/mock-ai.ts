import { INITIAL_RESOURCES } from "@/data/mock-data";
import type {
  ActionItem,
  GeoLocation,
  IdentifiedRisk,
  IncidentAnalysis,
  IncidentAnalysisProvider,
  IncidentCategory,
  IncidentInput,
  Resource,
  StructuredReport,
  UrgencyLevel,
} from "@/types";

interface CategoryRule {
  category: IncidentCategory;
  keywords: Array<{ term: string; weight: number }>;
  defaultUrgency: UrgencyLevel;
}

const CATEGORY_RULES: CategoryRule[] = [
  {
    category: "Road Accident",
    keywords: [
      { term: "collided", weight: 3 },
      { term: "collision", weight: 3 },
      { term: "accident", weight: 3 },
      { term: "crash", weight: 3 },
      { term: "vehicles", weight: 2 },
      { term: "vehicle", weight: 2 },
      { term: "main road", weight: 2 },
      { term: "highway", weight: 2 },
      { term: "flyover", weight: 2 },
      { term: "traffic", weight: 1 },
      { term: "bus", weight: 1 },
      { term: "truck", weight: 1 },
      { term: "motorcycle", weight: 1 },
      { term: "दुर्घटना", weight: 3 },
      { term: "टक्कर", weight: 3 },
      { term: "सड़क", weight: 2 },
      { term: "राजमार्ग", weight: 2 },
    ],
    defaultUrgency: "High",
  },
  {
    category: "Food Shortage",
    keywords: [
      { term: "food supplies", weight: 4 },
      { term: "run out of food", weight: 4 },
      { term: "food shortage", weight: 4 },
      { term: "no food", weight: 3 },
      { term: "ration", weight: 3 },
      { term: "starvation", weight: 3 },
      { term: "drinking water", weight: 3 },
      { term: "hungry", weight: 2 },
      { term: "food", weight: 2 },
      { term: "meal", weight: 2 },
      { term: "grain", weight: 2 },
      { term: "भोजन", weight: 3 },
      { term: "खाना", weight: 3 },
      { term: "राशन", weight: 3 },
      { term: "भूख", weight: 2 },
      { term: "पीने का पानी", weight: 3 },
    ],
    defaultUrgency: "High",
  },
  {
    category: "Flood",
    keywords: [
      { term: "flood", weight: 3 },
      { term: "floodwater", weight: 3 },
      { term: "waterlogging", weight: 3 },
      { term: "water levels", weight: 3 },
      { term: "submerged", weight: 3 },
      { term: "drowning", weight: 3 },
      { term: "river", weight: 2 },
      { term: "rising", weight: 1 },
      { term: "water", weight: 1 },
      { term: "boat", weight: 1 },
      { term: "बाढ़", weight: 3 },
      { term: "जलभराव", weight: 3 },
      { term: "पानी", weight: 2 },
      { term: "डूब", weight: 3 },
      { term: "नदी", weight: 2 },
    ],
    defaultUrgency: "Critical",
  },
  {
    category: "Fire",
    keywords: [
      { term: "fire", weight: 3 },
      { term: "flames", weight: 3 },
      { term: "smoke", weight: 2 },
      { term: "burning", weight: 3 },
      { term: "gas leak", weight: 3 },
      { term: "lpg", weight: 2 },
      { term: "explosion", weight: 3 },
      { term: "आग", weight: 3 },
      { term: "धुआं", weight: 2 },
      { term: "गैस", weight: 2 },
      { term: "विस्फोट", weight: 3 },
    ],
    defaultUrgency: "Critical",
  },
  {
    category: "Medical Emergency",
    keywords: [
      { term: "medical emergency", weight: 4 },
      { term: "medical attention", weight: 4 },
      { term: "unconscious", weight: 3 },
      { term: "cardiac", weight: 3 },
      { term: "heart", weight: 2 },
      { term: "breathing", weight: 3 },
      { term: "bleeding", weight: 3 },
      { term: "ambulance", weight: 2 },
      { term: "hospital", weight: 2 },
      { term: "medical", weight: 2 },
      { term: "fainted", weight: 2 },
      { term: "injured", weight: 1 },
      { term: "चिकित्सा", weight: 3 },
      { term: "एम्बुलेंस", weight: 3 },
      { term: "अस्पताल", weight: 2 },
      { term: "बेहोश", weight: 3 },
      { term: "घायल", weight: 2 },
      { term: "सांस", weight: 3 },
      { term: "दिल", weight: 2 },
    ],
    defaultUrgency: "Critical",
  },
  {
    category: "Missing Person",
    keywords: [
      { term: "missing since", weight: 4 },
      { term: "missing person", weight: 4 },
      { term: "missing", weight: 3 },
      { term: "disappeared", weight: 3 },
      { term: "separated", weight: 2 },
      { term: "lost", weight: 1 },
      { term: "लापता", weight: 3 },
      { term: "खो गया", weight: 3 },
      { term: "खो गई", weight: 3 },
      { term: "गुमशुदा", weight: 3 },
      { term: "बिछड़", weight: 2 },
    ],
    defaultUrgency: "High",
  },
  {
    category: "Public Safety",
    keywords: [
      { term: "power line", weight: 3 },
      { term: "electric", weight: 2 },
      { term: "wire", weight: 2 },
      { term: "sparks", weight: 3 },
      { term: "bridge", weight: 2 },
      { term: "crowd", weight: 2 },
      { term: "unsafe", weight: 2 },
      { term: "threat", weight: 2 },
      { term: "बिजली", weight: 3 },
      { term: "तार", weight: 2 },
      { term: "भीड़", weight: 2 },
      { term: "सुरक्षा", weight: 2 },
      { term: "खतरा", weight: 2 },
    ],
    defaultUrgency: "High",
  },
];

const CRITICAL_SIGNALS = [
  "stuck",
  "trapped",
  "children",
  "rising",
  "immediate",
  "danger",
  "life",
  "unconscious",
  "cardiac",
  "sparks",
  "फंसे",
  "बच्चे",
  "बढ़ रहा",
  "तुरंत",
  "खतरा",
  "गंभीर",
];

const MEDIUM_SIGNALS = [
  "minor",
  "slow",
  "disruption",
  "depleted",
  "queue",
  "mamuli",
  "मामूली",
  "धीरे",
];

const LOW_SIGNALS = [
  "rumor",
  "unclear",
  "routine",
  "info",
  "check",
  "अफवाह",
  "सामान्य",
];

const KNOWN_LOCATIONS: Array<{
  tokens: string[];
  geo: GeoLocation;
}> = [
  {
    tokens: ["kurla", "mumbai", "कुर्ला", "मुंबई"],
    geo: {
      label: "Kurla West, Mumbai, Maharashtra",
      city: "Mumbai",
      state: "Maharashtra",
      lat: 19.0728,
      lng: 72.8794,
    },
  },
  {
    tokens: ["delhi", "sarita vihar", "patel nagar", "दिल्ली"],
    geo: {
      label: "Sarita Vihar, New Delhi",
      city: "New Delhi",
      state: "Delhi",
      lat: 28.5355,
      lng: 77.291,
    },
  },
  {
    tokens: ["patna", "kankarbagh", "पटना"],
    geo: {
      label: "Kankarbagh, Patna, Bihar",
      city: "Patna",
      state: "Bihar",
      lat: 25.5941,
      lng: 85.1376,
    },
  },
  {
    tokens: ["pune", "shivajinagar", "पुणे"],
    geo: {
      label: "Shivajinagar, Pune, Maharashtra",
      city: "Pune",
      state: "Maharashtra",
      lat: 18.5308,
      lng: 73.8475,
    },
  },
  {
    tokens: ["bengaluru", "bangalore", "indiranagar", "बेंगलुरु"],
    geo: {
      label: "Indiranagar, Bengaluru, Karnataka",
      city: "Bengaluru",
      state: "Karnataka",
      lat: 12.9784,
      lng: 77.6408,
    },
  },
  {
    tokens: ["guwahati", "dispur", "असम"],
    geo: {
      label: "Dispur, Guwahati, Assam",
      city: "Guwahati",
      state: "Assam",
      lat: 26.1433,
      lng: 91.7898,
    },
  },
  {
    tokens: ["chennai", "adyar", "चेन्नई"],
    geo: {
      label: "Adyar, Chennai, Tamil Nadu",
      city: "Chennai",
      state: "Tamil Nadu",
      lat: 13.0012,
      lng: 80.2565,
    },
  },
  {
    tokens: ["bhopal", "भोपाल"],
    geo: {
      label: "Arera Colony, Bhopal, Madhya Pradesh",
      city: "Bhopal",
      state: "Madhya Pradesh",
      lat: 23.2167,
      lng: 77.4344,
    },
  },
];

export function detectLanguage(text: string): "English" | "Hindi" | "Mixed" {
  const devanagariMatches = text.match(/[\u0900-\u097F]/g)?.length ?? 0;
  const latinMatches = text.match(/[a-zA-Z]/g)?.length ?? 0;

  if (devanagariMatches > 0 && latinMatches > 10) {
    return "Mixed";
  }
  if (devanagariMatches > 0) {
    return "Hindi";
  }
  return "English";
}

export function deterministicHash(value: string): string {
  let hash = 0;
  for (let i = 0; i < value.length; i++) {
    hash = (hash * 31 + value.charCodeAt(i)) >>> 0;
  }
  return hash.toString(36).toUpperCase().padStart(6, "0").slice(0, 6);
}

export function classifyIncident(text: string): {
  category: IncidentCategory;
  urgency: UrgencyLevel;
  confidence: number;
} {
  const normalized = text.trim().toLowerCase();
  if (!normalized || normalized.length < 8) {
    return { category: "Unknown", urgency: "Unknown", confidence: 38 };
  }

  let bestCategory: IncidentCategory = "Unknown";
  let bestScore = 0;
  let bestHits = 0;
  let defaultUrgency: UrgencyLevel = "Unknown";

  for (const rule of CATEGORY_RULES) {
    let score = 0;
    let hits = 0;
    for (const kw of rule.keywords) {
      if (normalized.includes(kw.term)) {
        score += kw.weight;
        hits += 1;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestHits = hits;
      bestCategory = rule.category;
      defaultUrgency = rule.defaultUrgency;
    }
  }

  if (bestCategory === "Unknown") {
    return { category: "Unknown", urgency: "Unknown", confidence: 42 };
  }

  const hasCritical = CRITICAL_SIGNALS.some((s) => normalized.includes(s));
  const hasMedium = MEDIUM_SIGNALS.some((s) => normalized.includes(s));
  const hasLow = LOW_SIGNALS.some((s) => normalized.includes(s));

  let urgency: UrgencyLevel = defaultUrgency;
  if (hasCritical) {
    urgency = "Critical";
  } else if (hasLow) {
    urgency = "Low";
  } else if (hasMedium) {
    urgency = "Medium";
  }

  const confidence = Math.min(96, 72 + bestHits * 6 + (hasCritical ? 6 : 0));
  return { category: bestCategory, urgency, confidence };
}

export function extractLocation(
  text: string,
  fallbackLocation?: string,
  coords?: { lat: number; lng: number }
): GeoLocation {
  const combined = `${text} ${fallbackLocation ?? ""}`.toLowerCase();
  for (const item of KNOWN_LOCATIONS) {
    if (item.tokens.some((token) => combined.includes(token))) {
      return {
        ...item.geo,
        label: fallbackLocation?.trim() || item.geo.label,
        lat: coords?.lat ?? item.geo.lat,
        lng: coords?.lng ?? item.geo.lng,
      };
    }
  }

  if (fallbackLocation && fallbackLocation.trim().length > 0) {
    const parts = fallbackLocation.split(",").map((p) => p.trim());
    return {
      label: fallbackLocation.trim(),
      city: parts[1] ?? parts[0] ?? "Mumbai",
      state: parts[2] ?? "India",
      lat: coords?.lat ?? 19.076,
      lng: coords?.lng ?? 72.8777,
    };
  }

  return {
    label: "Location Not Specified (Manual Verification Needed)",
    city: "Unspecified",
    state: "India",
    lat: coords?.lat ?? 21.1458,
    lng: coords?.lng ?? 79.0882,
  };
}

function extractAffectedGroups(text: string): string[] {
  const lower = text.toLowerCase();
  const groups: string[] = [];
  if (lower.includes("child") || lower.includes("school") || lower.includes("बच्चे") || lower.includes("स्कूल")) {
    groups.push("Children & Students");
  }
  if (lower.includes("elderly") || lower.includes("senior") || lower.includes("बुजुर्ग")) {
    groups.push("Elderly Residents");
  }
  if (lower.includes("family") || lower.includes("families") || lower.includes("परिवार")) {
    groups.push("Local Households");
  }
  if (lower.includes("commuter") || lower.includes("bus") || lower.includes("passenger") || lower.includes("यात्री")) {
    groups.push("Commuters & Travelers");
  }
  if (groups.length === 0) {
    groups.push("Affected Community Members");
  }
  return groups;
}

export function identifyRisks(
  text: string,
  category: IncidentCategory,
  language: "English" | "Hindi" | "Mixed"
): IdentifiedRisk[] {
  const lower = text.toLowerCase();
  const isHindi = language === "Hindi";

  switch (category) {
    case "Flood": {
      const risks: IdentifiedRisk[] = [
        {
          id: "RSK-FL-1",
          title: isHindi ? "जल स्तर में लगातार वृद्धि" : "Rising Water Level",
          description: isHindi
            ? "जलभराव बढ़ने से निचले इलाके और मुख्य रास्ते असुरक्षित हो सकते हैं।"
            : "Increasing water depth threatens ground-level spaces and safe egress.",
          severity: "Critical",
        },
        {
          id: "RSK-FL-2",
          title: isHindi ? "सड़क संपर्क बाधित" : "Blocked Road Accessibility",
          description: isHindi
            ? "अवरुद्ध सड़कों के कारण सामान्य वाहन और एम्बुलेंस पहुंच नहीं पा रहे हैं।"
            : "Submerged or blocked routes restrict standard emergency vehicle access.",
          severity: "High",
        },
        {
          id: "RSK-FL-3",
          title: isHindi ? "बिजली और करंट का खतरा" : "Electrical & Drain Hazards",
          description: isHindi
            ? "पानी में डूबे बिजली के खंभे और खुले नाले गंभीर खतरा पैदा करते हैं।"
            : "Submerged power lines, junction boxes, and open drains pose severe risk.",
          severity: "High",
        },
      ];
      if (lower.includes("child") || lower.includes("school") || lower.includes("बच्चे")) {
        risks.unshift({
          id: "RSK-FL-0",
          title: isHindi ? "फंसे हुए बच्चे" : "Potentially Stranded Children",
          description: isHindi
            ? "बच्चों को तुरंत सुरक्षित और ऊंचे स्थान पर ले जाने की आवश्यकता है।"
            : "Vulnerable minors require supervised relocation to an elevated dry area.",
          severity: "Critical",
        });
      }
      return risks;
    }
    case "Road Accident":
      return [
        {
          id: "RSK-RA-1",
          title: isHindi ? "द्वितीयक टक्कर का खतरा" : "Secondary Collision Risk",
          description: isHindi
            ? "बिना चेतावनी के तेज यातायात से एक और दुर्घटना हो सकती है।"
            : "Oncoming traffic near a blocked lane creates immediate secondary crash risk.",
          severity: "Critical",
        },
        {
          id: "RSK-RA-2",
          title: isHindi ? "चिकित्सा सहायता में देरी" : "Delayed Trauma Care",
          description: isHindi
            ? "यातायात जाम से एम्बुलेंस पहुंचने में समय लग सकता है।"
            : "Congestion around the collision site may delay ambulance arrival.",
          severity: "High",
        },
      ];
    case "Medical Emergency":
      return [
        {
          id: "RSK-ME-1",
          title: isHindi ? "तीव्र स्वास्थ्य गिरावट" : "Rapid Clinical Deterioration",
          description: isHindi
            ? "समय पर प्राथमिक सहायता न मिलने पर स्थिति गंभीर हो सकती है।"
            : "Delayed stabilization may worsen patient outcomes.",
          severity: "Critical",
        },
      ];
    case "Fire":
      return [
        {
          id: "RSK-FI-1",
          title: isHindi ? "धुएं से दम घुटने का खतरा" : "Smoke Inhalation & Spread",
          description: isHindi
            ? "बंद स्थानों में धुआं तेजी से फैल सकता है।"
            : "Toxic smoke and heat can spread rapidly through adjacent structures.",
          severity: "Critical",
        },
        {
          id: "RSK-FI-2",
          title: isHindi ? "विद्युत और गैस खतरा" : "Electrical / Fuel Ignition Risk",
          description: isHindi
            ? "बिजली और गैस आपूर्ति बंद न होने पर आग बढ़ सकती है।"
            : "Active utilities can escalate fire intensity.",
          severity: "High",
        },
      ];
    case "Missing Person":
      return [
        {
          id: "RSK-MP-1",
          title: isHindi ? "व्यक्तिगत सुरक्षा और भटकाव" : "Disorientation & Vulnerability",
          description: isHindi
            ? "समय बीतने के साथ व्यक्ति अधिक दूर जा सकता है।"
            : "Delayed search coordination increases geographic dispersion.",
          severity: "High",
        },
      ];
    case "Food Shortage":
      return [
        {
          id: "RSK-FS-1",
          title: isHindi ? "पोषण और स्वच्छ जल की कमी" : "Dehydration & Malnutrition Risk",
          description: isHindi
            ? "बच्चों और बुजुर्गों पर स्वच्छ पानी और भोजन की कमी का तुरंत असर पड़ता है।"
            : "Extended lack of clean water and rations disproportionately impacts children and elders.",
          severity: "High",
        },
      ];
    case "Public Safety":
      return [
        {
          id: "RSK-PS-1",
          title: isHindi ? "सार्वजनिक क्षेत्र में तात्कालिक खतरा" : "Active Public Hazard",
          description: isHindi
            ? "आसपास के नागरिकों को तुरंत सुरक्षित दूरी बनाए रखनी चाहिए।"
            : "Unsecured hazard perimeter puts pedestrians and commuters at risk.",
          severity: "High",
        },
      ];
    default:
      return [
        {
          id: "RSK-UN-1",
          title: isHindi ? "अपूर्ण जानकारी" : "Insufficient Situation Details",
          description: isHindi
            ? "सटीक जोखिम आकलन के लिए अतिरिक्त विवरण आवश्यक है।"
            : "Additional context is needed before assigning specific hazard protocols.",
          severity: "Unknown",
        },
      ];
  }
}

export function generateActionPlan(
  category: IncidentCategory,
  urgency: UrgencyLevel,
  language: "English" | "Hindi" | "Mixed"
): ActionItem[] {
  const isHindi = language === "Hindi";

  if (category === "Flood") {
    return [
      {
        id: "ACT-FL-1",
        priority: 1,
        title: isHindi
          ? "बाढ़ के पानी में प्रवेश न करें; ऊंचे स्थान पर जाएं"
          : "Avoid entering floodwater; move to a safe elevated area",
        description: isHindi
          ? "सभी बच्चों और लोगों को ऊपरी मंजिल या ऊंचे सुरक्षित स्थान पर ले जाएं।"
          : "Relocate affected children and adults to upper floors or higher ground away from current.",
        responsibleParty: isHindi ? "स्थानीय वयस्क / स्कूल स्टाफ" : "On-site Adults & Staff",
        verificationStatus: "Preliminary AI Suggestion",
        completed: false,
      },
      {
        id: "ACT-FL-2",
        priority: 2,
        title: isHindi
          ? "सटीक स्थान और प्रभावित लोगों की संख्या साझा करें"
          : "Share precise location landmark and headcount",
        description: isHindi
          ? "नजदीकी लैंडमार्क, पानी की गहराई और फंसे लोगों की संख्या नोट करें।"
          : "Record exact gate/landmark, estimated water depth, and total people awaiting evacuation.",
        responsibleParty: isHindi ? "रिपोर्टर / समन्वयक" : "Reporter / Coordinator",
        verificationStatus: "Preliminary AI Suggestion",
        completed: false,
      },
      {
        id: "ACT-FL-3",
        priority: 3,
        title: isHindi
          ? "बिजली के खंभों और मुख्य स्विच से दूरी बनाए रखें"
          : "Isolate ground-level power and avoid submerged cables",
        description: isHindi
          ? "यदि सुरक्षित हो तो निचले तल की मुख्य बिजली बंद करें।"
          : "Keep everyone clear of electrical poles and shut off ground breakers only if dry and safe.",
        responsibleParty: isHindi ? "सुविधा प्रबंधक" : "Facility Lead",
        verificationStatus: "Preliminary AI Suggestion",
        completed: false,
      },
      {
        id: "ACT-FL-4",
        priority: 4,
        title: isHindi
          ? "अधिकृत आपातकालीन प्रतिक्रिया टीमों को सूचित करें"
          : "Alert authorized emergency responders for boat/shelter support",
        description: isHindi
          ? "सत्यापित जानकारी स्थानीय आपदा प्रबंधन या राहत केंद्र तक पहुंचाएं।"
          : "Escalate verified details to municipal flood control and nearest elevated shelter.",
        responsibleParty: isHindi ? "सत्यापित समन्वयक" : "Verified Coordinator",
        verificationStatus: "Preliminary AI Suggestion",
        completed: false,
      },
    ];
  }

  if (category === "Road Accident") {
    return [
      {
        id: "ACT-RA-1",
        priority: 1,
        title: "Establish safe visibility perimeter upstream of crash",
        description: "Place hazard triangles or cones 50 meters back to prevent secondary impacts.",
        responsibleParty: "Bystanders / Traffic Wardens",
        verificationStatus: "Preliminary AI Suggestion",
        completed: false,
      },
      {
        id: "ACT-RA-2",
        priority: 2,
        title: "Do not move injured persons unless fire hazard exists",
        description: "Keep airways clear and await trained trauma responders.",
        responsibleParty: "First Responders",
        verificationStatus: "Preliminary AI Suggestion",
        completed: false,
      },
      {
        id: "ACT-RA-3",
        priority: 3,
        title: "Confirm exact highway marker and injury count",
        description: "Relay clear directions for ambulance routing.",
        responsibleParty: "Reporter",
        verificationStatus: "Preliminary AI Suggestion",
        completed: false,
      },
    ];
  }

  if (category === "Medical Emergency") {
    return [
      {
        id: "ACT-ME-1",
        priority: 1,
        title: "Keep patient calm, seated or lying safely, and monitor breathing",
        description: "Loosen tight clothing and clear space for air circulation.",
        responsibleParty: "On-site Caregiver",
        verificationStatus: "Preliminary AI Suggestion",
        completed: false,
      },
      {
        id: "ACT-ME-2",
        priority: 2,
        title: "Contact authorized medical emergency services",
        description: "Provide exact location, patient age, and primary symptoms.",
        responsibleParty: "Reporter",
        verificationStatus: "Preliminary AI Suggestion",
        completed: false,
      },
    ];
  }

  if (category === "Fire") {
    return [
      {
        id: "ACT-FI-1",
        priority: 1,
        title: "Evacuate via stairs immediately; stay low under smoke",
        description: "Never use elevators; move upwind to an open assembly point.",
        responsibleParty: "Building Occupants",
        verificationStatus: "Preliminary AI Suggestion",
        completed: false,
      },
      {
        id: "ACT-FI-2",
        priority: 2,
        title: "Alert authorized fire services and shut off gas/power if safe",
        description: "Confirm whether anyone remains inside and share access gate details.",
        responsibleParty: "Site Warden",
        verificationStatus: "Preliminary AI Suggestion",
        completed: false,
      },
    ];
  }

  if (category === "Missing Person") {
    return [
      {
        id: "ACT-MP-1",
        priority: 1,
        title: "Compile last-seen time, clothing, and verified guardian contact",
        description: "Avoid posting unverified personal data publicly; share with authorized desks.",
        responsibleParty: "Family / Volunteer Desk",
        verificationStatus: "Preliminary AI Suggestion",
        completed: false,
      },
      {
        id: "ACT-MP-2",
        priority: 2,
        title: "Cross-check nearby transit hubs, hospitals, and shelters",
        description: "Coordinate structured search radius with local safety teams.",
        responsibleParty: "Missing Persons Desk",
        verificationStatus: "Preliminary AI Suggestion",
        completed: false,
      },
    ];
  }

  if (category === "Food Shortage") {
    return [
      {
        id: "ACT-FS-1",
        priority: 1,
        title: "Quantify household count, infants, and drinking water needs",
        description: "Prioritize clean potable water and ready-to-eat nutrition first.",
        responsibleParty: "Community Lead",
        verificationStatus: "Preliminary AI Suggestion",
        completed: false,
      },
      {
        id: "ACT-FS-2",
        priority: 2,
        title: "Connect with nearest demo food bank for ration dispatch",
        description: "Verify road passability for supply vehicle.",
        responsibleParty: "Relief Coordinator",
        verificationStatus: "Preliminary AI Suggestion",
        completed: false,
      },
    ];
  }

  if (category === "Public Safety") {
    return [
      {
        id: "ACT-PS-1",
        priority: 1,
        title: "Keep pedestrians clear of the hazard zone",
        description: "Establish a safe cordon around downed wires or structural risks.",
        responsibleParty: "Local Wardens",
        verificationStatus: "Preliminary AI Suggestion",
        completed: false,
      },
      {
        id: "ACT-PS-2",
        priority: 2,
        title: "Notify municipal utility or public safety authorities",
        description: "Share landmark and hazard type for rapid isolation.",
        responsibleParty: "Reporter",
        verificationStatus: "Preliminary AI Suggestion",
        completed: false,
      },
    ];
  }

  return [
    {
      id: "ACT-UN-1",
      priority: 1,
      title: `Request clarifying details (${urgency} preliminary status)`,
      description:
        "Verify exact location, nature of emergency, and whether anyone is in immediate danger.",
      responsibleParty: "Intake Reviewer",
      verificationStatus: "Preliminary AI Suggestion",
      completed: false,
    },
  ];
}

export function matchResources(
  category: IncidentCategory,
  location: GeoLocation,
  resources: Resource[] = INITIAL_RESOURCES
): Resource[] {
  const scored = resources.map((res) => {
    let score = 45;
    if (res.supportedCategories.includes(category)) {
      score += 35;
    }
    if (res.city.toLowerCase() === location.city.toLowerCase()) {
      score += 15;
    }
    if (res.availability === "Available") {
      score += 5;
    } else if (res.availability === "Limited Capacity") {
      score -= 5;
    } else {
      score -= 12;
    }
    return {
      ...res,
      matchScore: Math.max(20, Math.min(99, score)),
    };
  });

  return scored
    .sort((a, b) => (b.matchScore ?? 0) - (a.matchScore ?? 0))
    .slice(0, 4);
}

export function generateStructuredReport(
  analysis: IncidentAnalysis
): StructuredReport {
  return {
    id: `REP-${analysis.incidentId.replace("INC-", "")}`,
    incidentId: analysis.incidentId,
    title: analysis.title,
    summary: analysis.summary,
    category: analysis.category,
    urgency: analysis.urgency,
    location: analysis.location.label,
    affectedPeople: analysis.affectedGroups,
    identifiedRisks: analysis.identifiedRisks.map((r) => `${r.title}: ${r.description}`),
    recommendedActions: analysis.recommendedActions.map(
      (a) => `[P${a.priority}] ${a.title} (${a.responsibleParty})`
    ),
    suggestedResources: analysis.resources.map(
      (r) => `${r.name} — ${r.location} (${r.contactPhone})`
    ),
    verificationNotes: analysis.verificationNotes,
    generatedAt: analysis.generatedAt,
    savedAt: new Date().toISOString(),
  };
}

function buildTitle(category: IncidentCategory, location: GeoLocation, language: "English" | "Hindi" | "Mixed"): string {
  if (language === "Hindi") {
    const hiTitles: Record<IncidentCategory, string> = {
      Flood: `${location.city} में जलभराव एवं बाढ़ चेतावनी`,
      "Road Accident": `${location.city} में सड़क दुर्घटना रिपोर्ट`,
      "Medical Emergency": `${location.city} में चिकित्सा आपातकाल`,
      "Missing Person": `${location.city} में लापता व्यक्ति सूचना`,
      "Food Shortage": `${location.city} में भोजन एवं जल अभाव`,
      Fire: `${location.city} में आग एवं धुआं चेतावनी`,
      "Public Safety": `${location.city} में सार्वजनिक सुरक्षा खतरा`,
      Unknown: `${location.city} से अस्पष्ट स्थिति रिपोर्ट`,
    };
    return hiTitles[category];
  }

  const enTitles: Record<IncidentCategory, string> = {
    Flood: `Flood & Waterlogging Alert — ${location.city}`,
    "Road Accident": `Road Collision & Traffic Incident — ${location.city}`,
    "Medical Emergency": `Urgent Medical Assistance Needed — ${location.city}`,
    "Missing Person": `Missing Person Coordination — ${location.city}`,
    "Food Shortage": `Food & Clean Water Shortage — ${location.city}`,
    Fire: `Fire & Smoke Safety Alert — ${location.city}`,
    "Public Safety": `Public Safety Hazard Report — ${location.city}`,
    Unknown: `Unclassified Situation Report — ${location.city}`,
  };
  return enTitles[category];
}

export async function analyzeIncident(
  input: IncidentInput
): Promise<IncidentAnalysis> {
  const cleanText = input.description.trim();
  const language = detectLanguage(cleanText);
  const { category, urgency, confidence } = classifyIncident(cleanText);
  const location = extractLocation(
    cleanText,
    input.locationText,
    input.coordinates
  );
  const affectedGroups = extractAffectedGroups(cleanText);
  const identifiedRisks = identifyRisks(cleanText, category, language);
  const recommendedActions = generateActionPlan(category, urgency, language);
  const resources = matchResources(category, location, INITIAL_RESOURCES);

  const hash = deterministicHash(`${cleanText}|${location.label}|${input.inputMode}`);
  const incidentId = `INC-DEMO-${hash}`;

  const summary =
    language === "Hindi"
      ? `सिम्युलेटेड AI विश्लेषण ने इस रिपोर्ट को "${category}" श्रेणी (${urgency} प्राथमिकता) में वर्गीकृत किया है। स्थान: ${location.label}।`
      : `Simulated AI analysis classified this ${input.inputMode} report as ${category} (${urgency} urgency) near ${location.label}. ${identifiedRisks.length} key risk factors and ${resources.length} fictional demo resources were matched.`;

  return {
    incidentId,
    category,
    title: buildTitle(category, location, language),
    summary,
    originalDescription: cleanText,
    language,
    urgency,
    confidence,
    location,
    affectedGroups,
    identifiedRisks,
    immediateActions: recommendedActions.slice(0, 3).map((a) => a.title),
    recommendedActions,
    resources,
    verificationNotes:
      "AI-generated insights are preliminary. Verify critical information with authorized emergency services before taking action.",
    isVerified: false,
    reviewerNotes: "",
    generatedAt: new Date().toISOString(),
  };
}

export class MockIncidentAnalysisProvider implements IncidentAnalysisProvider {
  async analyze(input: IncidentInput): Promise<IncidentAnalysis> {
    return analyzeIncident(input);
  }
}
