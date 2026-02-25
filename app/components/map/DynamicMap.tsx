"use client";

import { useEffect } from "react";
import { MapContainer, TileLayer, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import "leaflet-defaulticon-compatibility/dist/leaflet-defaulticon-compatibility.css";
import "leaflet-defaulticon-compatibility";
import { LatLng, GeneratedRoute } from "@/app/lib/types";
import UserMarker from "./UserMarker";
import RoutePolyline from "./RoutePolyline";

interface DynamicMapProps {
  userLocation: LatLng | null;
  routes: GeneratedRoute[];
  selectedRouteId: string | null;
  onRouteSelect: (id: string) => void;
}

function MapController({ userLocation }: { userLocation: LatLng | null }) {
  const map = useMap();

  useEffect(() => {
    if (userLocation) {
      map.setView([userLocation.lat, userLocation.lng], 14);
    }
  }, [map, userLocation]);

  return null;
}

function FitRoutes({
  routes,
  selectedRouteId,
}: {
  routes: GeneratedRoute[];
  selectedRouteId: string | null;
}) {
  const map = useMap();

  useEffect(() => {
    const route = selectedRouteId
      ? routes.find((r) => r.id === selectedRouteId)
      : null;

    if (route && route.coordinates.length > 0) {
      const bounds = route.coordinates.map(
        ([lng, lat]) => [lat, lng] as [number, number]
      );
      map.fitBounds(bounds, { padding: [40, 40] });
    } else if (routes.length > 0) {
      const allCoords = routes.flatMap((r) =>
        r.coordinates.map(([lng, lat]) => [lat, lng] as [number, number])
      );
      if (allCoords.length > 0) {
        map.fitBounds(allCoords, { padding: [40, 40] });
      }
    }
  }, [map, routes, selectedRouteId]);

  return null;
}

export default function DynamicMap({
  userLocation,
  routes,
  selectedRouteId,
  onRouteSelect,
}: DynamicMapProps) {
  const defaultCenter: [number, number] = userLocation
    ? [userLocation.lat, userLocation.lng]
    : [51.505, -0.09];

  return (
    <MapContainer
      center={defaultCenter}
      zoom={14}
      className="h-full w-full"
      zoomControl={true}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {routes.length === 0 && <MapController userLocation={userLocation} />}
      <FitRoutes routes={routes} selectedRouteId={selectedRouteId} />
      {userLocation && <UserMarker position={userLocation} />}
      {routes.map((route) => (
        <RoutePolyline
          key={route.id}
          route={route}
          isSelected={route.id === selectedRouteId}
          onSelect={() => onRouteSelect(route.id)}
        />
      ))}
    </MapContainer>
  );
}
