export function scoreWaterFeatures(waterFeatureCount: number): number {
  return Math.min(100, waterFeatureCount * 20);
}
