"use client";

import { LatLng, GeneratedRoute, AppPhase } from "@/app/lib/types";
import AddressInput from "./AddressInput";
import WalkControls from "./WalkControls";
import DriveControls from "./DriveControls";
import GenerateButton from "./GenerateButton";
import RouteList from "./RouteList";
import RouteDetailCard from "./RouteDetailCard";
import EmptyState from "./EmptyState";
import LoadingPaws from "../shared/LoadingPaws";
import PawIcon from "../shared/PawIcon";

interface SidebarProps {
  phase: AppPhase;
  userLocation: LatLng | null;
  walkDuration: number;
  willingToDrive: boolean;
  maxDriveTime: number;
  routes: GeneratedRoute[];
  selectedRouteId: string | null;
  errorMessage: string | null;
  onLocationSelect: (location: LatLng, source: "manual") => void;
  onWalkDurationChange: (value: number) => void;
  onDriveToggle: (value: boolean) => void;
  onDriveTimeChange: (value: number) => void;
  onGenerate: () => void;
  onRouteSelect: (id: string) => void;
  onRouteDeselect: () => void;
}

export default function Sidebar({
  phase,
  userLocation,
  walkDuration,
  willingToDrive,
  maxDriveTime,
  routes,
  selectedRouteId,
  errorMessage,
  onLocationSelect,
  onWalkDurationChange,
  onDriveToggle,
  onDriveTimeChange,
  onGenerate,
  onRouteSelect,
  onRouteDeselect,
}: SidebarProps) {
  const selectedRoute = routes.find((r) => r.id === selectedRouteId);
  const isLoading = phase === "loading";

  return (
    <div className="flex h-full flex-col overflow-hidden bg-background">
      {/* Header */}
      <div className="flex items-center gap-2 border-b border-paw-neutral-200 px-5 py-4">
        <PawIcon className="h-7 w-7 text-paw-green-500" />
        <h1 className="text-xl font-bold text-paw-green-700">PawPath</h1>
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto px-5 py-4">
        <div className="space-y-5">
          <AddressInput
            onLocationSelect={onLocationSelect}
            currentLocation={userLocation}
          />

          <WalkControls
            duration={walkDuration}
            onChange={onWalkDurationChange}
          />

          <DriveControls
            willingToDrive={willingToDrive}
            driveTime={maxDriveTime}
            onToggle={onDriveToggle}
            onDriveTimeChange={onDriveTimeChange}
          />

          <GenerateButton
            onClick={onGenerate}
            disabled={!userLocation}
            loading={isLoading}
          />

          {errorMessage && (
            <div className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
              {errorMessage}
            </div>
          )}

          {isLoading && <LoadingPaws />}

          {phase === "results" && selectedRoute && (
            <RouteDetailCard
              route={selectedRoute}
              onClose={onRouteDeselect}
            />
          )}

          {phase === "results" && routes.length > 0 && (
            <RouteList
              routes={routes}
              selectedRouteId={selectedRouteId}
              onRouteSelect={onRouteSelect}
            />
          )}

          {phase === "idle" && <EmptyState hasLocation={!!userLocation} />}

          {phase === "results" && routes.length === 0 && (
            <div className="py-8 text-center">
              <p className="text-sm text-paw-neutral-500">
                No routes found for this area. Try adjusting the walk duration or
                enabling driving to search a wider area.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
