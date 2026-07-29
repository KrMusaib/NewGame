import React from 'react';

export default function Logo({ size = 42, className }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Outer Circle Badge - Flat Muted Dark Slate */}
      <circle cx="50" cy="50" r="45" fill="#334155" stroke="#475569" strokeWidth="4" />
      
      {/* Letter 'K' inside with Crown */}
      <path
        d="M32 25V75M32 50L68 25M38 46L70 75"
        stroke="#e2e8f0"
        strokeWidth="12"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      
      {/* Crown on top of K - Muted Gold Accent */}
      <path
        d="M30 22L40 12L50 20L60 12L70 22Z"
        fill="#94a3b8"
        stroke="#64748b"
        strokeWidth="2"
      />
      
      {/* Small accent dots */}
      <circle cx="22" cy="30" r="4" fill="#64748b" />
      <circle cx="78" cy="70" r="5" fill="#475569" />
    </svg>
  );
}
