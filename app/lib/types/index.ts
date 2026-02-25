export interface LatLng {
  lat: number;
  lng: number;
}

export interface RoutePreferences {
  startLocation: LatLng;
  walkDurationMinutes: number;
  willingToDrive: boolean;
  maxDriveTimeMinutes: number;
}

export interface ScoreBreakdown {
  roadQuietness: number;
  surfaceType: number;
  waterFeatures: number;
  greenSpace: number;
  dogAmenities: number;
}

export interface RouteScore {
  composite: number;
  pawRating: number;
  breakdown: ScoreBreakdown;
}

export type SurfaceCategory = "paved" | "unpaved" | "unknown";

export interface SurfaceBreakdown {
  category: SurfaceCategory;
  percentage: number;
}

export interface GeneratedRoute {
  id: string;
  name: string;
  coordinates: [number, number][];
  distanceKm: number;
  walkTimeMinutes: number;
  driveTimeMinutes: number | null;
  driveStartLocation: LatLng | null;
  score: RouteScore;
  surfaceBreakdown: SurfaceBreakdown[];
  notableFeatures: string[];
  color: string;
}

export interface GenerateRoutesRequest {
  startLocation: LatLng;
  walkDurationMinutes: number;
  willingToDrive: boolean;
  maxDriveTimeMinutes: number;
}

export interface GenerateRoutesResponse {
  routes: GeneratedRoute[];
  error?: string;
}

export interface GeocodeResponse {
  results: {
    displayName: string;
    lat: number;
    lng: number;
  }[];
  error?: string;
}

export type AppPhase = "idle" | "loading" | "results" | "error";

export interface AppState {
  phase: AppPhase;
  userLocation: LatLng | null;
  locationSource: "gps" | "manual" | null;
  walkDuration: number;
  willingToDrive: boolean;
  maxDriveTime: number;
  routes: GeneratedRoute[];
  selectedRouteId: string | null;
  errorMessage: string | null;
}
