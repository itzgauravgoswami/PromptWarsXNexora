import { z } from "zod";
import type { WeatherRiskInfo } from "@/types";

const openMeteoSchema = z.object({
  current: z.object({
    temperature_2m: z.number(),
    rain: z.number(),
    wind_speed_10m: z.number(),
  }),
});

export function interpretWeatherRisk(
  tempC: number,
  rainMm: number,
  windKmh: number
): string {
  const risks: string[] = [];
  if (tempC >= 40) risks.push("Extreme heat risk (>=40°C)");
  else if (tempC >= 35) risks.push("Elevated heat advisory");
  if (rainMm >= 10) risks.push("Heavy rainfall / waterlogging risk");
  else if (rainMm > 0) risks.push("Active rain observed");
  if (windKmh >= 45) risks.push("High wind hazard (>=45 km/h)");

  return risks.length > 0
    ? risks.join(" • ")
    : "No severe weather thresholds exceeded right now.";
}

export async function fetchWeatherRisk(
  lat: number,
  lng: number
): Promise<WeatherRiskInfo> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 4500);

  try {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${encodeURIComponent(
      String(lat)
    )}&longitude=${encodeURIComponent(
      String(lng)
    )}&current=temperature_2m,rain,wind_speed_10m`;

    const response = await fetch(url, {
      signal: controller.signal,
      cache: "no-store",
    });
    if (!response.ok) {
      throw new Error(`Weather API status ${response.status}`);
    }
    const raw: unknown = await response.json();
    const parsed = openMeteoSchema.safeParse(raw);
    if (!parsed.success) {
      throw new Error("Malformed weather API payload");
    }

    const { temperature_2m, rain, wind_speed_10m } = parsed.data.current;
    return {
      status: "live",
      temperatureC: temperature_2m,
      rainMm: rain,
      windKmh: wind_speed_10m,
      riskSummary: interpretWeatherRisk(temperature_2m, rain, wind_speed_10m),
      fetchedAt: new Date().toISOString(),
    };
  } catch {
    return {
      status: "fallback",
      temperatureC: null,
      rainMm: null,
      windKmh: null,
      riskSummary:
        "Live weather service unavailable (offline or blocked). Rely on local visual conditions and official IMD bulletins.",
    };
  } finally {
    clearTimeout(timeout);
  }
}
