import React from "react";

export function ZiaLogo({ className = "zia-logo" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 108 58"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Zia logo"
    >
      <defs>
        <linearGradient id="ziaArrowGrad" x1="27" y1="40" x2="76" y2="40" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#6366F1" />
          <stop offset="50%" stopColor="#00E5FF" />
          <stop offset="100%" stopColor="#7DF9FF" />
        </linearGradient>
      </defs>

      {/* Z (center x = 27) */}
      <path
        d="M12 10H42L15 34H42"
        stroke="#FFFFFF"
        strokeWidth="5.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* A (center x = 75.5) */}
      <path
        d="M58 34L75.5 9.5L93 34"
        stroke="#FFFFFF"
        strokeWidth="5.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M65 25.5H86"
        stroke="#FFFFFF"
        strokeWidth="4.4"
        strokeLinecap="round"
      />

      {/* U-shaped arrow from center of Z (x=27) to center of A (x=75.5) */}
      <path
        d="M27 40C27 55 75.5 55 75.5 40.5"
        stroke="url(#ziaArrowGrad)"
        strokeWidth="4.2"
        strokeLinecap="round"
      />
      <path
        d="M69.2 44.5L75.5 38.8L81.8 44.5"
        stroke="url(#ziaArrowGrad)"
        strokeWidth="3.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
