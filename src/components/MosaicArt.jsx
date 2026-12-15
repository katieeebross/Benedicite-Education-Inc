import React from 'react';

/* Organic Watercolor Stained-Glass Corner Cluster */
export function MosaicCornerCluster({ position = 'top-left', className = '' }) {
  const transforms = {
    'top-left': '',
    'top-right': 'scale(-1, 1)',
    'bottom-left': 'scale(1, -1)',
    'bottom-right': 'scale(-1, -1)'
  };

  return (
    <svg
      viewBox="0 0 260 260"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`pointer-events-none select-none ${className}`}
      style={{ transform: transforms[position] || '' }}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="tileOcean" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#145374" stopOpacity="0.88" />
          <stop offset="100%" stopColor="#1D7898" stopOpacity="0.72" />
        </linearGradient>
        <linearGradient id="tileTeal" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stopColor="#2E7D6B" stopOpacity="0.82" />
          <stop offset="100%" stopColor="#4FA3A5" stopOpacity="0.7" />
        </linearGradient>
        <linearGradient id="tileSage" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#72A87E" stopOpacity="0.78" />
          <stop offset="100%" stopColor="#B8C782" stopOpacity="0.65" />
        </linearGradient>
        <linearGradient id="tileAqua" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#4FA3A5" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#84C5C7" stopOpacity="0.68" />
        </linearGradient>
      </defs>

      {/* Top row organic tesserae */}
      <path d="M4 4 H64 L56 48 Q28 52 4 44 Z" fill="url(#tileOcean)" />
      <path d="M74 4 H128 L120 44 Q95 48 72 44 Z" fill="url(#tileAqua)" />
      <path d="M138 4 H196 Q192 34 166 42 Q146 44 136 36 Z" fill="url(#tileSage)" />
      <path d="M206 4 H252 Q240 24 218 28 Q208 26 206 4 Z" fill="url(#tileTeal)" />

      {/* Second tier tesserae */}
      <path d="M4 54 Q32 60 54 58 L46 106 Q24 108 4 102 Z" fill="url(#tileSage)" />
      <path d="M64 56 Q96 52 122 56 L112 96 Q84 104 60 88 Z" fill="url(#tileOcean)" />
      <path d="M132 50 Q162 48 178 44 Q162 68 138 78 Q126 70 132 50 Z" fill="url(#tileAqua)" />
      <circle cx="192" cy="36" r="4.5" fill="#4FA3A5" fillOpacity="0.75" />

      {/* Left edge descending tesserae */}
      <path d="M4 112 Q26 116 44 116 L48 158 Q24 164 4 158 Z" fill="url(#tileAqua)" />
      <path d="M56 108 Q82 104 96 116 Q82 142 58 148 Q50 128 56 108 Z" fill="url(#tileTeal)" />
      <path d="M4 168 Q26 172 44 168 L36 212 Q18 216 4 212 Z" fill="url(#tileOcean)" />
      <path d="M4 222 Q20 224 28 222 L16 254 Q8 256 4 254 Z" fill="url(#tileTeal)" />
    </svg>
  );
}

/* Concentric Mosaic Compass Medallion & Botanical Leaf Vines */
export function MosaicCompassMedallion({ className = 'w-64 h-36' }) {
  const outerTiles = Array.from({ length: 24 });
  const middleTiles = Array.from({ length: 18 });
  const innerTiles = Array.from({ length: 12 });

  return (
    <svg
      viewBox="0 0 420 210"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Left Botanical Mosaic Vine */}
      <g opacity="0.92">
        <path
          d="M115 185 Q75 145 65 45"
          stroke="#145374"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <path d="M65 45 Q52 28 65 12 Q78 28 65 45 Z" fill="#2E7D6B" />
        <path d="M68 72 Q44 62 34 46 Q56 48 68 72 Z" fill="#4FA3A5" />
        <path d="M70 84 Q92 70 104 54 Q82 58 70 84 Z" fill="#145374" />
        <path d="M76 114 Q48 106 36 90 Q60 92 76 114 Z" fill="#72A87E" />
        <path d="M80 124 Q104 110 116 94 Q92 98 80 124 Z" fill="#2E7D6B" />
        <path d="M92 154 Q62 150 48 136 Q74 134 92 154 Z" fill="#145374" />
        <path d="M73 98 Q92 92 98 86" stroke="#145374" strokeWidth="1.5" />
        <circle cx="100" cy="85" r="4" fill="#D99B26" />
        <path d="M85 138 Q66 132 58 126" stroke="#145374" strokeWidth="1.5" />
        <circle cx="56" cy="125" r="3.5" fill="#D99B26" />
      </g>

      {/* Right Botanical Mosaic Vine (Mirrored) */}
      <g transform="translate(420, 0) scale(-1, 1)" opacity="0.92">
        <path
          d="M115 185 Q75 145 65 45"
          stroke="#145374"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <path d="M65 45 Q52 28 65 12 Q78 28 65 45 Z" fill="#2E7D6B" />
        <path d="M68 72 Q44 62 34 46 Q56 48 68 72 Z" fill="#4FA3A5" />
        <path d="M70 84 Q92 70 104 54 Q82 58 70 84 Z" fill="#145374" />
        <path d="M76 114 Q48 106 36 90 Q60 92 76 114 Z" fill="#72A87E" />
        <path d="M80 124 Q104 110 116 94 Q92 98 80 124 Z" fill="#2E7D6B" />
        <path d="M92 154 Q62 150 48 136 Q74 134 92 154 Z" fill="#145374" />
        <path d="M73 98 Q92 92 98 86" stroke="#145374" strokeWidth="1.5" />
        <circle cx="100" cy="85" r="4" fill="#D99B26" />
        <path d="M85 138 Q66 132 58 126" stroke="#145374" strokeWidth="1.5" />
        <circle cx="56" cy="125" r="3.5" fill="#D99B26" />
      </g>

      {/* Center Concentric Mosaic Wheel */}
      <g transform="translate(210, 105)">
        <circle
          r="86"
          stroke="#D99B26"
          strokeWidth="1.2"
          strokeDasharray="3 4"
          opacity="0.75"
        />

        {outerTiles.map((_, i) => {
          const angle = (i * 360) / outerTiles.length;
          return (
            <g key={`o-${i}`} transform={`rotate(${angle})`}>
              <rect
                x="-6.5"
                y="-76"
                width="13"
                height="15"
                rx="3"
                fill={i % 2 === 0 ? '#145374' : '#1D7898'}
              />
            </g>
          );
        })}

        {middleTiles.map((_, i) => {
          const angle = (i * 360) / middleTiles.length;
          return (
            <g key={`m-${i}`} transform={`rotate(${angle})`}>
              <rect
                x="-6"
                y="-56"
                width="12"
                height="14"
                rx="3"
                fill={i % 2 === 0 ? '#72A87E' : '#4E9478'}
              />
            </g>
          );
        })}

        {innerTiles.map((_, i) => {
          const angle = (i * 360) / innerTiles.length;
          return (
            <g key={`i-${i}`} transform={`rotate(${angle})`}>
              <rect
                x="-5.5"
                y="-37"
                width="11"
                height="13"
                rx="3"
                fill={i % 2 === 0 ? '#4FA3A5' : '#2E7D6B'}
              />
            </g>
          );
        })}

        <polygon
          points="0,-19 4,-4 19,0 4,4 0,19 -4,4 -19,0 -4,-4"
          fill="#D99B26"
        />
        <polygon
          points="-10,-10 0,-3 10,-10 3,0 10,10 0,3 -10,10 -3,0"
          fill="#E8B954"
        />
      </g>
    </svg>
  );
}

/* Numbered Mosaic Ring Badge */
export function MosaicNumberBadge({ number, tone = 'ocean' }) {
  const palettes = {
    ocean: ['#145374', '#1D7898', '#4FA3A5', '#145374'],
    teal: ['#2E7D6B', '#4FA3A5', '#72A87E', '#2E7D6B'],
    gold: ['#D99B26', '#2E7D6B', '#4FA3A5', '#145374']
  };
  const colors = palettes[tone] || palettes.ocean;
  const segments = Array.from({ length: 12 });

  return (
    <div className="relative w-14 h-14 flex items-center justify-center shrink-0">
      <svg viewBox="0 0 64 64" className="w-full h-full" aria-hidden="true">
        <g transform="translate(32, 32)">
          {segments.map((_, idx) => {
            const angle = idx * 30;
            return (
              <g key={idx} transform={`rotate(${angle})`}>
                <rect
                  x="-4.5"
                  y="-29"
                  width="9"
                  height="9"
                  rx="2"
                  fill={colors[idx % colors.length]}
                />
              </g>
            );
          })}
        </g>
        <circle cx="32" cy="32" r="18" fill="#FAF7F0" stroke="#E5DEC9" strokeWidth="1.5" />
      </svg>
      <span className="absolute font-editorial font-bold text-xl text-be-gold">
        {number}
      </span>
    </div>
  );
}
