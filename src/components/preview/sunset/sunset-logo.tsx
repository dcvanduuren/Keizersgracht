import { useId } from "react";

/**
 * Air Max Plus OG Sunset interpretation of the Sunset Studio architectural mark.
 * Preserves the exact sun-over-horizon & dotted S-curve workflow geometry of public/assets/logo.svg,
 * using the Amber → Tangerine → Crimson sunset sky over a restrained warm-charcoal/dusk base
 * so black stays refined and non-dominant.
 */
export function SunsetOgLogo({ size = 26, className }: { size?: number; className?: string }) {
  const uid = useId().replace(/:/g, "");

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 256 256"
      width={size}
      height={size}
      fill="none"
      aria-hidden
      className={className}
    >
      <defs>
        {/* Top Sky: Air Max Plus OG Sunset Flame (Amber → Tangerine → Crimson) */}
        <linearGradient id={`og-sky-${uid}`} x1="128" y1="12" x2="128" y2="125" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F6AE2D" />
          <stop offset="52%" stopColor="#F25C19" />
          <stop offset="100%" stopColor="#CC2233" />
        </linearGradient>

        {/* Bottom Reflection: Softened dusk-charcoal fading gently into warm stone-slate (non-dominant black) */}
        <linearGradient id={`og-water-${uid}`} x1="128" y1="131" x2="128" y2="244" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#5C4A48" />
          <stop offset="55%" stopColor="#3D3434" />
          <stop offset="100%" stopColor="#2A2525" />
        </linearGradient>

        <clipPath id={`og-clip-${uid}`}>
          <rect x="12" y="12" width="232" height="232" rx="14" />
        </clipPath>
      </defs>

      <g clipPath={`url(#og-clip-${uid})`}>
        {/* Sunset Sky */}
        <rect x="12" y="12" width="232" height="113" fill={`url(#og-sky-${uid})`} />

        {/* Setting Sun Semicircle (Crisp Chalk Midsole White) */}
        <path d="M 73 125 A 55 55 0 0 1 183 125 Z" fill="#FAF8F4" />

        {/* Horizon Gap Bar */}
        <rect x="12" y="125" width="232" height="6" fill="#FAF8F4" />

        {/* Dusk Water Bottom Half */}
        <rect x="12" y="131" width="232" height="113" fill={`url(#og-water-${uid})`} />

        {/* Horizon Hairline Dividers */}
        <line x1="12" y1="125" x2="244" y2="125" stroke="#2A2525" strokeOpacity="0.45" strokeWidth="1.5" />
        <line x1="12" y1="131" x2="244" y2="131" stroke="#2A2525" strokeOpacity="0.45" strokeWidth="1.5" />

        {/* Dotted S-Curve Workflow Pathways */}
        <path
          d="M 12 162 H 92 C 128 162, 128 101, 164 101 H 244"
          stroke="#FAF8F4"
          strokeOpacity="0.92"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeDasharray="2.5 4.5"
        />
        <path
          d="M 12 181 H 104 C 134 181, 134 147, 164 147 H 244"
          stroke="#FAF8F4"
          strokeOpacity="0.72"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeDasharray="2.5 4.5"
        />
      </g>

      {/* Subtle Outer Frame */}
      <rect x="12" y="12" width="232" height="232" rx="14" stroke="#2A2525" strokeOpacity="0.32" strokeWidth="1.75" />

      {/* Workflow Nodes */}
      <circle cx="12" cy="162" r="3.5" fill="#FAF8F4" />
      <circle cx="67" cy="162" r="3.5" fill="#FAF8F4" />
      <circle cx="12" cy="181" r="3.5" fill="#FAF8F4" />
      <circle cx="195" cy="101" r="3.5" fill="#FAF8F4" />
      <circle cx="244" cy="101" r="3.5" fill="#FAF8F4" />
      <circle cx="191" cy="147" r="3.5" fill="#FAF8F4" />
      <circle cx="244" cy="147" r="3.5" fill="#FAF8F4" />
    </svg>
  );
}
