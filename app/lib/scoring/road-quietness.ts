import { ORSExtraInfo } from "@/app/lib/types/api";
import { QUIET_WAYTYPES } from "@/app/lib/constants";

export function scoreRoadQuietness(
  waytype?: ORSExtraInfo,
  _waycategory?: ORSExtraInfo
): number {
  if (!waytype?.summary) return 50;

  const quietPercent = waytype.summary
    .filter((s) => QUIET_WAYTYPES.has(s.value))
    .reduce((sum, s) => sum + s.amount, 0);

  return Math.min(100, Math.max(0, Math.round(quietPercent)));
}
