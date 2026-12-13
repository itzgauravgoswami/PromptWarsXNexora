import type {
  IncidentCategory,
  IncidentStatus,
  ResourceCategory,
  UrgencyLevel,
} from "@/types";

export const APP_NAME = "LIFEBridge AI";
export const APP_TAGLINE =
  "From Crisis to Clarity. From Information to Action.";
export const DEMO_BANNER_TEXT =
  "DEMO ENVIRONMENT — Simulated AI analysis, fictional demo organizations, and sample crisis data. Not connected to live emergency dispatch.";

export const STORAGE_KEYS = {
  INCIDENTS: "lifebridge_incidents_v1",
  ANALYSES: "lifebridge_analyses_v1",
  REPORTS: "lifebridge_reports_v1",
  NOTIFICATIONS: "lifebridge_notifications_v1",
  PREFERENCES: "lifebridge_preferences_v1",
} as const;

export const DEMO_SCENARIO_TEXT =
  "Children are stuck near the school, roads are blocked and water levels are rising.";

export const DEMO_SCENARIO_HINDI =
  "स्कूल के पास पानी भर गया है और कुछ बच्चे अंदर फंसे हुए हैं। पानी का स्तर लगातार बढ़ रहा है।";

export const DEMO_SCENARIO_LOCATION = "Kurla West, Mumbai, Maharashtra";

export const INCIDENT_CATEGORIES: IncidentCategory[] = [
  "Flood",
  "Heatwave",
  "Cyclone",
  "Earthquake",
  "Road Accident",
  "Medical Emergency",
  "Missing Person",
  "Food Shortage",
  "Fire",
  "Public Safety",
  "Unknown",
];

export const URGENCY_LEVELS: UrgencyLevel[] = [
  "Critical",
  "High",
  "Medium",
  "Low",
  "Unknown",
];

export const INCIDENT_STATUSES: IncidentStatus[] = [
  "New",
  "Analyzing",
  "Action Required",
  "In Progress",
  "Resolved",
  "Archived",
];

export const RESOURCE_CATEGORIES: ResourceCategory[] = [
  "Emergency Medical",
  "Disaster Relief",
  "Shelter",
  "Food Distribution",
  "Rescue Support",
  "Missing Persons Support",
  "Public Safety",
];

export const URGENCY_STYLES: Record<
  UrgencyLevel,
  {
    bg: string;
    text: string;
    border: string;
    dot: string;
    hex: string;
    description: string;
  }
> = {
  Critical: {
    bg: "bg-red-50",
    text: "text-[#B42318]",
    border: "border-red-200",
    dot: "bg-[#DC4545]",
    hex: "#DC4545",
    description: "Immediate danger to life or serious ongoing threat.",
  },
  High: {
    bg: "bg-orange-50",
    text: "text-[#B54708]",
    border: "border-orange-200",
    dot: "bg-[#E78A36]",
    hex: "#E78A36",
    description: "Significant risk requiring urgent attention.",
  },
  Medium: {
    bg: "bg-amber-50",
    text: "text-[#946200]",
    border: "border-amber-200",
    dot: "bg-[#D4A43C]",
    hex: "#D4A43C",
    description: "Important situation requiring timely intervention.",
  },
  Low: {
    bg: "bg-emerald-50",
    text: "text-[#177253]",
    border: "border-emerald-200",
    dot: "bg-[#249B73]",
    hex: "#249B73",
    description: "Non-urgent report or informational situation.",
  },
  Unknown: {
    bg: "bg-slate-100",
    text: "text-slate-700",
    border: "border-slate-200",
    dot: "bg-slate-500",
    hex: "#667085",
    description: "Insufficient information to classify reliably.",
  },
};

export const STATUS_STYLES: Record<
  IncidentStatus,
  { bg: string; text: string; border: string }
> = {
  New: {
    bg: "bg-blue-50",
    text: "text-[#193B68]",
    border: "border-blue-200",
  },
  Analyzing: {
    bg: "bg-indigo-50",
    text: "text-indigo-700",
    border: "border-indigo-200",
  },
  "Action Required": {
    bg: "bg-orange-50",
    text: "text-[#B54708]",
    border: "border-orange-200",
  },
  "In Progress": {
    bg: "bg-teal-50",
    text: "text-[#0E746C]",
    border: "border-teal-200",
  },
  Resolved: {
    bg: "bg-emerald-50",
    text: "text-[#177253]",
    border: "border-emerald-200",
  },
  Archived: {
    bg: "bg-slate-100",
    text: "text-slate-600",
    border: "border-slate-200",
  },
};

export const CATEGORY_IMAGES: Record<IncidentCategory, string> = {
  Flood: "/images/flood-response.jpg",
  Heatwave: "/images/medical-response.jpg",
  Cyclone: "/images/flood-response.jpg",
  Earthquake: "/images/resource-center.jpg",
  "Road Accident": "/images/road-safety.jpg",
  "Medical Emergency": "/images/medical-response.jpg",
  "Missing Person": "/images/missing-person-support.jpg",
  "Food Shortage": "/images/community-support.jpg",
  Fire: "/images/fire-safety.svg",
  "Public Safety": "/images/resource-center.jpg",
  Unknown: "/images/empty-state.jpg",
};

export const MAX_UPLOAD_SIZE_BYTES = 5 * 1024 * 1024; // 5MB
export const ALLOWED_IMAGE_MIME_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
];
