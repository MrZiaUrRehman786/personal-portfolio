import React from "react";

export function ZiaLogo({ className = "zia-logo" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 108 56"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Zia logo"
    >
      <defs>
        <linearGradient id="ziaArrowGrad" x1="10" y1="42" x2="98" y2="38" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#6366F1" />
          <stop offset="48%" stopColor="#00E5FF" />
          <stop offset="100%" stopColor="#7DF9FF" />
        </linearGradient>
      </defs>

      {/* Z */}
      <path
        d="M12 10H42L15 34H42"
        stroke="#FFFFFF"
        strokeWidth="5.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* A */}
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

      {/* Curved smile-arrow joining Z to A (acting as the 'i' bridge) */}
      <path
        d="M11 40.5C33 53.5 68 53.5 94 40.2"
        stroke="url(#ziaArrowGrad)"
        strokeWidth="4.3"
        strokeLinecap="round"
      />
      <path
        d="M84.5 37.6L96.2 39.2L90.8 49.5"
        stroke="url(#ziaArrowGrad)"
        strokeWidth="3.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
