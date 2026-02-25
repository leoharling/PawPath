"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { LatLng } from "@/app/lib/types";

interface AddressInputProps {
  onLocationSelect: (location: LatLng, source: "manual") => void;
  currentLocation: LatLng | null;
}

interface GeoResult {
  displayName: string;
  lat: number;
  lng: number;
}

export default function AddressInput({
  onLocationSelect,
  currentLocation,
}: AddressInputProps) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<GeoResult[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const search = useCallback(async (q: string) => {
    if (q.length < 3) {
      setResults([]);
      return;
    }
    setLoading(true);
    try {
      const res = await fetch(`/api/geocode?q=${encodeURIComponent(q)}`);
      const data = await res.json();
      setResults(data.results || []);
      setIsOpen(true);
    } catch {
      setResults([]);
    } finally {
      setLoading(false);
    }
  }, []);

  const handleChange = (value: string) => {
    setQuery(value);
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => search(value), 400);
  };

  const handleSelect = (result: GeoResult) => {
    setQuery(result.displayName.split(",")[0]);
    setIsOpen(false);
    onLocationSelect({ lat: result.lat, lng: result.lng }, "manual");
  };

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div ref={containerRef} className="relative">
      <label className="mb-1 block text-sm font-medium text-paw-neutral-700">
        Location
      </label>
      <div className="relative">
        <input
          type="text"
          value={query}
          onChange={(e) => handleChange(e.target.value)}
          placeholder={
            currentLocation
              ? "Using your GPS location"
              : "Enter an address..."
          }
          className="w-full rounded-lg border border-paw-neutral-300 bg-white px-3 py-2.5 text-sm text-paw-neutral-700 placeholder-paw-neutral-400 outline-none transition-colors focus:border-paw-green-400 focus:ring-2 focus:ring-paw-green-100"
        />
        {loading && (
          <div className="absolute right-3 top-1/2 -translate-y-1/2">
            <div className="h-4 w-4 animate-spin rounded-full border-2 border-paw-green-400 border-t-transparent" />
          </div>
        )}
      </div>
      {currentLocation && !query && (
        <p className="mt-1 text-xs text-paw-green-600">
          GPS location detected
        </p>
      )}
      {isOpen && results.length > 0 && (
        <ul className="absolute z-50 mt-1 max-h-48 w-full overflow-y-auto rounded-lg border border-paw-neutral-200 bg-white shadow-lg">
          {results.map((r, i) => (
            <li key={i}>
              <button
                type="button"
                onClick={() => handleSelect(r)}
                className="w-full px-3 py-2 text-left text-sm text-paw-neutral-700 hover:bg-paw-green-50 transition-colors"
              >
                {r.displayName}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
