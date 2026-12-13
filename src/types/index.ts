export type IncidentCategory =
  | "Flood"
  | "Road Accident"
  | "Medical Emergency"
  | "Missing Person"
  | "Food Shortage"
  | "Fire"
  | "Public Safety"
  | "Unknown";

export type UrgencyLevel = "Critical" | "High" | "Medium" | "Low" | "Unknown";

export type IncidentStatus =
  | "New"
  | "Analyzing"
  | "Action Required"
  | "In Progress"
  | "Resolved"
  | "Archived";

export type LanguageCode = "en" | "hi";

export type InputMode = "text" | "image" | "voice" | "screenshot";

export type ResourceCategory =
  | "Emergency Medical"
  | "Disaster Relief"
  | "Shelter"
  | "Food Distribution"
  | "Rescue Support"
  | "Missing Persons Support"
  | "Public Safety";

export interface GeoLocation {
  label: string;
  city: string;
  state: string;
  lat: number;
  lng: number;
}

export interface IncidentInput {
  description: string;
  inputMode: InputMode;
  locationText?: string;
  coordinates?: { lat: number; lng: number };
  imageNames?: string[];
  audioDurationSeconds?: number;
  screenshotSource?: string;
}

export interface IdentifiedRisk {
  id: string;
  title: string;
  description: string;
  severity: UrgencyLevel;
}

export interface ActionItem {
  id: string;
  priority: number;
  title: string;
  description: string;
  responsibleParty: string;
  verificationStatus: "Preliminary AI Suggestion" | "Human Verified";
  completed: boolean;
}

export interface Resource {
  id: string;
  name: string;
  category: ResourceCategory;
  description: string;
  location: string;
  city: string;
  lat: number;
  lng: number;
  servicesOffered: string[];
  availability: "Available" | "Limited Capacity" | "Standby";
  verificationLabel: "Fictional Demo Organization";
  contactPhone: string;
  contactEmail: string;
  supportedCategories: IncidentCategory[];
  image: string;
  matchScore?: number;
}

export interface IncidentAnalysis {
  incidentId: string;
  category: IncidentCategory;
  title: string;
  summary: string;
  originalDescription: string;
  language: "English" | "Hindi" | "Mixed";
  urgency: UrgencyLevel;
  confidence: number;
  location: GeoLocation;
  affectedGroups: string[];
  identifiedRisks: IdentifiedRisk[];
  immediateActions: string[];
  recommendedActions: ActionItem[];
  resources: Resource[];
  verificationNotes: string;
  isVerified: boolean;
  reviewerNotes: string;
  generatedAt: string;
}

export interface Incident {
  id: string;
  title: string;
  description: string;
  category: IncidentCategory;
  urgency: UrgencyLevel;
  status: IncidentStatus;
  location: GeoLocation;
  reportedAt: string;
  inputMode: InputMode;
  language: "English" | "Hindi" | "Mixed";
  affectedPeopleCount?: number;
  reviewerNotes: string;
  isVerified: boolean;
  analysisId?: string;
}

export interface StructuredReport {
  id: string;
  incidentId: string;
  title: string;
  summary: string;
  category: IncidentCategory;
  urgency: UrgencyLevel;
  location: string;
  affectedPeople: string[];
  identifiedRisks: string[];
  recommendedActions: string[];
  suggestedResources: string[];
  verificationNotes: string;
  generatedAt: string;
  savedAt: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  urgency: UrgencyLevel;
  timestamp: string;
  read: boolean;
  incidentId?: string;
}

export interface UserPreferences {
  language: LanguageCode;
  theme: "light" | "high-contrast";
  reducedMotion: boolean;
  notificationsEnabled: boolean;
  criticalAlertsOnly: boolean;
  compactTables: boolean;
  demoUserName: string;
  demoUserRole: string;
}

export interface TrendDataPoint {
  date: string;
  total: number;
  critical: number;
  resolved: number;
}

export interface CategoryDistributionPoint {
  category: string;
  count: number;
  color: string;
}

export interface IncidentAnalysisProvider {
  analyze(input: IncidentInput): Promise<IncidentAnalysis>;
}
