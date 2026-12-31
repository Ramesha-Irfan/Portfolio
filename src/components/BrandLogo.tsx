import { useId } from 'react';

interface BrandLogoProps {
  size?: number;
  tone?: 'adaptive' | 'light' | 'dark';
  showArcText?: boolean;
  className?: string;
}

/**
 * Editorial botanical monogram logo ("R" + blooming stem + open-arc ring + curved wordmark)
 * styled strictly with the portfolio's 9-color palette.
 */
export function BrandLogo({
  size = 54,
  tone = 'adaptive',
  showArcText = true,
  className = '',
}: BrandLogoProps) {
  const uid = useId().replace(/:/g, '');
  const arcId = `brand-arc-${uid}`;
  const petalGradId = `brand-petal-${uid}`;
  const leafGradId = `brand-leaf-${uid}`;
  const ringGradId = `brand-ring-${uid}`;

  const primaryInk =
    tone === 'adaptive'
      ? 'var(--text-primary)'
      : tone === 'dark'
        ? '#F8F4EC'
        : '#10243F';

  const petalBaseFill =
    tone === 'dark' ? '#171717' : '#FFFDF7';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      <defs>
        {/* Bottom counter-clockwise arc for curved RAMESHA IRFAN lettering */}
        <path
          id={arcId}
          d="M 13.65 84.65 A 52.5 52.5 0 0 0 106.35 84.65"
        />

        <linearGradient id={ringGradId} x1="20" y1="10" x2="100" y2="95" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#C5A568" stopOpacity="0.45" />
          <stop offset="50%" stopColor="#C5A568" stopOpacity="1" />
          <stop offset="100%" stopColor="#C5A568" stopOpacity="0.45" />
        </linearGradient>

        <linearGradient id={petalGradId} x1="28" y1="30" x2="54" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFDF7" />
          <stop offset="55%" stopColor="#E9D7B8" />
          <stop offset="100%" stopColor="#C5A568" />
        </linearGradient>

        <linearGradient id={leafGradId} x1="30" y1="65" x2="54" y2="88" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#E9D7B8" />
          <stop offset="100%" stopColor="#C5A568" />
        </linearGradient>
      </defs>

      {/* Open-Bottom Circular Frame */}
      <path
        d="M 23.59 92.79 A 49 49 0 1 1 96.41 92.79"
        stroke={`url(#${ringGradId})`}
        strokeWidth="1.65"
        strokeLinecap="round"
      />

      {/* Central Classic Editorial Serif "R" */}
      <text
        x="64"
        y="82"
        textAnchor="middle"
        fontFamily="'Playfair Display', Georgia, serif"
        fontSize="64"
        fontWeight="600"
        style={{ fill: primaryInk }}
      >
        R
      </text>

      {/* Main Botanical Stem Weaving Along the Left Vertical Stem of R */}
      <path
        d="M 43 86 C 40 75, 42 64, 41 51"
        stroke="#C5A568"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
      {/* Right Branch & Inner Bud Stem */}
      <path
        d="M 42 75 C 48 71, 53 67, 56 60"
        stroke="#C5A568"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
      {/* Left Upper Bud Stem */}
      <path
        d="M 41 64 C 36 59, 32 55, 29 48"
        stroke="#C5A568"
        strokeWidth="1.1"
        strokeLinecap="round"
      />

      {/* Lower Botanical Leaves */}
      <path
        d="M 42 76 C 35 76, 30 72, 29 67 C 35 67, 40 71, 42 76 Z"
        fill={`url(#${leafGradId})`}
        stroke="#C5A568"
        strokeWidth="0.9"
        strokeLinejoin="round"
      />
      <path
        d="M 43 80 C 48 80, 53 77, 55 73 C 50 73, 45 75, 43 80 Z"
        fill={`url(#${leafGradId})`}
        stroke="#C5A568"
        strokeWidth="0.9"
        strokeLinejoin="round"
      />
      <path
        d="M 42 84 C 37 86, 34 89, 34 92 C 38 91, 41 88, 42 84 Z"
        fill="#E9D7B8"
        stroke="#C5A568"
        strokeWidth="0.85"
      />

      {/* Left Delicate Flower Bud */}
      <path
        d="M 29 48 C 26 44, 27 39, 31 38 C 33 41, 33 45, 29 48 Z"
        fill={`url(#${petalGradId})`}
        stroke="#C5A568"
        strokeWidth="0.95"
      />

      {/* Right Inner-Stem Flower Bud */}
      <path
        d="M 56 60 C 55 55, 58 51, 61 50 C 62 54, 60 58, 56 60 Z"
        fill={`url(#${petalGradId})`}
        stroke="#C5A568"
        strokeWidth="0.95"
      />

      {/* Layered Botanical Bloom Overlapping Upper-Left Stem */}
      <g>
        {/* Back Shield Halo for Clean Separation Over R */}
        <circle cx="41" cy="43" r="10.5" fill={petalBaseFill} fillOpacity="0.82" />

        {/* Left & Right Outer Petals */}
        <path
          d="M 41 51 C 32 50, 27 44, 30 38 C 34 39, 38 43, 41 51 Z"
          fill={`url(#${petalGradId})`}
          stroke="#C5A568"
          strokeWidth="1"
          strokeLinejoin="round"
        />
        <path
          d="M 41 51 C 50 50, 54 44, 51 38 C 47 39, 44 43, 41 51 Z"
          fill={`url(#${petalGradId})`}
          stroke="#C5A568"
          strokeWidth="1"
          strokeLinejoin="round"
        />

        {/* Upper Layered Petals */}
        <path
          d="M 41 49 C 35 43, 35 34, 41 29 C 47 34, 47 43, 41 49 Z"
          fill={`url(#${petalGradId})`}
          stroke="#C5A568"
          strokeWidth="1.05"
          strokeLinejoin="round"
        />
        <path
          d="M 41 49 C 37 44, 38 37, 41 33 C 44 37, 45 44, 41 49 Z"
          fill="#FFFDF7"
          stroke="#C5A568"
          strokeWidth="0.9"
        />
        {/* Delicate Center Petal Veins */}
        <path
          d="M 41 48 L 41 35 M 41 47 C 37 44, 35 41, 33 39 M 41 47 C 45 44, 47 41, 49 39"
          stroke="#C5A568"
          strokeWidth="0.7"
          strokeLinecap="round"
          strokeOpacity="0.85"
        />
      </g>

      {/* Luminous Gold/Yellow Botanical Accent Dots */}
      <circle cx="26" cy="36" r="1.4" fill="#F5D547" />
      <circle cx="48" cy="32" r="1.2" fill="#F5D547" />
      <circle cx="33" cy="87" r="1.1" fill="#C5A568" />

      {/* Curved Uppercase Wordmark Along Bottom Arc */}
      {showArcText && (
        <text
          fontFamily="'Playfair Display', Georgia, serif"
          fontSize="7.4"
          fontWeight="600"
          letterSpacing="2.3"
          style={{ fill: primaryInk }}
        >
          <textPath href={`#${arcId}`} startOffset="50%" textAnchor="middle">
            RAMESHA IRFAN
          </textPath>
        </text>
      )}
    </svg>
  );
}
