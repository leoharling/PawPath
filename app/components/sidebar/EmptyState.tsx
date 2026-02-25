import PawIcon from "../shared/PawIcon";

interface EmptyStateProps {
  hasLocation: boolean;
}

export default function EmptyState({ hasLocation }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center px-4 py-8 text-center">
      <div className="mb-4 flex gap-1 text-paw-neutral-300">
        <PawIcon className="h-8 w-8" />
        <PawIcon className="h-8 w-8 -translate-y-2" />
        <PawIcon className="h-8 w-8" />
      </div>
      <h3 className="text-lg font-semibold text-paw-neutral-600">
        {hasLocation ? "Ready to explore!" : "Where are you?"}
      </h3>
      <p className="mt-2 text-sm text-paw-neutral-400">
        {hasLocation
          ? "Set your walk preferences and tap Generate Routes to find the best dog-walking paths near you."
          : "Allow location access or enter an address above to get started."}
      </p>
    </div>
  );
}
