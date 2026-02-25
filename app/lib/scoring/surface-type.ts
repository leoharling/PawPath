import { ORSExtraInfo } from "@/app/lib/types/api";
import { UNPAVED_SURFACES } from "@/app/lib/constants";

export function scoreSurfaceType(surface?: ORSExtraInfo): number {
  if (!surface?.summary) return 50;

  const unpavedPercent = surface.summary
    .filter((s) => UNPAVED_SURFACES.has(s.value))
    .reduce((sum, s) => sum + s.amount, 0);

  return Math.min(100, Math.max(0, Math.round(unpavedPercent)));
}
