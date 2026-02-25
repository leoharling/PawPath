import { CSSProperties } from "react";

interface PawIconProps {
  className?: string;
  style?: CSSProperties;
}

export default function PawIcon({ className = "w-5 h-5", style }: PawIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      style={style}
      aria-hidden="true"
    >
      <path d="M12 22c-1.5 0-2.8-.8-3.5-2-.7-1.2-1.5-2.3-2.7-3-.8-.5-1.3-1.4-1.3-2.3 0-1.5 1.2-2.7 2.7-2.7.5 0 1 .1 1.4.4.7.4 1.5.6 2.4.6s1.7-.2 2.4-.6c.4-.3.9-.4 1.4-.4 1.5 0 2.7 1.2 2.7 2.7 0 .9-.5 1.8-1.3 2.3-1.2.7-2 1.8-2.7 3-.7 1.2-2 2-3.5 2z" />
      <circle cx="7.5" cy="10" r="2" />
      <circle cx="16.5" cy="10" r="2" />
      <circle cx="10" cy="5.5" r="2" />
      <circle cx="14" cy="5.5" r="2" />
    </svg>
  );
}
