import { RouteScore, ScoreBreakdown } from "@/app/lib/types";
import { SCORE_WEIGHTS } from "@/app/lib/constants";
import { scoreRoadQuietness } from "./road-quietness";
import { scoreSurfaceType } from "./surface-type";
import { scoreWaterFeatures } from "./water-features";
import { scoreGreenSpace } from "./green-space";
import { scoreDogAmenities } from "./dog-amenities";
import { queryRoutePOIs } from "@/app/lib/api/overpass";
import { ORSExtraInfo } from "@/app/lib/types/api";

export interface RouteExtras {
  surface?: ORSExtraInfo;
  waycategory?: ORSExtraInfo;
  waytype?: ORSExtraInfo;
  green?: ORSExtraInfo;
  noise?: ORSExtraInfo;
}

export async function scoreRoute(
  coordinates: [number, number][],
  extras: RouteExtras
): Promise<{
  score: RouteScore;
  waterCount: number;
  greenSpaceCount: number;
  dogAmenityCount: number;
}> {
  let poiData = {
    waterFeatures: [] as { type: string }[],
    dogAmenities: [] as { type: string }[],
    greenSpaces: [] as { type: string }[],
  };

  try {
    poiData = await queryRoutePOIs(coordinates);
  } catch (err) {
    console.warn("POI query failed for route scoring, using defaults:", err);
  }

  const breakdown: ScoreBreakdown = {
    roadQuietness: scoreRoadQuietness(extras.waytype, extras.waycategory),
    surfaceType: scoreSurfaceType(extras.surface),
    waterFeatures: scoreWaterFeatures(poiData.waterFeatures.length),
    greenSpace: scoreGreenSpace(extras.green, poiData.greenSpaces.length),
    dogAmenities: scoreDogAmenities(poiData.dogAmenities.length),
  };

  const composite =
    breakdown.roadQuietness * SCORE_WEIGHTS.roadQuietness +
    breakdown.surfaceType * SCORE_WEIGHTS.surfaceType +
    breakdown.waterFeatures * SCORE_WEIGHTS.waterFeatures +
    breakdown.greenSpace * SCORE_WEIGHTS.greenSpace +
    breakdown.dogAmenities * SCORE_WEIGHTS.dogAmenities;

  const pawRating = Math.max(1, Math.min(5, Math.round(composite / 20)));

  return {
    score: { composite: Math.round(composite), pawRating, breakdown },
    waterCount: poiData.waterFeatures.length,
    greenSpaceCount: poiData.greenSpaces.length,
    dogAmenityCount: poiData.dogAmenities.length,
  };
}
