import { LatLng } from "@/app/lib/types";
import {
  ORSDirectionsResponse,
  ORSIsochroneResponse,
} from "@/app/lib/types/api";
import { ORS_BASE_URL } from "@/app/lib/constants";

const API_KEY = process.env.OPENROUTESERVICE_API_KEY!;

async function orsPost<T>(path: string, body: object): Promise<T> {
  const res = await fetch(`${ORS_BASE_URL}${path}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: API_KEY,
    },
    body: JSON.stringify(body),
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`ORS ${path} failed (${res.status}): ${text}`);
  }
  return res.json() as Promise<T>;
}

export async function getDirectionsRoundTrip(
  start: LatLng,
  lengthMeters: number,
  seed: number
): Promise<ORSDirectionsResponse> {
  return orsPost<ORSDirectionsResponse>(
    "/directions/foot-walking/geojson",
    {
      coordinates: [[start.lng, start.lat]],
      options: {
        round_trip: {
          length: Math.round(lengthMeters),
          points: 5 + (seed % 4),
          seed: seed,
        },
      },
      extra_info: ["surface", "waycategory", "waytype", "green", "noise"],
      instructions: false,
      geometry_simplify: false,
    }
  );
}

export async function getIsochrone(
  center: LatLng,
  rangeSeconds: number
): Promise<ORSIsochroneResponse> {
  return orsPost<ORSIsochroneResponse>("/isochrones/driving-car", {
    locations: [[center.lng, center.lat]],
    range: [rangeSeconds],
    range_type: "time",
  });
}
