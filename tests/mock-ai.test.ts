import { describe, expect, it } from "vitest";
import {
  DEMO_SCENARIO_HINDI,
  DEMO_SCENARIO_TEXT,
} from "@/config/constants";
import { INITIAL_RESOURCES } from "@/data/mock-data";
import {
  MockIncidentAnalysisProvider,
  analyzeIncident,
  classifyIncident,
  detectLanguage,
  extractLocation,
  generateActionPlan,
  generateStructuredReport,
  identifyRisks,
  matchResources,
} from "@/services/mock-ai";

describe("Integration Scenarios (Tests 1-7) & Mock AI Engine", () => {
  it("TEST 1: English Flood Emergency", async () => {
    const first = await analyzeIncident({
      description: DEMO_SCENARIO_TEXT,
      inputMode: "text",
      locationText: "Kurla West, Mumbai, Maharashtra",
    });
    const second = await analyzeIncident({
      description: DEMO_SCENARIO_TEXT,
      inputMode: "text",
      locationText: "Kurla West, Mumbai, Maharashtra",
    });

    expect(first.category).toBe("Flood");
    expect(first.urgency).toBe("Critical");
    expect(first.language).toBe("English");
    expect(first.incidentId).toBe(second.incidentId);
    expect(first.affectedGroups).toContain("Children & Students");
    expect(first.identifiedRisks.some((r) => r.title.includes("Rising Water"))).toBe(true);
    expect(first.identifiedRisks.some((r) => r.title.includes("Blocked Road"))).toBe(true);
    expect(first.resources.length).toBeGreaterThan(0);

    const report = generateStructuredReport(first);
    expect(report.category).toBe("Flood");
    expect(report.urgency).toBe("Critical");
  });

  it("TEST 2: Hindi Flood Emergency", async () => {
    expect(detectLanguage(DEMO_SCENARIO_HINDI)).toBe("Hindi");

    const analysis = await analyzeIncident({
      description: DEMO_SCENARIO_HINDI,
      inputMode: "text",
    });

    expect(analysis.language).toBe("Hindi");
    expect(analysis.category).toBe("Flood");
    expect(analysis.urgency).toBe("Critical");
    expect(analysis.recommendedActions.length).toBeGreaterThanOrEqual(3);
  });

  it("TEST 3: Road Accident", async () => {
    const analysis = await analyzeIncident({
      description:
        "Two vehicles collided on the main road. One person appears injured and traffic is blocked.",
      inputMode: "text",
    });

    expect(analysis.category).toBe("Road Accident");
    expect(["High", "Critical"]).toContain(analysis.urgency);
    expect(
      analysis.identifiedRisks.some((r) =>
        r.title.toLowerCase().includes("collision")
      )
    ).toBe(true);
    expect(analysis.recommendedActions.length).toBeGreaterThanOrEqual(2);
  });

  it("TEST 4: Medical Emergency", async () => {
    const analysis = await analyzeIncident({
      description:
        "An elderly person is unconscious and needs urgent medical attention.",
      inputMode: "text",
    });

    expect(analysis.category).toBe("Medical Emergency");
    expect(["High", "Critical"]).toContain(analysis.urgency);
    expect(analysis.affectedGroups).toContain("Elderly Residents");
    expect(
      analysis.recommendedActions.some((a) =>
        a.title.toLowerCase().includes("medical")
      )
    ).toBe(true);
  });

  it("TEST 5: Missing Person", async () => {
    const analysis = await analyzeIncident({
      description:
        "A child has been missing since morning near the community park.",
      inputMode: "text",
    });

    expect(analysis.category).toBe("Missing Person");
    expect(["High", "Medium"]).toContain(analysis.urgency);
    expect(analysis.affectedGroups).toContain("Children & Students");
    expect(analysis.location.label).toContain("Not Specified");
  });

  it("TEST 6: Food Shortage", async () => {
    const analysis = await analyzeIncident({
      description:
        "Several families in the village have run out of food supplies after heavy rainfall.",
      inputMode: "text",
    });

    expect(analysis.category).toBe("Food Shortage");
    expect(analysis.affectedGroups).toContain("Local Households");
    expect(analysis.resources.some((r) => r.category === "Food Distribution")).toBe(true);
  });

  it("TEST 7: Unknown Input", async () => {
    const analysis = await analyzeIncident({
      description: "Hello, I need some information.",
      inputMode: "text",
    });

    expect(analysis.category).toBe("Unknown");
    expect(analysis.urgency).toBe("Unknown");
    expect(
      analysis.recommendedActions.some((a) =>
        a.title.toLowerCase().includes("clarifying")
      )
    ).toBe(true);
  });

  it("handles Fire, Public Safety, Mixed-language, and Edge Cases", async () => {
    expect(classifyIncident("Warehouse fire and heavy smoke").category).toBe("Fire");
    expect(
      classifyIncident("Live electric power line with sparks near bus stop")
        .category
    ).toBe("Public Safety");

    expect(
      detectLanguage("Main road par भारी जलभराव और पानी भर गया है।")
    ).toBe("Mixed");

    expect(classifyIncident("").category).toBe("Unknown");
    expect(classifyIncident("!@#$%^&*()_+").category).toBe("Unknown");

    const loc = extractLocation("No city mentioned here");
    expect(loc.city).toBe("Unspecified");

    const emptyRes = matchResources("Flood", loc, []);
    expect(emptyRes).toEqual([]);

    const risks = identifyRisks("आग और धुआं", "Fire", "Hindi");
    expect(risks.length).toBeGreaterThan(0);

    const actions = generateActionPlan("Fire", "Critical", "English");
    expect(actions.length).toBeGreaterThan(0);

    const provider = new MockIncidentAnalysisProvider();
    const res = await provider.analyze({
      description: DEMO_SCENARIO_TEXT,
      inputMode: "text",
    });
    expect(res.category).toBe("Flood");
    expect(
      matchResources("Flood", res.location, INITIAL_RESOURCES).length
    ).toBeGreaterThan(0);
  });
});
