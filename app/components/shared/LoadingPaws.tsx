"use client";

import PawIcon from "./PawIcon";

export default function LoadingPaws() {
  return (
    <div className="flex flex-col items-center justify-center py-12">
      <div className="flex gap-3">
        {[0, 1, 2, 3, 4].map((i) => (
          <PawIcon
            key={i}
            className="h-6 w-6 text-paw-green-500 animate-bounce"
            style={{
              animationDelay: `${i * 150}ms`,
              animationDuration: "1s",
            }}
          />
        ))}
      </div>
      <p className="mt-4 text-sm text-paw-neutral-500">
        Sniffing out the best routes...
      </p>
    </div>
  );
}
