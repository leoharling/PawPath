import {
  OverpassResponse,
  OverpassElement,
  ORSIsochroneResponse,
} from "@/app/lib/types/api";
import { OVERPASS_URL, POI_SEARCH_RADIUS } from "@/app/lib/constants";
import * as turf from "@turf/turf";

async function overpassQuery(query: string): Promise<OverpassResponse> {
  const res = await fetch(OVERPASS_URL, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: `data=${encodeURIComponent(query)}`,
  });
  if (!res.ok) {
    throw new Error(`Overpass query failed (${res.status})`);
  }
  return res.json() as Promise<OverpassResponse>;
}

export async function findDogFriendlyAreas(
  isochrone: ORSIsochroneResponse
): Promise<{ lat: number; lng: number; estimatedDriveMinutes: number }[]> {
  const polygon = isochrone.features[0]?.geometry.coordinates[0];
  if (!polygon || polygon.length === 0) return [];

  const lats = polygon.map((c) => c[1]);
  const lngs = polygon.map((c) => c[0]);
  const bbox = `${Math.min(...lats)},${Math.min(...lngs)},${Math.max(...lats)},${Math.max(...lngs)}`;

  const query = `
    [out:json][timeout:25];
    (
      way["leisure"="park"](${bbox});
      way["leisure"="dog_park"](${bbox});
      way["landuse"="forest"](${bbox});
      way["landuse"="grass"](${bbox});
      way["leisure"="nature_reserve"](${bbox});
      relation["leisure"="park"](${bbox});
      relation["landuse"="forest"](${bbox});
    );
    out center;
  `;

  const result = await overpassQuery(query);

  const isoTurfPoly = turf.polygon([polygon.map((c) => [c[0], c[1]])]);
  const candidates = result.elements
    .filter((el) => {
      const center =
        el.center || (el.lat && el.lon ? { lat: el.lat, lon: el.lon } : null);
      if (!center) return false;
      const point = turf.point([center.lon, center.lat]);
      return turf.booleanPointInPolygon(point, isoTurfPoly);
    })
    .map((el) => {
      const center = el.center || { lat: el.lat!, lon: el.lon! };
      return {
        lat: center.lat,
        lng: center.lon,
        estimatedDriveMinutes: 0,
        tags: el.tags || {},
      };
    });

  const scored = candidates.map((c) => ({
    ...c,
    priority:
      c.tags["leisure"] === "dog_park"
        ? 3
        : c.tags["leisure"] === "park"
          ? 2
          : 1,
  }));
  scored.sort((a, b) => b.priority - a.priority);

  const isoRange = isochrone.features[0]?.properties.value || 600;
  const isoCenter = isochrone.features[0]?.properties.center;
  if (isoCenter) {
    const maxDist = turf.distance(
      turf.point([isoCenter[0], isoCenter[1]]),
      turf.point(polygon[0]),
      { units: "kilometers" }
    );
    for (const c of scored) {
      const dist = turf.distance(
        turf.point([isoCenter[0], isoCenter[1]]),
        turf.point([c.lng, c.lat]),
        { units: "kilometers" }
      );
      c.estimatedDriveMinutes = Math.round(
        (dist / Math.max(maxDist, 0.1)) * (isoRange / 60)
      );
    }
  }

  return scored.slice(0, 5).map(({ tags: _tags, priority: _priority, ...rest }) => rest);
}

export async function queryRoutePOIs(
  routeCoordinates: [number, number][]
): Promise<{
  waterFeatures: OverpassElement[];
  dogAmenities: OverpassElement[];
  greenSpaces: OverpassElement[];
}> {
  if (routeCoordinates.length < 2) {
    return { waterFeatures: [], dogAmenities: [], greenSpaces: [] };
  }

  const line = turf.lineString(routeCoordinates);
  const buffer = turf.buffer(line, POI_SEARCH_RADIUS / 1000, {
    units: "kilometers",
  });
  if (!buffer) {
    return { waterFeatures: [], dogAmenities: [], greenSpaces: [] };
  }

  const polyCoords = buffer.geometry.coordinates[0];
  const polyString = polyCoords.map((c) => `${c[1]} ${c[0]}`).join(" ");

  const query = `
    [out:json][timeout:25];
    (
      node["natural"="water"](poly:"${polyString}");
      way["natural"="water"](poly:"${polyString}");
      way["waterway"](poly:"${polyString}");
      node["leisure"="dog_park"](poly:"${polyString}");
      way["leisure"="dog_park"](poly:"${polyString}");
      node["amenity"="waste_basket"](poly:"${polyString}");
      node["vending"="excrement_bags"](poly:"${polyString}");
      way["leisure"="park"](poly:"${polyString}");
      way["landuse"="forest"](poly:"${polyString}");
      way["landuse"="grass"](poly:"${polyString}");
      way["natural"="wood"](poly:"${polyString}");
      relation["leisure"="park"](poly:"${polyString}");
    );
    out center;
  `;

  const result = await overpassQuery(query);

  const waterFeatures: OverpassElement[] = [];
  const dogAmenities: OverpassElement[] = [];
  const greenSpaces: OverpassElement[] = [];

  for (const el of result.elements) {
    const tags = el.tags || {};
    if (tags.natural === "water" || tags.waterway) {
      waterFeatures.push(el);
    }
    if (
      tags.leisure === "dog_park" ||
      tags.amenity === "waste_basket" ||
      tags.vending === "excrement_bags"
    ) {
      dogAmenities.push(el);
    }
    if (
      tags.leisure === "park" ||
      tags.landuse === "forest" ||
      tags.landuse === "grass" ||
      tags.natural === "wood"
    ) {
      greenSpaces.push(el);
    }
  }

  return { waterFeatures, dogAmenities, greenSpaces };
}
