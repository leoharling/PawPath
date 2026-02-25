"use client";

import PawIcon from "../shared/PawIcon";

interface GenerateButtonProps {
  onClick: () => void;
  disabled: boolean;
  loading: boolean;
}

export default function GenerateButton({
  onClick,
  disabled,
  loading,
}: GenerateButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled || loading}
      className="flex w-full items-center justify-center gap-2 rounded-xl bg-paw-green-500 px-4 py-3 text-base font-semibold text-white shadow-md transition-all hover:bg-paw-green-600 hover:shadow-lg active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-paw-green-500 disabled:hover:shadow-md"
    >
      {loading ? (
        <div className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" />
      ) : (
        <PawIcon className="h-5 w-5" />
      )}
      {loading ? "Generating..." : "Generate Routes"}
    </button>
  );
}
