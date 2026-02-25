"use client";

import { CircleMarker, Tooltip } from "react-leaflet";
import { LatLng } from "@/app/lib/types";

interface UserMarkerProps {
  position: LatLng;
}

export default function UserMarker({ position }: UserMarkerProps) {
  return (
    <>
      {/* Outer pulse ring */}
      <CircleMarker
        center={[position.lat, position.lng]}
        radius={20}
        pathOptions={{
          color: "#388E3C",
          fillColor: "#388E3C",
          fillOpacity: 0.1,
          weight: 1,
          opacity: 0.3,
        }}
      />
      {/* Inner solid dot */}
      <CircleMarker
        center={[position.lat, position.lng]}
        radius={8}
        pathOptions={{
          color: "#fff",
          fillColor: "#388E3C",
          fillOpacity: 1,
          weight: 3,
        }}
      >
        <Tooltip>Your location</Tooltip>
      </CircleMarker>
    </>
  );
}
