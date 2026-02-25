export const WALKING_SPEED_KMH = 4.5;

export const minutesToKm = (minutes: number): number =>
  (minutes / 60) * WALKING_SPEED_KMH;

export const minutesToMeters = (minutes: number): number =>
  minutesToKm(minutes) * 1000;

export const ROUTES_PER_START = 4;
export const MAX_CANDIDATE_ZONES = 4;
export const TOP_ROUTES_RETURNED = 5;

export const ROUTE_COLORS = [
  "#388E3C",
  "#1976D2",
  "#E64A19",
  "#7B1FA2",
  "#FBC02D",
];

export const SCORE_WEIGHTS = {
  roadQuietness: 0.3,
  surfaceType: 0.2,
  waterFeatures: 0.15,
  greenSpace: 0.2,
  dogAmenities: 0.15,
} as const;

export const POI_SEARCH_RADIUS = 100;

export const WALK_DURATION_MIN = 10;
export const WALK_DURATION_MAX = 120;
export const WALK_DURATION_DEFAULT = 30;
export const DRIVE_TIME_MIN = 5;
export const DRIVE_TIME_MAX = 30;
export const DRIVE_TIME_DEFAULT = 10;

export const ORS_BASE_URL = "https://api.openrouteservice.org/v2";
export const OVERPASS_URL = "https://overpass-api.de/api/interpreter";
export const NOMINATIM_URL = "https://nominatim.openstreetmap.org/search";

export const ORS_SURFACE_CODES: Record<number, string> = {
  0: "Unknown",
  1: "Paved",
  2: "Unpaved",
  3: "Asphalt",
  4: "Concrete",
  5: "Cobblestone",
  6: "Metal",
  7: "Wood",
  8: "Compacted Gravel",
  9: "Fine Gravel",
  10: "Gravel",
  11: "Dirt",
  12: "Ground",
  13: "Ice",
  14: "Paving Stones",
  15: "Sand",
  16: "Woodchips",
  17: "Grass",
  18: "Grass Paver",
};

export const UNPAVED_SURFACES = new Set([2, 8, 9, 10, 11, 12, 15, 16, 17, 18]);
export const PAVED_SURFACES = new Set([1, 3, 4, 5, 6, 7, 14]);

export const QUIET_WAYTYPES = new Set([4, 5, 6, 7]);

export const ROUTE_NAMES = [
  "Riverside Loop",
  "Forest Trail",
  "Meadow Circuit",
  "Parkside Path",
  "Lakeside Walk",
  "Woodland Wander",
  "Creek Crossing",
  "Hillside Hike",
  "Garden Route",
  "Trail Blazer",
  "Greenway Loop",
  "Nature Circuit",
  "Pond Explorer",
  "Canopy Walk",
  "Valley Path",
  "Fern Trail",
  "Willow Way",
  "Birch Loop",
  "Mossy Lane",
  "Sunlit Path",
];
