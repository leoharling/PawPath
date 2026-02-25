"use client";

import { useState, useEffect } from "react";
import { LatLng } from "@/app/lib/types";

interface GeolocationState {
  location: LatLng | null;
  loading: boolean;
  error: string | null;
}

export function useGeolocation(): GeolocationState {
  const [state, setState] = useState<GeolocationState>({
    location: null,
    loading: true,
    error: null,
  });

  useEffect(() => {
    if (!navigator.geolocation) {
      setState({
        location: null,
        loading: false,
        error: "Geolocation is not supported by your browser",
      });
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setState({
          location: {
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          },
          loading: false,
          error: null,
        });
      },
      (err) => {
        setState({
          location: null,
          loading: false,
          error:
            err.code === 1
              ? "Location access denied. Please enter your address manually."
              : "Unable to get your location. Please enter your address manually.",
        });
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 300000,
      }
    );
  }, []);

  return state;
}
