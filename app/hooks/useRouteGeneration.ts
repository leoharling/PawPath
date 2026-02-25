"use client";

import { useState, useCallback } from "react";
import {
  GeneratedRoute,
  GenerateRoutesRequest,
  GenerateRoutesResponse,
} from "@/app/lib/types";

interface RouteGenerationState {
  routes: GeneratedRoute[];
  loading: boolean;
  error: string | null;
  generate: (params: GenerateRoutesRequest) => Promise<void>;
}

export function useRouteGeneration(): RouteGenerationState {
  const [routes, setRoutes] = useState<GeneratedRoute[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const generate = useCallback(async (params: GenerateRoutesRequest) => {
    setLoading(true);
    setError(null);
    setRoutes([]);

    try {
      const res = await fetch("/api/routes/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(params),
      });

      const data: GenerateRoutesResponse = await res.json();

      if (!res.ok || data.error) {
        setError(data.error || "Failed to generate routes");
        return;
      }

      setRoutes(data.routes);
    } catch {
      setError("Network error. Please check your connection and try again.");
    } finally {
      setLoading(false);
    }
  }, []);

  return { routes, loading, error, generate };
}
