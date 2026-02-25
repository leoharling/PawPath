"use client";

import { GeneratedRoute } from "@/app/lib/types";
import PawRating from "../shared/PawRating";

interface RouteCardProps {
  route: GeneratedRoute;
  isSelected: boolean;
  onClick: () => void;
}

export default function RouteCard({
  route,
  isSelected,
  onClick,
}: RouteCardProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`w-full rounded-xl border-2 p-3 text-left transition-all ${
        isSelected
          ? "border-paw-green-400 bg-paw-green-50 shadow-md"
          : "border-paw-neutral-200 bg-white hover:border-paw-green-200 hover:shadow-sm"
      }`}
    >
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-2">
          <div
            className="h-3 w-3 rounded-full"
            style={{ backgroundColor: route.color }}
          />
          <h3 className="font-semibold text-paw-neutral-700">{route.name}</h3>
        </div>
        <PawRating rating={route.score.pawRating} size="sm" />
      </div>

      <div className="mt-2 flex gap-4 text-xs text-paw-neutral-500">
        <span>{route.distanceKm} km</span>
        <span>{route.walkTimeMinutes} min walk</span>
        {route.driveTimeMinutes !== null && (
          <span>{route.driveTimeMinutes} min drive</span>
        )}
      </div>

      {route.notableFeatures.length > 0 && (
        <div className="mt-2 flex flex-wrap gap-1">
          {route.notableFeatures.slice(0, 2).map((f, i) => (
            <span
              key={i}
              className="rounded-full bg-paw-green-100 px-2 py-0.5 text-xs text-paw-green-700"
            >
              {f}
            </span>
          ))}
        </div>
      )}
    </button>
  );
}
