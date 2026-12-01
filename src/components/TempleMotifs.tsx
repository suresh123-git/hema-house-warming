import React from 'react';

/**
 * Geometric Lotus & Crest Emblem in Antique Gold
 */
export const LotusCrest: React.FC<{ className?: string }> = ({ className = 'w-10 h-10' }) => (
  <svg
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <circle cx="32" cy="32" r="29" stroke="currentColor" strokeWidth="1.2" strokeDasharray="3 3" opacity="0.55" />
    <path
      d="M32 14C36 22 39 29 32 42C25 29 28 22 32 14Z"
      fill="currentColor"
      fillOpacity="0.22"
      stroke="currentColor"
      strokeWidth="1.4"
    />
    <path
      d="M32 42C23 36 16 29 17 20C23 23 28 30 32 42Z"
      fill="currentColor"
      fillOpacity="0.14"
      stroke="currentColor"
      strokeWidth="1.3"
    />
    <path
      d="M32 42C41 36 48 29 47 20C41 23 36 30 32 42Z"
      fill="currentColor"
      fillOpacity="0.14"
      stroke="currentColor"
      strokeWidth="1.3"
    />
    <path
      d="M20 44H44"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
    />
    <circle cx="32" cy="48" r="2" fill="currentColor" />
  </svg>
);

/**
 * Horizontal Kolam & Archway Filigree Divider
 */
export const KolamArchDivider: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden="true">
    <div className="h-px w-16 sm:w-24 bg-gradient-to-r from-transparent to-current opacity-45" />
    <svg viewBox="0 0 80 24" fill="none" className="w-16 h-5">
      <circle cx="12" cy="12" r="2" fill="currentColor" opacity="0.6" />
      <path d="M22 12L30 5L38 12L30 19L22 12Z" stroke="currentColor" strokeWidth="1.3" />
      <circle cx="40" cy="12" r="3.5" fill="currentColor" />
      <path d="M42 12L50 5L58 12L50 19L42 12Z" stroke="currentColor" strokeWidth="1.3" />
      <circle cx="68" cy="12" r="2" fill="currentColor" opacity="0.6" />
    </svg>
    <div className="h-px w-16 sm:w-24 bg-gradient-to-l from-transparent to-current opacity-45" />
  </div>
);

/**
 * Architectural Scalloped Wave Edge for transitioning between dark Peacock and light Silk bands
 */
export const ScallopedBandEdge: React.FC<{ fill: string; flip?: boolean }> = ({
  fill,
  flip = false,
}) => (
  <div
    className={`w-full overflow-hidden leading-none pointer-events-none select-none ${
      flip ? 'rotate-180' : ''
    }`}
    aria-hidden="true"
  >
    <svg
      viewBox="0 0 1200 40"
      preserveAspectRatio="none"
      className="w-full h-6 sm:h-9 block"
    >
      <path
        d="M0,40 L0,18 Q50,0 100,18 T200,18 T300,18 T400,18 T500,18 T600,18 T700,18 T800,18 T900,18 T1000,18 T1100,18 T1200,18 L1200,40 Z"
        fill={fill}
      />
    </svg>
  </div>
);
