export interface ORSDirectionsResponse {
  type: "FeatureCollection";
  features: Array<{
    type: "Feature";
    geometry: {
      type: "LineString";
      coordinates: [number, number][];
    };
    properties: {
      summary: {
        distance: number;
        duration: number;
      };
      extras?: {
        surface?: ORSExtraInfo;
        waycategory?: ORSExtraInfo;
        waytype?: ORSExtraInfo;
        green?: ORSExtraInfo;
        noise?: ORSExtraInfo;
      };
      segments: Array<{
        distance: number;
        duration: number;
        steps: Array<{
          distance: number;
          duration: number;
          type: number;
          instruction: string;
          name: string;
          way_points: [number, number];
        }>;
      }>;
    };
  }>;
}

export interface ORSExtraInfo {
  values: [number, number, number][];
  summary: Array<{
    value: number;
    distance: number;
    amount: number;
  }>;
}

export interface ORSIsochroneResponse {
  type: "FeatureCollection";
  features: Array<{
    type: "Feature";
    geometry: {
      type: "Polygon";
      coordinates: [number, number][][];
    };
    properties: {
      center: [number, number];
      value: number;
    };
  }>;
}

export interface OverpassResponse {
  elements: OverpassElement[];
}

export interface OverpassElement {
  type: "node" | "way" | "relation";
  id: number;
  lat?: number;
  lon?: number;
  tags?: Record<string, string>;
  center?: { lat: number; lon: number };
  bounds?: {
    minlat: number;
    minlon: number;
    maxlat: number;
    maxlon: number;
  };
}

export interface NominatimResult {
  place_id: number;
  display_name: string;
  lat: string;
  lon: string;
  type: string;
  importance: number;
}
