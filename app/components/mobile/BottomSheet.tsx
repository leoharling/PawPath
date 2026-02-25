"use client";

import { useState, useRef, ReactNode } from "react";

interface BottomSheetProps {
  children: ReactNode;
}

export default function BottomSheet({ children }: BottomSheetProps) {
  const [height, setHeight] = useState(220);
  const isDragging = useRef(false);
  const startY = useRef(0);
  const startHeight = useRef(0);

  const onPointerDown = (e: React.PointerEvent) => {
    isDragging.current = true;
    startY.current = e.clientY;
    startHeight.current = height;
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (!isDragging.current) return;
    const delta = startY.current - e.clientY;
    const newHeight = Math.max(
      80,
      Math.min(window.innerHeight * 0.85, startHeight.current + delta)
    );
    setHeight(newHeight);
  };

  const onPointerUp = () => {
    isDragging.current = false;
    const vh = window.innerHeight;
    if (height < vh * 0.15) setHeight(80);
    else if (height < vh * 0.4) setHeight(220);
    else setHeight(Math.round(vh * 0.75));
  };

  return (
    <div
      className="fixed inset-x-0 bottom-0 z-30 rounded-t-2xl bg-background shadow-[0_-4px_24px_rgba(0,0,0,0.12)]"
      style={{ height: `${height}px` }}
    >
      {/* Drag handle */}
      <div
        className="flex cursor-grab items-center justify-center py-3 active:cursor-grabbing"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
      >
        <div className="h-1 w-10 rounded-full bg-paw-neutral-300" />
      </div>
      {/* Content */}
      <div className="h-[calc(100%-28px)] overflow-y-auto px-4 pb-4">
        {children}
      </div>
    </div>
  );
}
