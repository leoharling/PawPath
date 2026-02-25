import { NominatimResult } from "@/app/lib/types/api";
import { NOMINATIM_URL } from "@/app/lib/constants";

export async function geocodeAddress(
  query: string
): Promise<{ displayName: string; lat: number; lng: number }[]> {
  const params = new URLSearchParams({
    q: query,
    format: "json",
    limit: "5",
    addressdetails: "1",
  });

  const res = await fetch(`${NOMINATIM_URL}?${params}`, {
    headers: {
      "User-Agent": "PawPath/1.0 (dog-walking-route-planner)",
    },
  });

  if (!res.ok) {
    throw new Error(`Nominatim failed (${res.status})`);
  }

  const data: NominatimResult[] = await res.json();

  return data.map((item) => ({
    displayName: item.display_name,
    lat: parseFloat(item.lat),
    lng: parseFloat(item.lon),
  }));
}
