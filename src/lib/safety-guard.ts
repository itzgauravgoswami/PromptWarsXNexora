import type { TimeBasedActionPlan } from "@/types";

const SAFETY_NEGATIVE_MARKERS = ["do not", "don't", "avoid", "never", "न करें", "ન કરો"];

export interface SafetyInvariantResult {
  valid: boolean;
  reason?: string;
}

/**
 * Ensures an optional LLM wording-simplification response never removes,
 * shortens below safety count, or flips negative safety-critical instructions.
 */
export function verifySafetyInvariants(
  original: TimeBasedActionPlan,
  candidate: TimeBasedActionPlan
): SafetyInvariantResult {
  if (candidate.doNow.length < original.doNow.length) {
    return {
      valid: false,
      reason: "Candidate omitted one or more DO NOW safety actions.",
    };
  }
  if (candidate.doNot.length < original.doNot.length) {
    return {
      valid: false,
      reason: "Candidate omitted one or more DO NOT safety warnings.",
    };
  }

  for (const item of candidate.doNot) {
    const lower = item.toLowerCase();
    const preservesProhibition = SAFETY_NEGATIVE_MARKERS.some((marker) =>
      lower.includes(marker)
    );
    if (!preservesProhibition) {
      return {
        valid: false,
        reason: "Candidate weakened a DO NOT prohibition.",
      };
    }
  }

  const origHas112 = original.doNow.some((s) => s.includes("112"));
  const candHas112 = candidate.doNow.some((s) => s.includes("112"));
  if (origHas112 && !candHas112) {
    return {
      valid: false,
      reason: "Candidate removed emergency 112 escalation guidance.",
    };
  }

  return { valid: true };
}
