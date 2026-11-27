import React from "react";

export function ZiaLogo({ className = "zia-logo" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 132 56"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Zia logo"
    >
      <defs>
        <linearGradient id="ziaArrowGrad" x1="10" y1="42" x2="122" y2="38" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#6366F1" />
          <stop offset="48%" stopColor="#00E5FF" />
          <stop offset="100%" stopColor="#7DF9FF" />
        </linearGradient>
      </defs>

      {/* Z */}
      <path
        d="M14 10H44L17 34H44"
        stroke="#FFFFFF"
        strokeWidth="5.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* i (dot in electric cyan + clean vertical stem joining Z and A) */}
      <circle cx="62" cy="9.5" r="3.4" fill="#00E5FF" />
      <path
        d="M62 17.5V34"
        stroke="#FFFFFF"
        strokeWidth="5.2"
        strokeLinecap="round"
      />

      {/* A */}
      <path
        d="M78 34L94.5 9.5L111 34"
        stroke="#FFFFFF"
        strokeWidth="5.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M84.5 25.5H104.5"
        stroke="#FFFFFF"
        strokeWidth="4.4"
        strokeLinecap="round"
      />

      {/* Curved smile-arrow sweeping from Z across i up to A (inspired by reference logo) */}
      <path
        d="M13 40.5C38 53.5 84 53.5 113 40.2"
        stroke="url(#ziaArrowGrad)"
        strokeWidth="4.2"
        strokeLinecap="round"
      />
      <path
        d="M103.5 37.6L115.2 39.2L109.8 49.5"
        stroke="url(#ziaArrowGrad)"
        strokeWidth="3.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
