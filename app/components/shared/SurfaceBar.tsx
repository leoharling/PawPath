import { SurfaceBreakdown } from "@/app/lib/types";

interface SurfaceBarProps {
  breakdown: SurfaceBreakdown[];
}

const colorMap: Record<string, string> = {
  paved: "bg-paw-neutral-400",
  unpaved: "bg-paw-green-400",
  unknown: "bg-paw-neutral-300",
};

const labelMap: Record<string, string> = {
  paved: "Paved",
  unpaved: "Natural",
  unknown: "Unknown",
};

export default function SurfaceBar({ breakdown }: SurfaceBarProps) {
  return (
    <div>
      <div className="flex h-2.5 w-full overflow-hidden rounded-full bg-paw-neutral-200">
        {breakdown.map((s) => (
          <div
            key={s.category}
            className={`${colorMap[s.category]} transition-all`}
            style={{ width: `${s.percentage}%` }}
          />
        ))}
      </div>
      <div className="mt-1 flex gap-3 text-xs text-paw-neutral-500">
        {breakdown.map((s) => (
          <span key={s.category} className="flex items-center gap-1">
            <span
              className={`inline-block h-2 w-2 rounded-full ${colorMap[s.category]}`}
            />
            {labelMap[s.category]} {s.percentage}%
          </span>
        ))}
      </div>
    </div>
  );
}
