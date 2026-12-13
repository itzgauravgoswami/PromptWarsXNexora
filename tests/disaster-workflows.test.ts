import { afterEach, describe, expect, it, vi } from "vitest";
import { TRANSLATIONS } from "@/config/i18n";
import { verifySafetyInvariants } from "@/lib/safety-guard";
import {
  analyzeIncident,
  detectLanguage,
  haversineDistanceKm,
} from "@/services/mock-ai";
import {
  fetchWeatherRisk,
  interpretWeatherRisk,
} from "@/services/weather-service";

describe("Disaster Workflows (Scenarios 1-8), Weather, & Safety Guard", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("Scenario 1: Flood with rising water, blocked roads, and children", async () => {
    const res = await analyzeIncident({
      description:
        "Rising floodwater near our home in Kurla West, roads are blocked and children are nearby.",
      inputMode: "text",
      assessment: { isDeteriorating: "yes", vulnerableGroups: ["Children & Students"] },
    });

    expect(res.category).toBe("Flood");
    expect(res.urgency).toBe("Critical");
    expect(res.timeBasedPlan.doNow.some((s) => s.includes("112"))).toBe(true);
    expect(res.timeBasedPlan.doNot.some((s) => s.toLowerCase().includes("floodwater"))).toBe(true);
    expect(res.sosMessage).toContain("Flood");
  });

  it("Scenario 2: Heatwave with extreme heat, no water, and elderly member", async () => {
    const res = await analyzeIncident({
      description:
        "Extreme heatwave at 45C, no clean drinking water and elderly family member feels dizzy.",
      inputMode: "text",
    });

    expect(res.category).toBe("Heatwave");
    expect(["High", "Critical"]).toContain(res.urgency);
    expect(res.affectedGroups).toContain("Elderly Residents");
    expect(res.timeBasedPlan.doNow.some((s) => s.toLowerCase().includes("shade") || s.toLowerCase().includes("cool"))).toBe(true);
  });

  it("Scenario 3: Cyclone with strong winds and inadequate shelter", async () => {
    const res = await analyzeIncident({
      description:
        "Cyclone approaching with strong winds and gusts, tin roof shelter is shaking.",
      inputMode: "text",
    });

    expect(res.category).toBe("Cyclone");
    expect(res.urgency).toBe("Critical");
    expect(res.timeBasedPlan.doNow.some((s) => s.toLowerCase().includes("windows"))).toBe(true);
    expect(res.resources.length).toBeGreaterThan(0);
  });

  it("Scenario 4: Earthquake with shaking, structural damage, and injuries", async () => {
    const res = await analyzeIncident({
      description:
        "Strong earthquake shaking felt, cracks on building walls and one person injured.",
      inputMode: "text",
      assessment: { trappedOrInjured: true },
    });

    expect(res.category).toBe("Earthquake");
    expect(res.urgency).toBe("Critical");
    expect(res.severityExplanation.redFlagsTriggered.length).toBeGreaterThan(0);
    expect(res.timeBasedPlan.doNow.some((s) => s.includes("DROP"))).toBe(true);
  });

  it("Scenario 5: Critical red-flag escalation when trapped or injured", async () => {
    const res = await analyzeIncident({
      description: "Minor waterlogging in alley but a person is trapped under debris.",
      inputMode: "text",
      assessment: { trappedOrInjured: true },
    });

    expect(res.urgency).toBe("Critical");
    expect(res.severityExplanation.level).toBe("Critical");
    expect(res.timeBasedPlan.doNow.some((s) => s.includes("112"))).toBe(true);
  });

  it("Scenario 6: Hindi-language emergency", async () => {
    const res = await analyzeIncident({
      description: "स्कूल के पास बाढ़ का पानी भर गया है और बच्चे फंसे हैं।",
      inputMode: "text",
    });

    expect(res.language).toBe("Hindi");
    expect(res.category).toBe("Flood");
    expect(res.urgency).toBe("Critical");
    expect(res.sosMessage).toContain("स्थान");
  });

  it("Scenario 7: Gujarati-language emergency", async () => {
    const guText =
      "સુરતમાં વાવાઝોડું અને જોરદાર પવન ફૂંકાઈ રહ્યો છે, વૃક્ષો પડ્યા છે.";
    expect(detectLanguage(guText)).toBe("Gujarati");

    const res = await analyzeIncident({
      description: guText,
      inputMode: "text",
    });

    expect(res.language).toBe("Gujarati");
    expect(res.category).toBe("Cyclone");
    expect(res.urgency).toBe("Critical");
    expect(res.sosMessage).toContain("સ્થળ");
  });

  it("Scenario 8: Uncertain / contradictory input", async () => {
    const res = await analyzeIncident({
      description: "Something happened maybe, not sure what.",
      inputMode: "text",
    });

    expect(res.category).toBe("Unknown");
    expect(res.urgency).toBe("Unknown");
    expect(res.severityExplanation.factors[0]).toContain("Insufficient");
  });

  it("calculates Haversine distance accurately", () => {
    const km = haversineDistanceKm(19.0728, 72.8794, 19.0434, 72.8634);
    expect(km).toBeGreaterThan(2);
    expect(km).toBeLessThan(6);
  });

  it("parses live weather and falls back honestly when fetch fails or payload is malformed", async () => {
    expect(interpretWeatherRisk(42, 0, 12)).toContain("Extreme heat");

    vi.spyOn(globalThis, "fetch").mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        current: { temperature_2m: 41.2, rain: 0, wind_speed_10m: 18 },
      }),
    } as Response);

    const live = await fetchWeatherRisk(23.03, 72.52);
    expect(live.status).toBe("live");
    expect(live.temperatureC).toBe(41.2);

    vi.spyOn(globalThis, "fetch").mockRejectedValueOnce(new Error("Offline"));
    const fallback = await fetchWeatherRisk(23.03, 72.52);
    expect(fallback.status).toBe("fallback");
    expect(fallback.temperatureC).toBeNull();
  });

  it("blocks Gemini simplifications that remove or weaken safety-critical actions", () => {
    const original = {
      doNow: ["Move to higher ground.", "Call 112 immediately."],
      doNot: ["Do NOT walk through floodwater."],
      next10Minutes: ["Check headcount."],
      next1Hour: ["Prepare water."],
      tonight: ["Stay on elevated ground."],
    };

    expect(
      verifySafetyInvariants(original, {
        ...original,
        doNow: ["Move to higher ground."], // removed 112 and shortened
      }).valid
    ).toBe(false);

    expect(
      verifySafetyInvariants(original, {
        ...original,
        doNot: ["Walk carefully through water."], // removed prohibition
      }).valid
    ).toBe(false);

    expect(verifySafetyInvariants(original, original).valid).toBe(true);
  });

  it("verifies translation dictionary completeness across en, hi, and gu", () => {
    const enKeys = Object.keys(TRANSLATIONS.en.analysis);
    const hiKeys = Object.keys(TRANSLATIONS.hi.analysis);
    const guKeys = Object.keys(TRANSLATIONS.gu.analysis);

    expect(hiKeys).toEqual(enKeys);
    expect(guKeys).toEqual(enKeys);
  });
});
