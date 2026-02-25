"use client";

import { DRIVE_TIME_MIN, DRIVE_TIME_MAX } from "@/app/lib/constants";

interface DriveControlsProps {
  willingToDrive: boolean;
  driveTime: number;
  onToggle: (value: boolean) => void;
  onDriveTimeChange: (value: number) => void;
}

export default function DriveControls({
  willingToDrive,
  driveTime,
  onToggle,
  onDriveTimeChange,
}: DriveControlsProps) {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <label className="text-sm font-medium text-paw-neutral-700">
          Willing to drive?
        </label>
        <button
          type="button"
          role="switch"
          aria-checked={willingToDrive}
          onClick={() => onToggle(!willingToDrive)}
          className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
            willingToDrive ? "bg-paw-green-500" : "bg-paw-neutral-300"
          }`}
        >
          <span
            className={`inline-block h-4 w-4 rounded-full bg-white shadow-sm transition-transform ${
              willingToDrive ? "translate-x-6" : "translate-x-1"
            }`}
          />
        </button>
      </div>

      {willingToDrive && (
        <div className="animate-in slide-in-from-top-2">
          <label className="mb-1 block text-sm text-paw-neutral-600">
            Maximum drive time
          </label>
          <div className="flex items-center gap-3">
            <input
              type="range"
              min={DRIVE_TIME_MIN}
              max={DRIVE_TIME_MAX}
              step={5}
              value={driveTime}
              onChange={(e) => onDriveTimeChange(Number(e.target.value))}
              className="h-2 w-full cursor-pointer appearance-none rounded-full bg-paw-neutral-200 accent-paw-green-500"
            />
            <span className="min-w-[3.5rem] rounded-md bg-paw-brown-50 px-2 py-1 text-center text-sm font-semibold text-paw-brown-600">
              {driveTime} min
            </span>
          </div>
          <p className="mt-1 text-xs text-paw-neutral-400">
            We&apos;ll search for better starting points within this drive radius
          </p>
        </div>
      )}
    </div>
  );
}
