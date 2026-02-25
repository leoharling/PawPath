"use client";

import { useReducer, useCallback, useEffect } from "react";
import { AppState, AppPhase, GeneratedRoute, LatLng } from "@/app/lib/types";
import {
  WALK_DURATION_DEFAULT,
  DRIVE_TIME_DEFAULT,
} from "@/app/lib/constants";
import { useGeolocation } from "@/app/hooks/useGeolocation";
import { useRouteGeneration } from "@/app/hooks/useRouteGeneration";
import { useIsMobile } from "@/app/hooks/useMediaQuery";
import MapWrapper from "@/app/components/map/MapWrapper";
import Sidebar from "@/app/components/sidebar/Sidebar";
import BottomSheet from "@/app/components/mobile/BottomSheet";
import AddressInput from "@/app/components/sidebar/AddressInput";
import WalkControls from "@/app/components/sidebar/WalkControls";
import DriveControls from "@/app/components/sidebar/DriveControls";
import GenerateButton from "@/app/components/sidebar/GenerateButton";
import RouteList from "@/app/components/sidebar/RouteList";
import RouteDetailCard from "@/app/components/sidebar/RouteDetailCard";
import EmptyState from "@/app/components/sidebar/EmptyState";
import LoadingPaws from "@/app/components/shared/LoadingPaws";
import PawIcon from "@/app/components/shared/PawIcon";

type AppAction =
  | {
      type: "SET_LOCATION";
      payload: { location: LatLng; source: "gps" | "manual" };
    }
  | { type: "SET_WALK_DURATION"; payload: number }
  | { type: "SET_DRIVE_ENABLED"; payload: boolean }
  | { type: "SET_DRIVE_TIME"; payload: number }
  | { type: "START_GENERATION" }
  | { type: "GENERATION_SUCCESS"; payload: GeneratedRoute[] }
  | { type: "GENERATION_ERROR"; payload: string }
  | { type: "SELECT_ROUTE"; payload: string | null }
  | { type: "SET_PHASE"; payload: AppPhase };

const initialState: AppState = {
  phase: "idle",
  userLocation: null,
  locationSource: null,
  walkDuration: WALK_DURATION_DEFAULT,
  willingToDrive: false,
  maxDriveTime: DRIVE_TIME_DEFAULT,
  routes: [],
  selectedRouteId: null,
  errorMessage: null,
};

function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case "SET_LOCATION":
      return {
        ...state,
        userLocation: action.payload.location,
        locationSource: action.payload.source,
      };
    case "SET_WALK_DURATION":
      return { ...state, walkDuration: action.payload };
    case "SET_DRIVE_ENABLED":
      return { ...state, willingToDrive: action.payload };
    case "SET_DRIVE_TIME":
      return { ...state, maxDriveTime: action.payload };
    case "START_GENERATION":
      return {
        ...state,
        phase: "loading",
        routes: [],
        selectedRouteId: null,
        errorMessage: null,
      };
    case "GENERATION_SUCCESS":
      return { ...state, phase: "results", routes: action.payload };
    case "GENERATION_ERROR":
      return {
        ...state,
        phase: "error",
        errorMessage: action.payload,
      };
    case "SELECT_ROUTE":
      return { ...state, selectedRouteId: action.payload };
    case "SET_PHASE":
      return { ...state, phase: action.payload };
    default:
      return state;
  }
}

export default function HomePage() {
  const [state, dispatch] = useReducer(appReducer, initialState);
  const geo = useGeolocation();
  const { routes, loading, error, generate } = useRouteGeneration();
  const isMobile = useIsMobile();

  // Sync geolocation result
  useEffect(() => {
    if (geo.location && !state.userLocation) {
      dispatch({
        type: "SET_LOCATION",
        payload: { location: geo.location, source: "gps" },
      });
    }
  }, [geo.location, state.userLocation]);

  // Sync route generation results
  useEffect(() => {
    if (routes.length > 0) {
      dispatch({ type: "GENERATION_SUCCESS", payload: routes });
    }
  }, [routes]);

  useEffect(() => {
    if (error) {
      dispatch({ type: "GENERATION_ERROR", payload: error });
    }
  }, [error]);

  useEffect(() => {
    if (loading) {
      dispatch({ type: "START_GENERATION" });
    }
  }, [loading]);

  const handleGenerate = useCallback(() => {
    if (!state.userLocation) return;
    generate({
      startLocation: state.userLocation,
      walkDurationMinutes: state.walkDuration,
      willingToDrive: state.willingToDrive,
      maxDriveTimeMinutes: state.maxDriveTime,
    });
  }, [
    state.userLocation,
    state.walkDuration,
    state.willingToDrive,
    state.maxDriveTime,
    generate,
  ]);

  const handleLocationSelect = useCallback(
    (location: LatLng, source: "manual") => {
      dispatch({ type: "SET_LOCATION", payload: { location, source } });
    },
    []
  );

  const handleRouteSelect = useCallback((id: string) => {
    dispatch({ type: "SELECT_ROUTE", payload: id });
  }, []);

  const handleRouteDeselect = useCallback(() => {
    dispatch({ type: "SELECT_ROUTE", payload: null });
  }, []);

  const selectedRoute = state.routes.find(
    (r) => r.id === state.selectedRouteId
  );

  // Mobile layout
  if (isMobile) {
    return (
      <div className="relative h-dvh w-full">
        <MapWrapper
          userLocation={state.userLocation}
          routes={state.routes}
          selectedRouteId={state.selectedRouteId}
          onRouteSelect={handleRouteSelect}
        />
        <BottomSheet>
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <PawIcon className="h-6 w-6 text-paw-green-500" />
              <h1 className="text-lg font-bold text-paw-green-700">PawPath</h1>
            </div>

            <AddressInput
              onLocationSelect={handleLocationSelect}
              currentLocation={state.userLocation}
            />

            <WalkControls
              duration={state.walkDuration}
              onChange={(v) =>
                dispatch({ type: "SET_WALK_DURATION", payload: v })
              }
            />

            <DriveControls
              willingToDrive={state.willingToDrive}
              driveTime={state.maxDriveTime}
              onToggle={(v) =>
                dispatch({ type: "SET_DRIVE_ENABLED", payload: v })
              }
              onDriveTimeChange={(v) =>
                dispatch({ type: "SET_DRIVE_TIME", payload: v })
              }
            />

            <GenerateButton
              onClick={handleGenerate}
              disabled={!state.userLocation}
              loading={state.phase === "loading"}
            />

            {state.errorMessage && (
              <div className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
                {state.errorMessage}
              </div>
            )}

            {state.phase === "loading" && <LoadingPaws />}

            {state.phase === "results" && selectedRoute && (
              <RouteDetailCard
                route={selectedRoute}
                onClose={handleRouteDeselect}
              />
            )}

            {state.phase === "results" && state.routes.length > 0 && (
              <RouteList
                routes={state.routes}
                selectedRouteId={state.selectedRouteId}
                onRouteSelect={handleRouteSelect}
              />
            )}

            {state.phase === "idle" && (
              <EmptyState hasLocation={!!state.userLocation} />
            )}
          </div>
        </BottomSheet>
      </div>
    );
  }

  // Desktop layout
  return (
    <div className="flex h-dvh w-full">
      {/* Sidebar — 40% */}
      <div className="w-[40%] min-w-[360px] max-w-[480px] border-r border-paw-neutral-200">
        <Sidebar
          phase={state.phase}
          userLocation={state.userLocation}
          walkDuration={state.walkDuration}
          willingToDrive={state.willingToDrive}
          maxDriveTime={state.maxDriveTime}
          routes={state.routes}
          selectedRouteId={state.selectedRouteId}
          errorMessage={state.errorMessage}
          onLocationSelect={handleLocationSelect}
          onWalkDurationChange={(v) =>
            dispatch({ type: "SET_WALK_DURATION", payload: v })
          }
          onDriveToggle={(v) =>
            dispatch({ type: "SET_DRIVE_ENABLED", payload: v })
          }
          onDriveTimeChange={(v) =>
            dispatch({ type: "SET_DRIVE_TIME", payload: v })
          }
          onGenerate={handleGenerate}
          onRouteSelect={handleRouteSelect}
          onRouteDeselect={handleRouteDeselect}
        />
      </div>

      {/* Map — 60% */}
      <div className="flex-1">
        <MapWrapper
          userLocation={state.userLocation}
          routes={state.routes}
          selectedRouteId={state.selectedRouteId}
          onRouteSelect={handleRouteSelect}
        />
      </div>
    </div>
  );
}
