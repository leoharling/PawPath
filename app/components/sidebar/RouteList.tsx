"use client";

import { GeneratedRoute } from "@/app/lib/types";
import RouteCard from "./RouteCard";

interface RouteListProps {
  routes: GeneratedRoute[];
  selectedRouteId: string | null;
  onRouteSelect: (id: string) => void;
}

export default function RouteList({
  routes,
  selectedRouteId,
  onRouteSelect,
}: RouteListProps) {
  return (
    <div className="space-y-2">
      <p className="text-sm font-medium text-paw-neutral-600">
        {routes.length} route{routes.length !== 1 ? "s" : ""} found
      </p>
      {routes.map((route) => (
        <RouteCard
          key={route.id}
          route={route}
          isSelected={route.id === selectedRouteId}
          onClick={() => onRouteSelect(route.id)}
        />
      ))}
    </div>
  );
}
