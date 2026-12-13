import { NextResponse } from "next/server";
import { z } from "zod";
import { verifySafetyInvariants } from "@/lib/safety-guard";

const planSchema = z.object({
  doNow: z.array(z.string().min(3).max(400)).min(1),
  doNot: z.array(z.string().min(3).max(400)).min(1),
  next10Minutes: z.array(z.string().min(3).max(400)).min(1),
  next1Hour: z.array(z.string().min(3).max(400)).min(1),
  tonight: z.array(z.string().min(3).max(400)).min(1),
});

const requestSchema = z.object({
  plan: planSchema,
  language: z.enum(["en", "hi", "gu"]).default("en"),
});

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON payload" },
      { status: 400 }
    );
  }

  const parsed = requestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid plan payload" },
      { status: 400 }
    );
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return NextResponse.json({
      usedGemini: false,
      plan: parsed.data.plan,
      note: "Running in deterministic safety mode (no server GEMINI_API_KEY configured).",
    });
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 5000);

  try {
    const prompt = [
      "Rewrite the following emergency action plan in simpler, calmer, clearer wording without removing, weakening, or contradicting any safety instruction or emergency number (112).",
      "Return ONLY valid JSON matching the exact keys: doNow, doNot, next10Minutes, next1Hour, tonight.",
      `Target language: ${parsed.data.language}`,
      JSON.stringify(parsed.data.plan),
    ].join("\n");

    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(
        apiKey
      )}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: { responseMimeType: "application/json" },
        }),
        signal: controller.signal,
      }
    );

    if (!res.ok) {
      throw new Error(`Gemini status ${res.status}`);
    }

    const raw = (await res.json()) as {
      candidates?: Array<{
        content?: { parts?: Array<{ text?: string }> };
      }>;
    };
    const text = raw.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!text) {
      throw new Error("Empty Gemini response");
    }

    const candidateParsed = planSchema.safeParse(JSON.parse(text));
    if (!candidateParsed.success) {
      throw new Error("Invalid Gemini JSON schema");
    }

    const guard = verifySafetyInvariants(
      parsed.data.plan,
      candidateParsed.data
    );
    if (!guard.valid) {
      return NextResponse.json({
        usedGemini: false,
        plan: parsed.data.plan,
        note: `Deterministic safety fallback preserved original plan (${guard.reason}).`,
      });
    }

    return NextResponse.json({
      usedGemini: true,
      plan: candidateParsed.data,
      note: "Wording simplified with safety invariants verified.",
    });
  } catch {
    return NextResponse.json({
      usedGemini: false,
      plan: parsed.data.plan,
      note: "Gemini unavailable; deterministic safety plan preserved.",
    });
  } finally {
    clearTimeout(timeout);
  }
}
