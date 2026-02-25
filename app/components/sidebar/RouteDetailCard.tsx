"use client";

import { GeneratedRoute } from "@/app/lib/types";
import PawRating from "../shared/PawRating";
import SurfaceBar from "../shared/SurfaceBar";

interface RouteDetailCardProps {
  route: GeneratedRoute;
  onClose: () => void;
}

export default function RouteDetailCard({
  route,
  onClose,
}: RouteDetailCardProps) {
  return (
    <div className="rounded-xl border-2 border-paw-green-400 bg-white p-4 shadow-lg">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-2">
          <div
            className="h-4 w-4 rounded-full"
            style={{ backgroundColor: route.color }}
          />
          <h3 className="text-lg font-bold text-paw-neutral-700">
            {route.name}
          </h3>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="rounded-full p-1 text-paw-neutral-400 hover:bg-paw-neutral-100 hover:text-paw-neutral-600"
        >
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      <div className="mt-3">
        <PawRating
          rating={route.score.pawRating}
          composite={route.score.composite}
          breakdown={route.score.breakdown}
          size="lg"
          showLabel
        />
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3">
        <Stat label="Distance" value={`${route.distanceKm} km`} />
        <Stat label="Walk Time" value={`${route.walkTimeMinutes} min`} />
        {route.driveTimeMinutes !== null && (
          <Stat label="Drive Time" value={`${route.driveTimeMinutes} min`} />
        )}
      </div>

      <div className="mt-4">
        <p className="mb-2 text-sm font-medium text-paw-neutral-600">
          Surface Breakdown
        </p>
        <SurfaceBar breakdown={route.surfaceBreakdown} />
      </div>

      {route.notableFeatures.length > 0 && (
        <div className="mt-4">
          <p className="mb-2 text-sm font-medium text-paw-neutral-600">
            Highlights
          </p>
          <div className="flex flex-wrap gap-1.5">
            {route.notableFeatures.map((f, i) => (
              <span
                key={i}
                className="rounded-full bg-paw-green-100 px-2.5 py-1 text-xs font-medium text-paw-green-700"
              >
                {f}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg bg-paw-neutral-50 px-3 py-2">
      <p className="text-xs text-paw-neutral-400">{label}</p>
      <p className="text-sm font-semibold text-paw-neutral-700">{value}</p>
    </div>
  );
}
