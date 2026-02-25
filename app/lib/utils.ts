import { ROUTE_NAMES } from "./constants";
import { SurfaceBreakdown } from "./types";
import { ORSExtraInfo } from "./types/api";
import { UNPAVED_SURFACES, PAVED_SURFACES } from "./constants";

let nameIndex = 0;

export function getRouteName(): string {
  const name = ROUTE_NAMES[nameIndex % ROUTE_NAMES.length];
  nameIndex++;
  return name;
}

export function resetRouteNames(): void {
  nameIndex = 0;
}

export function generateId(): string {
  return Math.random().toString(36).substring(2, 10);
}

export function computeSurfaceBreakdown(
  surface?: ORSExtraInfo
): SurfaceBreakdown[] {
  if (!surface?.summary) {
    return [{ category: "unknown", percentage: 100 }];
  }

  let pavedPct = 0;
  let unpavedPct = 0;
  let unknownPct = 0;

  for (const s of surface.summary) {
    if (PAVED_SURFACES.has(s.value)) {
      pavedPct += s.amount;
    } else if (UNPAVED_SURFACES.has(s.value)) {
      unpavedPct += s.amount;
    } else {
      unknownPct += s.amount;
    }
  }

  const result: SurfaceBreakdown[] = [];
  if (pavedPct > 0) result.push({ category: "paved", percentage: Math.round(pavedPct) });
  if (unpavedPct > 0) result.push({ category: "unpaved", percentage: Math.round(unpavedPct) });
  if (unknownPct > 0) result.push({ category: "unknown", percentage: Math.round(unknownPct) });

  return result.length > 0 ? result : [{ category: "unknown", percentage: 100 }];
}

export function generateNotableFeatures(
  waterCount: number,
  greenSpaceCount: number,
  dogAmenityCount: number,
  unpavedPct: number,
  quietPct: number
): string[] {
  const features: string[] = [];

  if (waterCount > 0) {
    features.push(
      waterCount === 1 ? "Passes 1 water feature" : `Passes ${waterCount} water features`
    );
  }
  if (dogAmenityCount > 0) {
    features.push(
      dogAmenityCount === 1
        ? "Near 1 dog amenity"
        : `Near ${dogAmenityCount} dog amenities`
    );
  }
  if (unpavedPct >= 50) {
    features.push(`${Math.round(unpavedPct)}% natural surfaces`);
  }
  if (quietPct >= 70) {
    features.push(`${Math.round(quietPct)}% car-free paths`);
  }
  if (greenSpaceCount > 0) {
    features.push(
      greenSpaceCount === 1
        ? "Adjacent to green space"
        : `Adjacent to ${greenSpaceCount} green spaces`
    );
  }

  return features;
}
