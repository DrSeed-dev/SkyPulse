export type SkyMood = "idle" | "clear" | "cloud" | "fog" | "rain" | "snow" | "storm";

/** Groups WMO codes into a backdrop mood for the page shell. */
export function getSkyMood(code: number): SkyMood {
  if (code === 0 || code === 1) return "clear";
  if (code === 2 || code === 3) return "cloud";
  if (code === 45 || code === 48) return "fog";
  if (code >= 71 && code <= 77) return "snow";
  if (code >= 95) return "storm";
  if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82)) return "rain";
  return "cloud";
}
