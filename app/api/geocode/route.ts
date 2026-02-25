import { NextRequest, NextResponse } from "next/server";
import { GeocodeResponse } from "@/app/lib/types";
import { geocodeAddress } from "@/app/lib/api/nominatim";

export async function GET(
  request: NextRequest
): Promise<NextResponse<GeocodeResponse>> {
  const query = request.nextUrl.searchParams.get("q");
  if (!query || query.length < 2) {
    return NextResponse.json(
      { results: [], error: "Query too short" },
      { status: 400 }
    );
  }

  try {
    const results = await geocodeAddress(query);
    return NextResponse.json({ results });
  } catch {
    return NextResponse.json(
      { results: [], error: "Geocoding failed" },
      { status: 500 }
    );
  }
}
