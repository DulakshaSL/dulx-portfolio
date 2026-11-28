import { useId } from "react";

/**
 * Colored Christmas Santa hat SVG accent for brand badges.
 */
export default function SantaHat({ className = "" }) {
  const gradId = useId();

  return (
    <svg
      viewBox="0 0 36 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient id={gradId} x1="6" y1="4" x2="28" y2="24" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#f87171" />
          <stop offset="45%" stopColor="#ef4444" />
          <stop offset="100%" stopColor="#b91c1c" />
        </linearGradient>
      </defs>
      {/* Red hat body */}
      <path
        d="M7 22C7.5 13 13.5 6.5 22 6C26 5.8 29.2 8.2 30.2 11.4C27.8 10.6 25.4 11.2 24.4 13C26.2 15.8 27.2 19 27.5 22H7Z"
        fill={`url(#${gradId})`}
      />
      {/* White fur trim */}
      <rect x="4.5" y="20.5" width="25" height="6" rx="3" fill="#f8fafc" />
      <rect x="4.5" y="24" width="25" height="2.5" rx="1.25" fill="#cbd5e1" opacity="0.55" />
      {/* Fluffy pom-pom */}
      <circle cx="30.5" cy="11.5" r="3.6" fill="#ffffff" />
      <circle cx="31.3" cy="12.2" r="2.2" fill="#e2e8f0" opacity="0.45" />
    </svg>
  );
}
