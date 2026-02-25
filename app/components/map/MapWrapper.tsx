"use client";

import dynamic from "next/dynamic";
import { LatLng, GeneratedRoute } from "@/app/lib/types";

const DynamicMap = dynamic(() => import("./DynamicMap"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center bg-paw-neutral-100">
      <p className="text-paw-neutral-500">Loading map...</p>
    </div>
  ),
});

interface MapWrapperProps {
  userLocation: LatLng | null;
  routes: GeneratedRoute[];
  selectedRouteId: string | null;
  onRouteSelect: (id: string) => void;
}

export default function MapWrapper(props: MapWrapperProps) {
  return <DynamicMap {...props} />;
}
