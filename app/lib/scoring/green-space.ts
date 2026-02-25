import { ORSExtraInfo } from "@/app/lib/types/api";

export function scoreGreenSpace(
  green?: ORSExtraInfo,
  greenSpaceCount: number = 0
): number {
  let greenScore = 50;

  if (green?.summary) {
    const weightedSum = green.summary.reduce(
      (sum, s) => sum + (s.value / 10) * s.amount,
      0
    );
    greenScore = Math.round(weightedSum);
  }

  const overpassBoost = Math.min(20, greenSpaceCount * 5);

  return Math.min(100, greenScore + overpassBoost);
}
