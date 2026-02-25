import PawIcon from "./PawIcon";
import { ScoreBreakdown } from "@/app/lib/types";

interface PawRatingProps {
  rating: number;
  composite?: number;
  breakdown?: ScoreBreakdown;
  size?: "sm" | "md" | "lg";
  showLabel?: boolean;
}

const sizeMap = { sm: "w-4 h-4", md: "w-5 h-5", lg: "w-6 h-6" };

export default function PawRating({
  rating,
  composite,
  breakdown,
  size = "md",
  showLabel = false,
}: PawRatingProps) {
  return (
    <div className="group relative flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <PawIcon
          key={i}
          className={`${sizeMap[size]} ${
            i <= rating ? "text-paw-green-500" : "text-paw-neutral-300"
          }`}
        />
      ))}
      {showLabel && composite !== undefined && (
        <span className="ml-1 text-sm text-paw-neutral-600">
          {composite}/100
        </span>
      )}
      {breakdown && (
        <div className="invisible group-hover:visible absolute bottom-full left-0 mb-2 w-48 rounded-lg bg-white p-3 shadow-lg ring-1 ring-paw-neutral-200 z-50">
          <p className="mb-2 text-xs font-semibold text-paw-neutral-700">
            Score Breakdown
          </p>
          <div className="space-y-1 text-xs text-paw-neutral-600">
            <ScoreRow label="Road Quietness" value={breakdown.roadQuietness} weight="30%" />
            <ScoreRow label="Surface Type" value={breakdown.surfaceType} weight="20%" />
            <ScoreRow label="Water Features" value={breakdown.waterFeatures} weight="15%" />
            <ScoreRow label="Green Space" value={breakdown.greenSpace} weight="20%" />
            <ScoreRow label="Dog Amenities" value={breakdown.dogAmenities} weight="15%" />
          </div>
        </div>
      )}
    </div>
  );
}

function ScoreRow({
  label,
  value,
  weight,
}: {
  label: string;
  value: number;
  weight: string;
}) {
  return (
    <div className="flex items-center justify-between">
      <span>
        {label} ({weight})
      </span>
      <div className="flex items-center gap-1">
        <div className="h-1.5 w-12 rounded-full bg-paw-neutral-200">
          <div
            className="h-1.5 rounded-full bg-paw-green-400"
            style={{ width: `${value}%` }}
          />
        </div>
        <span className="w-7 text-right">{value}</span>
      </div>
    </div>
  );
}
