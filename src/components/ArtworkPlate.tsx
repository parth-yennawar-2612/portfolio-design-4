import React from 'react';

interface ArtworkPlateProps {
  imageSrc?: string;
  imageAlt?: string;
  variant?:
    | 'architectural-elevation'
    | 'campus-plan'
    | 'archive-matrix'
    | 'energy-grid'
    | 'lab-layout';
  index?: string;
  className?: string;
  interactive?: boolean;
  mode?: 'photograph' | 'blueprint';
  objectPosition?: string;
}

/**
 * Renders compressed institutional photography and optional architectural
 * blueprint overlays for academic transformation comparisons.
 */
export const ArtworkPlate: React.FC<ArtworkPlateProps> = ({
  imageSrc,
  imageAlt = 'Institutional campus photograph',
  variant = 'campus-plan',
  index = '01',
  className = '',
  interactive = false,
  mode = 'photograph',
  objectPosition = 'center',
}) => {
  const isBlueprint = mode === 'blueprint';

  return (
    <div
      className={`relative overflow-hidden bg-elevated select-none ${
        interactive ? 'group' : ''
      } ${className}`}
    >
      {imageSrc ? (
        <img
          src={imageSrc}
          alt={imageAlt}
          loading="lazy"
          draggable={false}
          style={{ objectPosition }}
          className={`w-full h-full object-cover transition-transform duration-700 ease-academic ${
            interactive ? 'group-hover:scale-105' : ''
          } ${isBlueprint ? 'grayscale contrast-125 opacity-25' : ''}`}
        />
      ) : null}

      {isBlueprint && (
        <svg
          viewBox="0 0 800 500"
          preserveAspectRatio="xMidYMid slice"
          className="absolute inset-0 w-full h-full pointer-events-none text-ink"
          aria-hidden="true"
        >
          <defs>
            <pattern
              id={`acad-grid-${variant}-${index}`}
              width="32"
              height="32"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 32 0 L 0 0 0 32"
                fill="none"
                stroke="currentColor"
                strokeOpacity="0.12"
                strokeWidth="0.75"
              />
            </pattern>
          </defs>
          <rect width="800" height="500" fill={`url(#acad-grid-${variant}-${index})`} />
          <g stroke="currentColor" strokeOpacity="0.38" fill="none" strokeWidth="1">
            <rect x="110" y="75" width="580" height="350" strokeDasharray="4 4" />
            <line x1="60" y1="250" x2="740" y2="250" strokeOpacity="0.3" />
            <line x1="400" y1="40" x2="400" y2="460" strokeOpacity="0.3" />
            <circle cx="400" cy="250" r="110" strokeOpacity="0.35" />
          </g>
          <circle cx="400" cy="250" r="4" fill="#9A742E" />
        </svg>
      )}
    </div>
  );
};
