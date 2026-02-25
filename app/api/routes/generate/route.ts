import { NextRequest, NextResponse } from "next/server";
import {
  GenerateRoutesRequest,
  GenerateRoutesResponse,
  GeneratedRoute,
} from "@/app/lib/types";
import {
  getIsochrone,
  getDirectionsRoundTrip,
} from "@/app/lib/api/openrouteservice";
import { findDogFriendlyAreas } from "@/app/lib/api/overpass";
import { scoreRoute, RouteExtras } from "@/app/lib/scoring/scorer";
import {
  minutesToMeters,
  ROUTES_PER_START,
  MAX_CANDIDATE_ZONES,
  TOP_ROUTES_RETURNED,
  ROUTE_COLORS,
  UNPAVED_SURFACES,
} from "@/app/lib/constants";
import {
  getRouteName,
  resetRouteNames,
  generateId,
  computeSurfaceBreakdown,
  generateNotableFeatures,
} from "@/app/lib/utils";
import { QUIET_WAYTYPES } from "@/app/lib/constants";

export async function POST(
  request: NextRequest
): Promise<NextResponse<GenerateRoutesResponse>> {
  try {
    const body: GenerateRoutesRequest = await request.json();

    if (!body.startLocation || !body.walkDurationMinutes) {
      return NextResponse.json(
        { routes: [], error: "Missing required fields" },
        { status: 400 }
      );
    }

    const walkDistanceMeters = minutesToMeters(body.walkDurationMinutes);
    resetRouteNames();

    let startingPoints: {
      lat: number;
      lng: number;
      driveTime: number | null;
    }[] = [];

    if (!body.willingToDrive) {
      startingPoints = [{ ...body.startLocation, driveTime: null }];
    } else {
      try {
        const isochrone = await getIsochrone(
          body.startLocation,
          body.maxDriveTimeMinutes * 60
        );
        const candidateZones = await findDogFriendlyAreas(isochrone);
        startingPoints = [
          { ...body.startLocation, driveTime: null },
          ...candidateZones
            .slice(0, MAX_CANDIDATE_ZONES - 1)
            .map((zone) => ({
              lat: zone.lat,
              lng: zone.lng,
              driveTime: zone.estimatedDriveMinutes,
            })),
        ];
      } catch (err) {
        console.warn("Isochrone/candidate search failed, using user location:", err);
        startingPoints = [{ ...body.startLocation, driveTime: null }];
      }
    }

    const allRoutes: GeneratedRoute[] = [];

    for (const start of startingPoints) {
      for (let seed = 1; seed <= ROUTES_PER_START; seed++) {
        try {
          const orsResponse = await getDirectionsRoundTrip(
            { lat: start.lat, lng: start.lng },
            walkDistanceMeters,
            seed
          );

          const feature = orsResponse.features[0];
          if (!feature) continue;

          const coordinates = feature.geometry
            .coordinates as [number, number][];
          const extras: RouteExtras = feature.properties.extras || {};
          const summary = feature.properties.summary;

          const { score, waterCount, greenSpaceCount, dogAmenityCount } =
            await scoreRoute(coordinates, extras);

          const surfaceBreakdown = computeSurfaceBreakdown(extras.surface);

          const unpavedPct = extras.surface?.summary
            ?.filter((s) => UNPAVED_SURFACES.has(s.value))
            .reduce((sum, s) => sum + s.amount, 0) ?? 0;

          const quietPct = extras.waytype?.summary
            ?.filter((s) => QUIET_WAYTYPES.has(s.value))
            .reduce((sum, s) => sum + s.amount, 0) ?? 0;

          const notableFeatures = generateNotableFeatures(
            waterCount,
            greenSpaceCount,
            dogAmenityCount,
            unpavedPct,
            quietPct
          );

          allRoutes.push({
            id: generateId(),
            name: getRouteName(),
            coordinates,
            distanceKm: Math.round((summary.distance / 1000) * 10) / 10,
            walkTimeMinutes: Math.round(summary.duration / 60),
            driveTimeMinutes: start.driveTime,
            driveStartLocation:
              start.driveTime !== null
                ? { lat: start.lat, lng: start.lng }
                : null,
            score,
            surfaceBreakdown,
            notableFeatures,
            color: "",
          });
        } catch (err) {
          console.warn(`Route generation failed for seed ${seed}:`, err);
          continue;
        }
      }
    }

    allRoutes.sort((a, b) => b.score.composite - a.score.composite);
    const topRoutes = allRoutes.slice(0, TOP_ROUTES_RETURNED);

    topRoutes.forEach((route, i) => {
      route.color = ROUTE_COLORS[i % ROUTE_COLORS.length];
    });

    return NextResponse.json({ routes: topRoutes });
  } catch (error) {
    console.error("Route generation failed:", error);
    return NextResponse.json(
      { routes: [], error: "Failed to generate routes. Please try again." },
      { status: 500 }
    );
  }
}
