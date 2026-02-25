"use client";

import { Polyline, Tooltip } from "react-leaflet";
import { GeneratedRoute } from "@/app/lib/types";

interface RoutePolylineProps {
  route: GeneratedRoute;
  isSelected: boolean;
  onSelect: () => void;
}

export default function RoutePolyline({
  route,
  isSelected,
  onSelect,
}: RoutePolylineProps) {
  const positions = route.coordinates.map(
    ([lng, lat]) => [lat, lng] as [number, number]
  );

  return (
    <Polyline
      positions={positions}
      pathOptions={{
        color: route.color,
        weight: isSelected ? 6 : 4,
        opacity: isSelected ? 1.0 : 0.6,
      }}
      eventHandlers={{
        click: onSelect,
      }}
    >
      <Tooltip sticky>
        {route.name} — {route.score.pawRating} paws
      </Tooltip>
    </Polyline>
  );
}
