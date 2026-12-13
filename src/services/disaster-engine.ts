import { INITIAL_RESOURCES } from "@/data/mock-data";
import type {
  ActionItem,
  DetectedLanguage,
  DisasterAssessmentAnswers,
  GeoLocation,
  IdentifiedRisk,
  IncidentCategory,
  Resource,
  SeverityExplanation,
  TimeBasedActionPlan,
  UrgencyLevel,
} from "@/types";

interface CategoryRule {
  category: IncidentCategory;
  keywords: Array<{ term: string; weight: number }>;
  defaultUrgency: UrgencyLevel;
}

const CATEGORY_RULES: CategoryRule[] = [
  {
    category: "Earthquake",
    keywords: [
      { term: "earthquake", weight: 4 },
      { term: "tremor", weight: 3 },
      { term: "shaking", weight: 3 },
      { term: "aftershock", weight: 4 },
      { term: "structural damage", weight: 3 },
      { term: "cracks", weight: 2 },
      { term: "collapsed", weight: 2 },
      { term: "भूकंप", weight: 4 },
      { term: "झटके", weight: 3 },
      { term: "ધરતીકંપ", weight: 4 },
      { term: "ભૂકંપ", weight: 4 },
      { term: "આંચકા", weight: 3 },
    ],
    defaultUrgency: "Critical",
  },
  {
    category: "Cyclone",
    keywords: [
      { term: "cyclone", weight: 4 },
      { term: "hurricane", weight: 4 },
      { term: "gale", weight: 3 },
      { term: "strong winds", weight: 3 },
      { term: "storm surge", weight: 4 },
      { term: "gusts", weight: 2 },
      { term: "चक्रवात", weight: 4 },
      { term: "तूफान", weight: 3 },
      { term: "तेज हवा", weight: 3 },
      { term: "વાવાઝોડું", weight: 4 },
      { term: "ચક્રવાત", weight: 4 },
      { term: "જોરદાર પવન", weight: 3 },
    ],
    defaultUrgency: "Critical",
  },
  {
    category: "Heatwave",
    keywords: [
      { term: "heatwave", weight: 4 },
      { term: "extreme heat", weight: 4 },
      { term: "heat stroke", weight: 4 },
      { term: "heatstroke", weight: 4 },
      { term: "heat exhaustion", weight: 4 },
      { term: "scorching", weight: 3 },
      { term: "लू", weight: 3 },
      { term: "गर्मी", weight: 2 },
      { term: "हीटवेव", weight: 4 },
      { term: "ગરમી", weight: 2 },
      { term: "લૂ", weight: 3 },
      { term: "હીટવેવ", weight: 4 },
    ],
    defaultUrgency: "High",
  },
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
      { term: "दुर्घटना", weight: 3 },
      { term: "टक्कर", weight: 3 },
      { term: "અકસ્માત", weight: 3 },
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
      { term: "food", weight: 2 },
      { term: "भोजन", weight: 3 },
      { term: "राशन", weight: 3 },
      { term: "ખોરાક", weight: 3 },
      { term: "અનાજ", weight: 3 },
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
      { term: "बाढ़", weight: 3 },
      { term: "जलभराव", weight: 3 },
      { term: "पानी", weight: 2 },
      { term: "પૂર", weight: 3 },
      { term: "પાણી", weight: 2 },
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
      { term: "explosion", weight: 3 },
      { term: "आग", weight: 3 },
      { term: "धुआं", weight: 2 },
      { term: "આગ", weight: 3 },
      { term: "ધુમાડો", weight: 2 },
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
      { term: "breathing", weight: 3 },
      { term: "bleeding", weight: 3 },
      { term: "ambulance", weight: 2 },
      { term: "medical", weight: 2 },
      { term: "injured", weight: 1 },
      { term: "चिकित्सा", weight: 3 },
      { term: "बेहोश", weight: 3 },
      { term: "તબીબી", weight: 3 },
      { term: "બેભાન", weight: 3 },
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
      { term: "लापता", weight: 3 },
      { term: "ખોવાયેલ", weight: 3 },
      { term: "ગુમ", weight: 3 },
    ],
    defaultUrgency: "High",
  },
  {
    category: "Public Safety",
    keywords: [
      { term: "power line", weight: 3 },
      { term: "electric", weight: 2 },
      { term: "sparks", weight: 3 },
      { term: "bridge", weight: 2 },
      { term: "unsafe", weight: 2 },
      { term: "बिजली", weight: 3 },
      { term: "વીજળી", weight: 3 },
    ],
    defaultUrgency: "High",
  },
];

const RED_FLAG_TERMS = [
  "trapped",
  "stuck",
  "unconscious",
  "not breathing",
  "breathing difficulty",
  "severe bleeding",
  "cardiac",
  "immediate danger",
  "drowning",
  "फंसे",
  "बेहोश",
  "सांस",
  "ફસાયેલા",
  "બેભાન",
  "શ્વાસ",
];

const KNOWN_LOCATIONS: Array<{ tokens: string[]; geo: GeoLocation }> = [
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
    tokens: ["surat", "adajan", "सूरत", "સુરત"],
    geo: {
      label: "Adajan, Surat, Gujarat",
      city: "Surat",
      state: "Gujarat",
      lat: 21.1959,
      lng: 72.7933,
    },
  },
  {
    tokens: ["ahmedabad", "vastrapur", "अहमदाबाद", "અમદાવાદ"],
    geo: {
      label: "Vastrapur, Ahmedabad, Gujarat",
      city: "Ahmedabad",
      state: "Gujarat",
      lat: 23.035,
      lng: 72.5293,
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
    tokens: ["chennai", "adyar", "चेन्नई"],
    geo: {
      label: "Adyar, Chennai, Tamil Nadu",
      city: "Chennai",
      state: "Tamil Nadu",
      lat: 13.0012,
      lng: 80.2565,
    },
  },
];

export function detectLanguage(text: string): DetectedLanguage {
  const devanagari = text.match(/[\u0900-\u097F]/g)?.length ?? 0;
  const gujarati = text.match(/[\u0A80-\u0AFF]/g)?.length ?? 0;
  const latin = text.match(/[a-zA-Z]/g)?.length ?? 0;

  const scriptsPresent = [devanagari > 0, gujarati > 0, latin > 10].filter(
    Boolean
  ).length;
  if (scriptsPresent > 1) return "Mixed";
  if (gujarati > 0) return "Gujarati";
  if (devanagari > 0) return "Hindi";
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
    return { category: "Unknown", urgency: "Unknown", confidence: 40 };
  }

  const hasRedFlag = RED_FLAG_TERMS.some((t) => normalized.includes(t));
  const urgency: UrgencyLevel = hasRedFlag ? "Critical" : defaultUrgency;
  const confidence = Math.min(96, 72 + bestHits * 6 + (hasRedFlag ? 6 : 0));

  return { category: bestCategory, urgency, confidence };
}

export function computeSeverity(
  text: string,
  category: IncidentCategory,
  baseUrgency: UrgencyLevel,
  assessment?: DisasterAssessmentAnswers
): SeverityExplanation {
  const lower = text.toLowerCase();
  const factors: string[] = [];
  const redFlagsTriggered: string[] = [];

  if (category === "Unknown") {
    return {
      score: 20,
      level: "Unknown",
      factors: ["Insufficient crisis details provided"],
      redFlagsTriggered: [],
    };
  }

  let score =
    baseUrgency === "Critical"
      ? 82
      : baseUrgency === "High"
        ? 60
        : baseUrgency === "Medium"
          ? 40
          : 25;

  factors.push(`Base category risk: ${category}`);

  for (const term of RED_FLAG_TERMS) {
    if (lower.includes(term)) {
      redFlagsTriggered.push(`Keyword signal: "${term}"`);
    }
  }

  if (assessment?.trappedOrInjured) {
    redFlagsTriggered.push("Reporter indicated trapped/injured person");
  }
  if (assessment?.isDeteriorating === "yes") {
    score += 12;
    factors.push("Situation is actively deteriorating");
  }
  if (assessment?.vulnerableGroups && assessment.vulnerableGroups.length > 0) {
    score += 8;
    factors.push(
      `Vulnerable people present: ${assessment.vulnerableGroups.join(", ")}`
    );
  }
  if (assessment?.lackedEssentials && assessment.lackedEssentials.length > 0) {
    score += 6;
    factors.push(
      `Lacking essentials: ${assessment.lackedEssentials.join(", ")}`
    );
  }

  score = Math.min(100, score + (redFlagsTriggered.length > 0 ? 15 : 0));

  // Red flags always escalate to Critical (never downgraded)
  let level: UrgencyLevel = baseUrgency;
  if (redFlagsTriggered.length > 0 || score >= 80) {
    level = "Critical";
  } else if (score >= 55) {
    level = "High";
  } else if (score >= 35) {
    level = "Medium";
  } else {
    level = "Low";
  }

  return { score, level, factors, redFlagsTriggered };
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
      city: parts[1] ?? parts[0] ?? "Unspecified",
      state: parts[2] ?? "India",
      lat: coords?.lat ?? 21.1458,
      lng: coords?.lng ?? 79.0882,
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

export function extractAffectedGroups(
  text: string,
  assessment?: DisasterAssessmentAnswers
): string[] {
  const lower = text.toLowerCase();
  const groups = new Set<string>(assessment?.vulnerableGroups ?? []);

  if (
    lower.includes("child") ||
    lower.includes("school") ||
    lower.includes("बच्चे") ||
    lower.includes("બાળકો")
  ) {
    groups.add("Children & Students");
  }
  if (
    lower.includes("elderly") ||
    lower.includes("senior") ||
    lower.includes("बुजुर्ग") ||
    lower.includes("વૃદ્ધ")
  ) {
    groups.add("Elderly Residents");
  }
  if (
    lower.includes("family") ||
    lower.includes("families") ||
    lower.includes("परिवार") ||
    lower.includes("પરિવાર")
  ) {
    groups.add("Local Households");
  }
  if (groups.size === 0) {
    groups.add("Affected Community Members");
  }
  return Array.from(groups);
}

export function generateTimeBasedPlan(
  category: IncidentCategory,
  urgency: UrgencyLevel,
  language: DetectedLanguage,
  assessment?: DisasterAssessmentAnswers
): TimeBasedActionPlan {
  const isHi = language === "Hindi";
  const isGu = language === "Gujarati";
  const call112 =
    urgency === "Critical"
      ? isHi
        ? "तत्काल खतरा होने पर भारत के आपातकालीन नंबर 112 पर कॉल करें।"
        : isGu
          ? "તાત્કાલિક જીવલેણ જોખમ હોય તો ભારતના કટોકટી નંબર 112 પર કૉલ કરો."
          : "If anyone is in immediate danger, call India emergency number 112."
      : isHi
        ? "आवश्यकता पड़ने पर स्थानीय आपदा हेल्पलाइन या 112 से संपर्क करें।"
        : isGu
          ? "જરૂર જણાય તો સ્થાનિક કટોકટી હેલ્પલાઇન અથવા 112 નો સંપર્ક કરો."
          : "Keep local emergency helpline and 112 ready if symptoms or hazards worsen.";

  switch (category) {
    case "Heatwave":
      return {
        doNow: [
          isHi
            ? "व्यक्ति को तुरंत छायादार या ठंडे स्थान पर ले जाएं और ढीले कपड़े पहनाएं।"
            : isGu
              ? "વ્યક્તિને તાત્કાલિક છાંયડાવાળી અથવા ઠંડી જગ્યાએ લઈ જાઓ અને ઢીલા કપડાં પહેરાવો."
              : "Move affected individuals into shade or a cool indoor space immediately.",
          call112,
        ],
        doNot: [
          isHi
            ? "दोपहर के चरम समय में धूप में बाहर न निकलें और कैफीन/मीठे पेय से बचें।"
            : isGu
              ? "બપોરની તીવ્ર ગરમીમાં બહાર ન નીકળો અને કેફીનયુક્ત પીણાં ટાળો."
              : "Do NOT expose elderly or unwell people to direct sun or strenuous activity.",
          "Do NOT give fluids to someone who is unconscious or vomiting.",
        ],
        next10Minutes: [
          "Apply cool wet cloths to neck, armpits, and forehead; offer small sips of ORS or clean water if alert.",
          "Check for red-flag heatstroke signs: confusion, hot dry skin, or fainting.",
        ],
        next1Hour: [
          "Secure clean drinking water supply and fan/ventilation for vulnerable members.",
          "Identify nearest cooling center or primary health clinic if dizziness persists.",
        ],
        tonight: [
          "Keep sleeping areas ventilated and hydrate regularly before rest.",
          "Monitor elderly relatives through the night and follow IMD heatwave alerts.",
        ],
      };

    case "Cyclone":
      return {
        doNow: [
          isHi
            ? "मजबूत पक्की इमारत के अंदरूनी कमरे में रहें और खिड़कियों से दूर रहें।"
            : isGu
              ? "મજબૂત પાકા મકાનના અંદરના રૂમમાં રહો અને બારીઓથી દૂર રહો."
              : "Move indoors into a sturdy building away from windows, glass, and tin roofs.",
          call112,
        ],
        doNot: [
          "Do NOT go outside during the calm eye of the storm—winds can reverse suddenly.",
          "Do NOT shelter under trees, hoardings, or damaged power lines.",
        ],
        next10Minutes: [
          "Switch off main electrical supply and gas valves if flooding or roof damage begins.",
          "Keep emergency kit, torch, medicines, and dry documents in waterproof bags.",
        ],
        next1Hour: [
          "Locate the nearest designated cyclone shelter if your current structure is unsafe.",
          "Charge mobile phones and conserve battery for official alerts.",
        ],
        tonight: [
          "Stay inside until official authorities declare an all-clear.",
          "Avoid floodwater and downed cables after winds subside.",
        ],
      };

    case "Earthquake":
      return {
        doNow: [
          isHi
            ? "झटके आने पर झुकें, मजबूत मेज के नीचे छिपें और पकड़े रहें (Drop, Cover, Hold On)।"
            : isGu
              ? "ધ્રુજારી આવે ત્યારે નીચે નમો, મજબૂત ટેબલ નીચે ઢંકાઈ જાઓ અને પકડી રાખો (Drop, Cover, Hold On)."
              : "DROP to hands and knees, COVER head/neck under a sturdy table, and HOLD ON until shaking stops.",
          call112,
        ],
        doNot: [
          "Do NOT use elevators or run near glass windows and outer walls during shaking.",
          "Do NOT light matches or operate electrical switches if gas odor is present.",
        ],
        next10Minutes: [
          "Once shaking stops, evacuate damaged buildings calmly via stairs to an open area.",
          "Check for injuries; do not move seriously injured people unless structural collapse is imminent.",
        ],
        next1Hour: [
          "Expect aftershocks; stay clear of cracked walls, bridges, and power lines.",
          "Shut off gas/water mains if leaks are suspected.",
        ],
        tonight: [
          "Do not re-enter structurally damaged buildings until inspected by authorities.",
          "Keep shoes, flashlight, and drinking water accessible near your resting area.",
        ],
      };

    case "Flood":
      return {
        doNow: [
          isHi
            ? "बच्चों और परिवार को तुरंत ऊपरी मंजिल या ऊंचे सूखे स्थान पर ले जाएं।"
            : isGu
              ? "બાળકો અને પરિવારને તાત્કાલિક ઉપલા માળે અથવા ઊંચા સુરક્ષિત સ્થળે લઈ જાઓ."
              : "Move children and household members to upper floors or elevated dry ground immediately.",
          call112,
        ],
        doNot: [
          isHi
            ? "बाढ़ के बहते पानी में पैदल या वाहन से प्रवेश न करें।"
            : isGu
              ? "પૂરના વહેતા પાણીમાં ચાલીને કે વાહન લઈને પ્રવેશશો નહીં."
              : "Do NOT walk, swim, or drive through moving floodwater.",
          "Do NOT touch submerged electrical poles, wires, or wet breaker boxes.",
        ],
        next10Minutes: [
          "Share your exact landmark, headcount, and water depth with family or local coordinators.",
          "Turn off ground-floor power breakers only if dry and safe.",
        ],
        next1Hour: [
          "Pack essential medicines, clean drinking water, and documents in waterproof bags.",
          "Identify nearest elevated shelter and boat-evacuation access points.",
        ],
        tonight: [
          "Stay on elevated ground until official flood recession advisories are issued.",
          "Drink only boiled or sealed water to prevent waterborne illness.",
        ],
      };

    case "Unknown":
      return {
        doNow: [
          "Confirm whether anyone is in immediate physical danger; if yes, dial 112.",
          "Provide clarifying details: exact location, hazard type, and people affected.",
        ],
        doNot: [
          "Do NOT share unverified rumors or take unsafe actions without assessing surroundings.",
        ],
        next10Minutes: [
          "Verify landmarks and check on vulnerable people nearby.",
        ],
        next1Hour: [
          "Re-submit with clearer details so tailored resources can be matched.",
        ],
        tonight: [
          "Monitor official municipal and weather advisories.",
        ],
      };

    default:
      return {
        doNow: [
          `Assess immediate safety around the ${category.toLowerCase()} site and move to a clear perimeter.`,
          call112,
        ],
        doNot: [
          "Do NOT approach active hazards (fire, live wires, unstable structures, or fast traffic).",
        ],
        next10Minutes: [
          "Account for everyone present, prioritizing children, elderly, and injured persons.",
          ...(assessment?.lackedEssentials?.length
            ? [`Flag urgent supply needs: ${assessment.lackedEssentials.join(", ")}.`]
            : ["Confirm exact landmark for responders."]),
        ],
        next1Hour: [
          "Connect with nearest relevant support center or shelter from the matched directory.",
        ],
        tonight: [
          "Remain in a safe, verified location and keep communication devices charged.",
        ],
      };
  }
}

export function identifyRisks(
  text: string,
  category: IncidentCategory,
  language: DetectedLanguage
): IdentifiedRisk[] {
  const isHi = language === "Hindi";
  const isGu = language === "Gujarati";

  switch (category) {
    case "Flood":
      return [
        {
          id: "RSK-FL-1",
          title: isHi
            ? "जल स्तर में वृद्धि"
            : isGu
              ? "પાણીનું સ્તર વધવું"
              : "Rising Water Level",
          description:
            "Increasing water depth threatens ground-level spaces and safe egress.",
          severity: "Critical",
        },
        {
          id: "RSK-FL-2",
          title: "Blocked Road Accessibility",
          description:
            "Submerged routes restrict standard ambulance and vehicle access.",
          severity: "High",
        },
        {
          id: "RSK-FL-3",
          title: "Electrical & Drain Hazards",
          description:
            "Submerged junction boxes and open drains pose severe shock/drowning risk.",
          severity: "High",
        },
      ];
    case "Heatwave":
      return [
        {
          id: "RSK-HW-1",
          title: "Heatstroke & Dehydration",
          description:
            "Prolonged extreme heat poses severe risk to elderly, children, and outdoor workers.",
          severity: "Critical",
        },
        {
          id: "RSK-HW-2",
          title: "Potable Water Scarcity",
          description:
            "Lack of clean drinking water accelerates heat exhaustion.",
          severity: "High",
        },
      ];
    case "Cyclone":
      return [
        {
          id: "RSK-CY-1",
          title: "High-Velocity Wind & Debris",
          description:
            "Flying sheet metal, branches, and glass pose severe injury risks.",
          severity: "Critical",
        },
        {
          id: "RSK-CY-2",
          title: "Structural & Power Disruption",
          description:
            "Weak roofs and overhead power lines may fail during peak gusts.",
          severity: "High",
        },
      ];
    case "Earthquake":
      return [
        {
          id: "RSK-EQ-1",
          title: "Structural Collapse & Aftershocks",
          description:
            "Damaged walls, staircases, and facades remain unstable during aftershocks.",
          severity: "Critical",
        },
        {
          id: "RSK-EQ-2",
          title: "Utility Leaks & Falling Objects",
          description:
            "Ruptured gas lines and downed cables create secondary fire/shock hazards.",
          severity: "High",
        },
      ];
    case "Road Accident":
      return [
        {
          id: "RSK-RA-1",
          title: "Secondary Collision Risk",
          description:
            "Oncoming traffic near a blocked lane creates immediate secondary crash risk.",
          severity: "Critical",
        },
        {
          id: "RSK-RA-2",
          title: "Delayed Trauma Care",
          description:
            "Traffic congestion may delay emergency medical response.",
          severity: "High",
        },
      ];
    case "Medical Emergency":
      return [
        {
          id: "RSK-ME-1",
          title: "Rapid Clinical Deterioration",
          description:
            "Delayed stabilization or transport may worsen patient condition.",
          severity: "Critical",
        },
      ];
    case "Fire":
      return [
        {
          id: "RSK-FI-1",
          title: "Smoke Inhalation & Fire Spread",
          description:
            "Toxic smoke and heat can spread rapidly in enclosed spaces.",
          severity: "Critical",
        },
      ];
    case "Missing Person":
      return [
        {
          id: "RSK-MP-1",
          title: "Disorientation & Vulnerability",
          description:
            "Delayed coordination increases geographic dispersion.",
          severity: "High",
        },
      ];
    case "Food Shortage":
      return [
        {
          id: "RSK-FS-1",
          title: "Dehydration & Malnutrition Risk",
          description:
            "Extended lack of clean water and rations disproportionately impacts children and elders.",
          severity: "High",
        },
      ];
    case "Public Safety":
      return [
        {
          id: "RSK-PS-1",
          title: "Active Public Hazard",
          description:
            "Unsecured hazard perimeter puts pedestrians and commuters at risk.",
          severity: "High",
        },
      ];
    default:
      return [
        {
          id: "RSK-UN-1",
          title: "Insufficient Situation Details",
          description:
            "Additional context is needed before assigning specific hazard protocols.",
          severity: "Unknown",
        },
      ];
  }
}

export function generateActionPlan(
  category: IncidentCategory,
  urgency: UrgencyLevel,
  language: DetectedLanguage,
  assessment?: DisasterAssessmentAnswers
): ActionItem[] {
  const plan = generateTimeBasedPlan(category, urgency, language, assessment);
  const items: ActionItem[] = [];
  let priority = 1;

  for (const step of plan.doNow) {
    items.push({
      id: `ACT-${category.slice(0, 2).toUpperCase()}-${priority}`,
      priority,
      title: step,
      description: "Immediate priority action (DO NOW).",
      responsibleParty: "On-site Individuals / Coordinator",
      verificationStatus: "Preliminary AI Suggestion",
      completed: false,
    });
    priority++;
  }
  for (const step of plan.next10Minutes) {
    items.push({
      id: `ACT-${category.slice(0, 2).toUpperCase()}-${priority}`,
      priority,
      title: step,
      description: "Short-term stabilization step (NEXT 10 MINUTES).",
      responsibleParty: "Reporter / Local Support",
      verificationStatus: "Preliminary AI Suggestion",
      completed: false,
    });
    priority++;
  }
  return items;
}

export function haversineDistanceKm(
  lat1: number,
  lng1: number,
  lat2: number,
  lng2: number
): number {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return Number((R * c).toFixed(1));
}

export function matchResources(
  category: IncidentCategory,
  location: GeoLocation,
  resources: Resource[] = INITIAL_RESOURCES
): Resource[] {
  const scored = resources.map((res) => {
    let score = 40;
    if (res.supportedCategories.includes(category)) {
      score += 35;
    }
    const distanceKm = haversineDistanceKm(
      location.lat,
      location.lng,
      res.lat,
      res.lng
    );
    if (res.city.toLowerCase() === location.city.toLowerCase()) {
      score += 18;
    } else if (distanceKm < 150) {
      score += 10;
    }
    if (res.availability === "Available") score += 6;
    else if (res.availability === "Limited Capacity") score -= 4;
    else score -= 12;

    return {
      ...res,
      distanceKm,
      matchScore: Math.max(20, Math.min(99, score)),
    };
  });

  return scored
    .sort((a, b) => (b.matchScore ?? 0) - (a.matchScore ?? 0))
    .slice(0, 4);
}

export function buildSosMessage(
  category: IncidentCategory,
  urgency: UrgencyLevel,
  location: GeoLocation,
  description: string,
  language: DetectedLanguage
): string {
  const snippet = description.trim().slice(0, 140);
  if (language === "Hindi") {
    return `SOS [DEMO]: ${category} (${urgency}) | स्थान: ${location.label} | विवरण: ${snippet} | कृपया सहायता करें। (वास्तविक आपातकाल में 112 डायल करें)`;
  }
  if (language === "Gujarati") {
    return `SOS [DEMO]: ${category} (${urgency}) | સ્થળ: ${location.label} | વિગત: ${snippet} | કૃપા કરીને મદદ કરો. (વાસ્તવિક કટોકટીમાં 112 ડાયલ કરો)`;
  }
  return `SOS [DEMO]: ${category} (${urgency}) | Location: ${location.label} | Details: ${snippet} | Need assistance. (For real emergencies in India, dial 112.)`;
}
