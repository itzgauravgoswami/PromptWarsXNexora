import { INITIAL_RESOURCES } from "@/data/mock-data";
import {
  buildSosMessage,
  classifyIncident,
  computeSeverity,
  detectLanguage,
  deterministicHash,
  extractAffectedGroups,
  extractLocation,
  generateActionPlan,
  generateTimeBasedPlan,
  haversineDistanceKm,
  identifyRisks,
  matchResources,
} from "@/services/disaster-engine";
import type {
  DetectedLanguage,
  GeoLocation,
  IncidentAnalysis,
  IncidentAnalysisProvider,
  IncidentCategory,
  IncidentInput,
  StructuredReport,
} from "@/types";

export {
  buildSosMessage,
  classifyIncident,
  computeSeverity,
  detectLanguage,
  deterministicHash,
  extractAffectedGroups,
  extractLocation,
  generateActionPlan,
  generateTimeBasedPlan,
  haversineDistanceKm,
  identifyRisks,
  matchResources,
};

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
    identifiedRisks: analysis.identifiedRisks.map(
      (r) => `${r.title}: ${r.description}`
    ),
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

function buildTitle(
  category: IncidentCategory,
  location: GeoLocation,
  language: DetectedLanguage
): string {
  if (language === "Hindi") {
    const hiTitles: Record<IncidentCategory, string> = {
      Flood: `${location.city} में जलभराव एवं बाढ़ चेतावनी`,
      Heatwave: `${location.city} में भीषण गर्मी एवं लू चेतावनी`,
      Cyclone: `${location.city} में चक्रवात एवं तेज हवा चेतावनी`,
      Earthquake: `${location.city} में भूकंप एवं संरचनात्मक चेतावनी`,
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

  if (language === "Gujarati") {
    const guTitles: Record<IncidentCategory, string> = {
      Flood: `${location.city} માં પૂર અને પાણી ભરાવાની ચેતવણી`,
      Heatwave: `${location.city} માં તીવ્ર ગરમી અને લૂ ચેતવણી`,
      Cyclone: `${location.city} માં વાવાઝોડા અને તેજ પવનની ચેતવણી`,
      Earthquake: `${location.city} માં ધરતીકંપ અને સુરક્ષા ચેતવણી`,
      "Road Accident": `${location.city} માં માર્ગ અકસ્માત અહેવાલ`,
      "Medical Emergency": `${location.city} માં તબીબી કટોકટી`,
      "Missing Person": `${location.city} માં ગુમ વ્યક્તિની માહિતી`,
      "Food Shortage": `${location.city} માં ખોરાક અને પાણીની અછત`,
      Fire: `${location.city} માં આગ અને ધુમાડાની ચેતવણી`,
      "Public Safety": `${location.city} માં જાહેર સુરક્ષા જોખમ`,
      Unknown: `${location.city} માંથી અસ્પષ્ટ પરિસ્થિતિ અહેવાલ`,
    };
    return guTitles[category];
  }

  const enTitles: Record<IncidentCategory, string> = {
    Flood: `Flood & Waterlogging Alert — ${location.city}`,
    Heatwave: `Extreme Heatwave & Hydration Alert — ${location.city}`,
    Cyclone: `Cyclone & High Wind Safety Alert — ${location.city}`,
    Earthquake: `Earthquake & Structural Safety Alert — ${location.city}`,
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
  const { category, urgency: baseUrgency, confidence } =
    classifyIncident(cleanText);
  const severityExplanation = computeSeverity(
    cleanText,
    category,
    baseUrgency,
    input.assessment
  );
  const urgency = severityExplanation.level;
  const location = extractLocation(
    cleanText,
    input.locationText,
    input.coordinates
  );
  const affectedGroups = extractAffectedGroups(cleanText, input.assessment);
  const identifiedRisks = identifyRisks(cleanText, category, language);
  const timeBasedPlan = generateTimeBasedPlan(
    category,
    urgency,
    language,
    input.assessment
  );
  const recommendedActions = generateActionPlan(
    category,
    urgency,
    language,
    input.assessment
  );
  const resources = matchResources(category, location, INITIAL_RESOURCES);
  const sosMessage = buildSosMessage(
    category,
    urgency,
    location,
    cleanText,
    language
  );

  const hash = deterministicHash(
    `${cleanText}|${location.label}|${input.inputMode}`
  );
  const incidentId = `INC-DEMO-${hash}`;

  const summary =
    language === "Hindi"
      ? `सिम्युलेटेड AI विश्लेषण ने इस रिपोर्ट को "${category}" श्रेणी (${urgency} प्राथमिकता) में वर्गीकृत किया है। स्थान: ${location.label}।`
      : language === "Gujarati"
        ? `સિમ્યુલેટેડ AI વિશ્લેષણે આ અહેવાલને "${category}" શ્રેણી (${urgency} પ્રાથમિકતા) માં વર્ગીકૃત કર્યો છે. સ્થળ: ${location.label}.`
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
    immediateActions: timeBasedPlan.doNow,
    recommendedActions,
    timeBasedPlan,
    severityExplanation,
    sosMessage,
    resources,
    verificationNotes:
      "AI-generated insights are preliminary. For life-threatening emergencies in India, call 112. Verify critical information with authorized emergency services before taking action.",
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
