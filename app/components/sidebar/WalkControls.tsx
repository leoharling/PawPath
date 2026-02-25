"use client";

import {
  WALK_DURATION_MIN,
  WALK_DURATION_MAX,
} from "@/app/lib/constants";

interface WalkControlsProps {
  duration: number;
  onChange: (value: number) => void;
}

export default function WalkControls({ duration, onChange }: WalkControlsProps) {
  return (
    <div>
      <label className="mb-1 block text-sm font-medium text-paw-neutral-700">
        Walk Duration
      </label>
      <div className="flex items-center gap-3">
        <input
          type="range"
          min={WALK_DURATION_MIN}
          max={WALK_DURATION_MAX}
          step={5}
          value={duration}
          onChange={(e) => onChange(Number(e.target.value))}
          className="h-2 w-full cursor-pointer appearance-none rounded-full bg-paw-neutral-200 accent-paw-green-500"
        />
        <span className="min-w-[3.5rem] rounded-md bg-paw-green-50 px-2 py-1 text-center text-sm font-semibold text-paw-green-700">
          {duration} min
        </span>
      </div>
      <p className="mt-1 text-xs text-paw-neutral-400">
        ~{((duration / 60) * 4.5).toFixed(1)} km at average pace
      </p>
    </div>
  );
}
