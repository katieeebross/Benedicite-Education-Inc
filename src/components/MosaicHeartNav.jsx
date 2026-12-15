import React, { useState } from 'react';
import { MOSAIC_SECTIONS } from '../data/mosaicData';
import { ArrowUpRight, Sparkles } from 'lucide-react';

export default function MosaicHeartNav({ activeSection, onSelectSection }) {
  const [hoveredId, setHoveredId] = useState(null);

  const currentId = hoveredId || activeSection || 'learning-maps';
  const featured =
    MOSAIC_SECTIONS.find((s) => s.id === currentId) || MOSAIC_SECTIONS[0];

  const handleTileClick = (id) => {
    onSelectSection(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="relative bg-be-cream/90 border border-be-sand rounded-[2rem] p-6 sm:p-8 shadow-sm">
      {/* Subtle Garden+Gather style botanical corner flourish */}
      <div className="flex items-center justify-between mb-4">
        <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.16em] text-be-teal">
          <Sparkles className="w-3.5 h-3.5 text-be-gold" />
          Interactive Mosaic Roadmap
        </span>
        <span className="text-xs text-be-muted">Click any tile to explore</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        {/* Interactive SVG Heart */}
        <div className="md:col-span-7 flex justify-center">
          <svg
            viewBox="0 0 420 380"
            className="w-full max-w-[360px] drop-shadow-sm select-none"
            role="img"
            aria-label="Interactive BE Learning Mosaic Heart Navigation"
          >
            <defs>
              <linearGradient id="tileOcean" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#1B6B93" />
                <stop offset="100%" stopColor="#145374" />
              </linearGradient>
              <linearGradient id="tileTeal" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#4FA3A5" />
                <stop offset="100%" stopColor="#2E7D6B" />
              </linearGradient>
              <linearGradient id="tileSage" x1="0" y1="1" x2="1" y2="0">
                <stop offset="0%" stopColor="#3B8E7A" />
                <stop offset="100%" stopColor="#65B8A6" />
              </linearGradient>
              <linearGradient id="tileGold" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#EBB446" />
                <stop offset="100%" stopColor="#D99B26" />
              </linearGradient>
            </defs>

            {/* Left Botanical Stem */}
            <g stroke="#2E7D6B" strokeWidth="2" fill="none" opacity="0.75">
              <path d="M55 315 Q25 230 48 145" />
              <path d="M42 260 Q18 245 16 225 Q36 232 42 260 Z" fill="#4FA3A5" />
              <path d="M39 205 Q14 190 14 168 Q34 176 39 205 Z" fill="#2E7D6B" />
              <circle cx="48" cy="138" r="4.5" fill="#D99B26" stroke="none" />
            </g>

            {/* Right Botanical Stem */}
            <g stroke="#2E7D6B" strokeWidth="2" fill="none" opacity="0.75">
              <path d="M365 315 Q395 230 372 145" />
              <path d="M378 260 Q402 245 404 225 Q384 232 378 260 Z" fill="#4FA3A5" />
              <path d="M381 205 Q406 190 406 168 Q386 176 381 205 Z" fill="#2E7D6B" />
              <circle cx="372" cy="138" r="4.5" fill="#D99B26" stroke="none" />
            </g>

            {/* Tile 1: Top-Left Lobe -> Our Story */}
            <g
              className="mosaic-tile"
              onMouseEnter={() => setHoveredId('our-story')}
              onMouseLeave={() => setHoveredId(null)}
              onClick={() => handleTileClick('our-story')}
            >
              <path
                d="M204 102 C182 54, 108 48, 84 108 C74 134, 82 162, 98 184 L162 156 L204 136 Z"
                fill="url(#tileOcean)"
                stroke="#FAF7F0"
                strokeWidth="5"
                strokeLinejoin="round"
              />
              <text x="135" y="122" fill="#FAF7F0" fontSize="12" fontWeight="700" textAnchor="middle">
                OUR
              </text>
              <text x="135" y="137" fill="#FAF7F0" fontSize="12" fontWeight="700" textAnchor="middle">
                STORY
              </text>
            </g>

            {/* Tile 2: Top-Right Lobe -> Programs */}
            <g
              className="mosaic-tile"
              onMouseEnter={() => setHoveredId('programs')}
              onMouseLeave={() => setHoveredId(null)}
              onClick={() => handleTileClick('programs')}
            >
              <path
                d="M216 102 C238 54, 312 48, 336 108 C346 134, 338 162, 322 184 L258 156 L216 136 Z"
                fill="url(#tileTeal)"
                stroke="#FAF7F0"
                strokeWidth="5"
                strokeLinejoin="round"
              />
              <text x="285" y="129" fill="#FAF7F0" fontSize="12" fontWeight="700" textAnchor="middle">
                PROGRAMS
              </text>
            </g>

            {/* Tile 3: Mid-Left -> Learning Maps */}
            <g
              className="mosaic-tile"
              onMouseEnter={() => setHoveredId('learning-maps')}
              onMouseLeave={() => setHoveredId(null)}
              onClick={() => handleTileClick('learning-maps')}
            >
              <path
                d="M98 184 L162 156 L172 222 L128 258 C108 234, 96 208, 98 184 Z"
                fill="url(#tileSage)"
                stroke="#FAF7F0"
                strokeWidth="5"
                strokeLinejoin="round"
              />
              <text x="134" y="203" fill="#FAF7F0" fontSize="11" fontWeight="700" textAnchor="middle">
                LEARNING
              </text>
              <text x="134" y="217" fill="#FAF7F0" fontSize="11" fontWeight="700" textAnchor="middle">
                MAPS
              </text>
            </g>

            {/* Tile 4: Mid-Right -> Admissions */}
            <g
              className="mosaic-tile"
              onMouseEnter={() => setHoveredId('admissions')}
              onMouseLeave={() => setHoveredId(null)}
              onClick={() => handleTileClick('admissions')}
            >
              <path
                d="M322 184 L258 156 L248 222 L292 258 C312 234, 324 208, 322 184 Z"
                fill="url(#tileOcean)"
                stroke="#FAF7F0"
                strokeWidth="5"
                strokeLinejoin="round"
              />
              <text x="286" y="210" fill="#FAF7F0" fontSize="11" fontWeight="700" textAnchor="middle">
                ADMISSIONS
              </text>
            </g>

            {/* Tile 5: Bottom-Left -> Student Life */}
            <g
              className="mosaic-tile"
              onMouseEnter={() => setHoveredId('student-life')}
              onMouseLeave={() => setHoveredId(null)}
              onClick={() => handleTileClick('student-life')}
            >
              <path
                d="M128 258 L172 222 L210 250 L210 338 C178 312, 148 284, 128 258 Z"
                fill="url(#tileTeal)"
                stroke="#FAF7F0"
                strokeWidth="5"
                strokeLinejoin="round"
              />
              <text x="174" y="276" fill="#FAF7F0" fontSize="11" fontWeight="700" textAnchor="middle">
                STUDENT
              </text>
              <text x="174" y="290" fill="#FAF7F0" fontSize="11" fontWeight="700" textAnchor="middle">
                LIFE
              </text>
            </g>

            {/* Tile 6: Bottom-Right -> Resources */}
            <g
              className="mosaic-tile"
              onMouseEnter={() => setHoveredId('resources')}
              onMouseLeave={() => setHoveredId(null)}
              onClick={() => handleTileClick('resources')}
            >
              <path
                d="M292 258 L248 222 L210 250 L210 338 C242 312, 272 284, 292 258 Z"
                fill="url(#tileSage)"
                stroke="#FAF7F0"
                strokeWidth="5"
                strokeLinejoin="round"
              />
              <text x="247" y="283" fill="#FAF7F0" fontSize="10.5" fontWeight="700" textAnchor="middle">
                RESOURCES
              </text>
            </g>

            {/* Centerpiece Tile: Heart of BE (Home / Journey Selector) */}
            <g
              className="mosaic-tile"
              onMouseEnter={() => setHoveredId('learning-maps')}
              onClick={() => handleTileClick('journey-finder')}
            >
              <polygon
                points="210,136 258,164 248,222 210,248 172,222 162,164"
                fill="url(#tileGold)"
                stroke="#FAF7F0"
                strokeWidth="5"
                strokeLinejoin="round"
              />
              <text x="210" y="187" fill="#1C2B33" fontSize="12" fontWeight="800" textAnchor="middle">
                HEART
              </text>
              <text x="210" y="202" fill="#1C2B33" fontSize="11" fontWeight="700" textAnchor="middle">
                OF BE
              </text>
            </g>
          </svg>
        </div>

        {/* Live Tile Preview Card */}
        <div className="md:col-span-5 bg-be-parchment/90 border border-be-sand rounded-2xl p-5 flex flex-col justify-between min-h-[235px]">
          <div>
            <span
              className="inline-block w-3 h-3 rounded-full mb-3"
              style={{ backgroundColor: featured.color }}
            />
            <p className="text-xs uppercase tracking-widest text-be-muted font-semibold">
              {featured.subtitle}
            </p>
            <h3 className="font-editorial text-2xl font-bold text-be-oceanDark mt-1">
              {featured.title}
            </h3>
            <p className="text-sm text-be-ink/80 mt-2.5 leading-relaxed">
              {featured.description}
            </p>
          </div>

          <button
            onClick={() => handleTileClick(featured.id)}
            className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-be-ocean hover:text-be-teal transition-colors"
          >
            Explore {featured.title}
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
