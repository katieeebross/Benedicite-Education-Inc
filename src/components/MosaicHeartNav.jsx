import React, { useState } from 'react';
import { MOSAIC_SECTIONS } from '../data/mosaicData';
import { ArrowRight, Sparkles } from 'lucide-react';

const FALLBACK_SECTIONS = [
  {
    id: 'our-story',
    title: 'Our Story',
    subtitle: 'The heart behind BE',
    color: '#0F5C99',
    description:
      'Built on Connect, Trust, and Evolve—a community of builders, athletes, musicians, writers, scientists, peacemakers, humanists, and environmentalists.'
  },
  {
    id: 'programs',
    title: 'Programs',
    subtitle: 'Every learner has a unique path',
    color: '#2E7D6B',
    description:
      'Multi-age environments spanning PK1 (ages 2½–6), Elementary (ages 6–12), and Adolescent Middle & High School (ages 12–18).'
  },
  {
    id: 'learning-maps',
    title: 'Learning Maps',
    subtitle: "Learning isn't linear. It's a mosaic",
    color: '#1BA3A8',
    description:
      'Interactive guide to our Continuum, Learner Profile, Individualized Learning Plan, Learning Anchors, BE Lenses, and Rings of Responsibility.'
  },
  {
    id: 'admissions',
    title: 'Admissions',
    subtitle: 'Choosing a school should feel welcoming',
    color: '#D99B26',
    description:
      'Schedule a personal tour, book a student visit day, and explore flexible tuition plans and multi-child family discounts.'
  },
  {
    id: 'student-life',
    title: 'Student Life',
    subtitle: 'Life beyond the classroom',
    color: '#187795',
    description:
      'Environmental learning, STL public art explorations, Running Club, ASL, Geometry City, service, wellness, and student leadership.'
  },
  {
    id: 'resources',
    title: 'Resources',
    subtitle: 'Everything families need, all in one place',
    color: '#3A9364',
    description:
      '2026–2027 School Calendar, Family Handbook, Learning Mosaic Guide, and PTO family involvement.'
  }
];

const HOVER_CALLOUT_POSITIONS = {
  'our-story': { top: '11%', left: '28%' },
  programs: { top: '11%', left: '72%' },
  'learning-maps': { top: '39%', left: '50%' },
  'student-life': { top: '53%', left: '23%' },
  resources: { top: '53%', left: '77%' },
  admissions: { top: '79%', left: '50%' }
};

function BotanicalMosaicBranch({ mirror = false }) {
  return (
    <g transform={mirror ? 'translate(680, 0) scale(-1, 1)' : undefined}>
      <path
        d="M174 378 C122 332, 92 252, 86 112"
        stroke="#104978"
        strokeWidth="3.2"
        strokeLinecap="round"
        fill="none"
      />
      <path d="M86 112 C72 88, 76 62, 92 44 C104 66, 102 92, 86 112 Z" fill="url(#leafSageBlue)" />
      <path d="M89 106 L91 54" stroke="#0F4C75" strokeWidth="1.2" opacity="0.55" />

      <path d="M86 146 C58 134, 42 114, 34 90 C60 96, 78 116, 86 146 Z" fill="url(#leafTeal)" />
      <path d="M82 142 L42 98" stroke="#0F4C75" strokeWidth="1.2" opacity="0.55" />

      <path d="M88 158 C114 138, 128 114, 134 88 C110 98, 94 122, 88 158 Z" fill="url(#leafSageBlue)" />
      <path d="M90 152 L126 98" stroke="#0F4C75" strokeWidth="1.2" opacity="0.55" />

      <path d="M90 198 C56 190, 34 172, 22 148 C52 152, 76 170, 90 198 Z" fill="url(#leafSageBlue)" />
      <path d="M85 194 L32 156" stroke="#0F4C75" strokeWidth="1.2" opacity="0.55" />

      <path d="M95 218 C126 198, 144 172, 150 144 C122 154, 104 180, 95 218 Z" fill="url(#leafTeal)" />
      <path d="M98 212 L142 154" stroke="#0F4C75" strokeWidth="1.2" opacity="0.55" />

      <path d="M104 256 C68 252, 42 236, 26 214 C58 214, 86 230, 104 256 Z" fill="url(#leafOcean)" />
      <path d="M98 252 L36 220" stroke="#0B3B60" strokeWidth="1.2" opacity="0.55" />

      <path d="M116 284 C146 268, 166 244, 174 218 C146 226, 126 248, 116 284 Z" fill="url(#leafOcean)" />
      <path d="M120 278 L166 226" stroke="#0B3B60" strokeWidth="1.2" opacity="0.55" />

      <path d="M132 324 C96 326, 68 314, 48 294 C80 290, 110 302, 132 324 Z" fill="url(#leafOcean)" />
      <path d="M126 320 L58 298" stroke="#0B3B60" strokeWidth="1.2" opacity="0.55" />

      <path d="M138 334 C154 328, 166 320, 174 312" stroke="#104978" strokeWidth="1.8" fill="none" />
      <circle cx="176" cy="310" r="5.5" fill="url(#berryGold)" />

      <path d="M152 354 C142 344, 134 338, 126 334" stroke="#104978" strokeWidth="1.8" fill="none" />
      <circle cx="123" cy="333" r="5" fill="url(#berryOcean)" />

      <path d="M158 362 C146 360, 136 360, 128 362" stroke="#104978" strokeWidth="1.8" fill="none" />
      <circle cx="124" cy="363" r="5.5" fill="url(#berryGold)" />
    </g>
  );
}

/* Angled Stained-Glass Typography fitted directly inside each region's enlarged tile (no ovals) */
function AngledTileLabel({ x, y, lines, rotate = 0, fontSize = 12, isHighlighted }) {
  return (
    <g transform={`translate(${x}, ${y}) rotate(${rotate})`} style={{ pointerEvents: 'none' }}>
      <g
        style={{
          transform: isHighlighted ? 'scale(1.2)' : 'scale(1)',
          transformOrigin: '0px 0px',
          transition: 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1)'
        }}
      >
        {lines.map((line, index) => {
          const yOffset =
            lines.length === 1
              ? 4
              : index === 0
              ? -3
              : 11.5;
          return (
            <text
              key={index}
              x="0"
              y={yOffset}
              textAnchor="middle"
              fill={isHighlighted ? '#F9D978' : '#FAF7F0'}
              fontSize={fontSize}
              fontWeight="800"
              letterSpacing="0.03em"
              style={{
                paintOrder: 'stroke',
                stroke: 'rgba(10, 35, 56, 0.6)',
                strokeWidth: '2.2px',
                strokeLinejoin: 'round'
              }}
            >
              {line}
            </text>
          );
        })}
      </g>
    </g>
  );
}

export default function MosaicHeartNav({ activeSection, onSelectSection }) {
  const sections =
    Array.isArray(MOSAIC_SECTIONS) && MOSAIC_SECTIONS.length > 0
      ? MOSAIC_SECTIONS
      : FALLBACK_SECTIONS;

  const [hoveredId, setHoveredId] = useState(null);

  const currentSectionId =
    hoveredId || (activeSection && activeSection !== 'home' ? activeSection : 'our-story');
  const activeDetails =
    sections.find((s) => s.id === currentSectionId) || sections[0];
  const hoveredDetails = hoveredId
    ? sections.find((s) => s.id === hoveredId)
    : null;

  const isSectionHighlighted = (sectionId) =>
    hoveredId === sectionId || activeSection === sectionId;

  const getRegionProps = (sectionId) => {
    const isHighlighted = isSectionHighlighted(sectionId);
    const isDimmed = hoveredId && hoveredId !== sectionId;
    return {
      onMouseEnter: () => setHoveredId(sectionId),
      onMouseLeave: () => setHoveredId(null),
      onClick: () => onSelectSection(sectionId),
      role: 'button',
      tabIndex: 0,
      onKeyDown: (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelectSection(sectionId);
        }
      },
      className: 'cursor-pointer transition-all duration-300 focus:outline-none',
      style: {
        opacity: isDimmed ? 0.52 : 1,
        filter: isHighlighted
          ? 'brightness(1.14) drop-shadow(0px 6px 14px rgba(20,83,116,0.32))'
          : 'none',
        transform: isHighlighted ? 'scale(1.018)' : 'scale(1)',
        transformOrigin: '340px 210px'
      }
    };
  };

  const getTileStrokeProps = (sectionId) => {
    const isHighlighted = isSectionHighlighted(sectionId);
    return {
      stroke: isHighlighted ? '#F6C84C' : '#FAF7F0',
      strokeWidth: isHighlighted ? '2.2' : '1.4',
      strokeLinejoin: 'round'
    };
  };

  const calloutPos = hoveredId ? HOVER_CALLOUT_POSITIONS[hoveredId] : null;

  return (
    <div className="relative bg-be-cream/95 backdrop-blur-md border-2 border-be-sand rounded-[2.25rem] p-4 sm:p-5 lg:p-6 shadow-xl overflow-hidden">
      <div
        className="pointer-events-none absolute -top-14 -left-14 w-52 h-52 rounded-full opacity-35 blur-3xl"
        style={{ background: 'radial-gradient(circle, #4FA3A5, transparent 70%)' }}
      />
      <div
        className="pointer-events-none absolute -bottom-14 -right-14 w-52 h-52 rounded-full opacity-35 blur-3xl"
        style={{ background: 'radial-gradient(circle, #145374, transparent 70%)' }}
      />

      {/* Compact Top Interactive Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5 pb-2 border-b border-be-sand/80">
        <span className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-bold uppercase tracking-[0.2em] text-be-teal">
          <Sparkles className="w-3.5 h-3.5 text-be-gold" />
          Interactive BE Mosaic Navigation
        </span>
        <span className="text-[11px] sm:text-xs font-semibold text-be-ocean">
          Click any section of the heart to explore
        </span>
      </div>

      {/* Sized Stained-Glass Heart SVG so entire hero fits on screen without scrolling */}
      <div className="relative w-full max-w-[660px] mx-auto">
        {hoveredDetails && calloutPos && (
          <div
            className="pointer-events-none absolute z-20 -translate-x-1/2 -translate-y-1/2 transition-all duration-200"
            style={{ top: calloutPos.top, left: calloutPos.left }}
          >
            <div className="bg-be-oceanDark/95 text-be-cream backdrop-blur-md border-2 border-be-gold shadow-2xl rounded-2xl px-3.5 py-2 text-center min-w-[175px] max-w-[230px]">
              <p className="text-[10px] font-bold uppercase tracking-widest text-be-goldLight">
                Explore Section →
              </p>
              <p className="font-editorial font-bold text-sm sm:text-base text-white leading-tight mt-0.5">
                {hoveredDetails.title}
              </p>
              <p className="text-[11px] text-be-cream/90 leading-snug mt-0.5">
                {hoveredDetails.subtitle}
              </p>
            </div>
          </div>
        )}

        <svg
          viewBox="15 32 650 380"
          className="w-full h-auto max-h-[50vh] select-none"
          role="img"
          aria-label="Interactive Benedicite Education Stained-Glass Mosaic Heart Navigation"
        >
          <defs>
            <linearGradient id="stoneOurStory" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#0C4A7E" />
              <stop offset="55%" stopColor="#1463A3" />
              <stop offset="100%" stopColor="#1D7CC2" />
            </linearGradient>

            <linearGradient id="stonePrograms" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#1E685C" />
              <stop offset="55%" stopColor="#2E7D6B" />
              <stop offset="100%" stopColor="#439B84" />
            </linearGradient>

            <linearGradient id="stoneLearningMaps" x1="0" y1="1" x2="1" y2="0">
              <stop offset="0%" stopColor="#358863" />
              <stop offset="55%" stopColor="#4FA379" />
              <stop offset="100%" stopColor="#72BD91" />
            </linearGradient>

            <linearGradient id="stoneStudentLife" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#117D8E" />
              <stop offset="50%" stopColor="#219EA8" />
              <stop offset="100%" stopColor="#46B8BD" />
            </linearGradient>

            <linearGradient id="stoneResources" x1="1" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#156B8C" />
              <stop offset="55%" stopColor="#2286A6" />
              <stop offset="100%" stopColor="#3DA4BD" />
            </linearGradient>

            <linearGradient id="stoneAdmissions" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#0A3E6B" />
              <stop offset="55%" stopColor="#125891" />
              <stop offset="100%" stopColor="#1A73B5" />
            </linearGradient>

            <linearGradient id="leafSageBlue" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#5AA882" />
              <stop offset="100%" stopColor="#187BA0" />
            </linearGradient>
            <linearGradient id="leafTeal" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#22999E" />
              <stop offset="100%" stopColor="#105E96" />
            </linearGradient>
            <linearGradient id="leafOcean" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#1B82B8" />
              <stop offset="100%" stopColor="#0D4B82" />
            </linearGradient>
            <radialGradient id="berryGold" cx="35%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#F5CA5C" />
              <stop offset="65%" stopColor="#D9931E" />
              <stop offset="100%" stopColor="#9C6208" />
            </radialGradient>
            <radialGradient id="berryOcean" cx="35%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#52B2D8" />
              <stop offset="100%" stopColor="#0D4B82" />
            </radialGradient>
          </defs>

          <BotanicalMosaicBranch mirror={false} />
          <BotanicalMosaicBranch mirror={true} />

          {/* REGION 1: OUR STORY (Enlarged main upper-left stone with angled label) */}
          <g {...getRegionProps('our-story')}>
            <title>Our Story — The heart behind BE</title>
            <path d="M278 42 C256 36, 236 40, 220 50 L232 78 L282 70 Z" fill="url(#stoneOurStory)" {...getTileStrokeProps('our-story')} />
            <path d="M286 44 L318 68 L302 98 L288 76 Z" fill="url(#stoneOurStory)" {...getTileStrokeProps('our-story')} />
            <path d="M212 56 C192 70, 178 90, 172 112 L206 120 L224 88 Z" fill="url(#stoneOurStory)" {...getTileStrokeProps('our-story')} />
            {/* Enlarged Feature Tile for "Our Story" (tilted -14 deg) */}
            <path d="M228 84 L286 74 L294 114 L214 132 Z" fill="url(#stoneOurStory)" {...getTileStrokeProps('our-story')} />
            <path d="M294 84 L326 110 L312 142 L296 120 Z" fill="url(#stoneOurStory)" {...getTileStrokeProps('our-story')} />
            <path d="M170 120 C166 142, 168 164, 174 184 L212 176 L208 134 Z" fill="url(#stoneOurStory)" {...getTileStrokeProps('our-story')} />
            <path d="M216 138 L248 130 L254 176 L218 174 Z" fill="url(#stoneOurStory)" {...getTileStrokeProps('our-story')} />
            <AngledTileLabel
              x={255}
              y={104}
              lines={['Our Story']}
              rotate={-13}
              fontSize={12.5}
              isHighlighted={isSectionHighlighted('our-story')}
            />
          </g>

          {/* REGION 2: PROGRAMS (Enlarged main upper-right stone with angled label) */}
          <g {...getRegionProps('programs')}>
            <title>Programs — Every learner has a unique path</title>
            <path d="M402 42 C424 36, 444 40, 460 50 L448 78 L398 70 Z" fill="url(#stonePrograms)" {...getTileStrokeProps('programs')} />
            <path d="M394 44 L362 68 L378 98 L392 76 Z" fill="url(#stonePrograms)" {...getTileStrokeProps('programs')} />
            <path d="M468 56 C488 70, 502 90, 508 112 L474 120 L456 88 Z" fill="url(#stonePrograms)" {...getTileStrokeProps('programs')} />
            {/* Enlarged Feature Tile for "Programs" (tilted +13 deg) */}
            <path d="M452 84 L394 74 L386 114 L466 132 Z" fill="url(#stonePrograms)" {...getTileStrokeProps('programs')} />
            <path d="M386 84 L354 110 L368 142 L384 120 Z" fill="url(#stonePrograms)" {...getTileStrokeProps('programs')} />
            <path d="M510 120 C514 142, 512 164, 506 184 L468 176 L472 134 Z" fill="url(#stonePrograms)" {...getTileStrokeProps('programs')} />
            <path d="M464 138 L432 130 L426 176 L462 174 Z" fill="url(#stonePrograms)" {...getTileStrokeProps('programs')} />
            <AngledTileLabel
              x={425}
              y={104}
              lines={['Programs']}
              rotate={13}
              fontSize={12.5}
              isHighlighted={isSectionHighlighted('programs')}
            />
          </g>

          {/* REGION 3: LEARNING MAPS (Enlarged center-bottom jade stone under the gold star) */}
          <g {...getRegionProps('learning-maps')}>
            <title>Learning Maps — Learning isn't linear. It's a mosaic</title>
            <path d="M254 140 L288 126 L306 156 L266 176 Z" fill="url(#stoneLearningMaps)" {...getTileStrokeProps('learning-maps')} />
            <path d="M426 140 L392 126 L374 156 L414 176 Z" fill="url(#stoneLearningMaps)" {...getTileStrokeProps('learning-maps')} />
            <path d="M258 184 L292 182 L284 214 L256 210 Z" fill="url(#stoneLearningMaps)" {...getTileStrokeProps('learning-maps')} />
            <path d="M422 184 L388 182 L396 214 L424 210 Z" fill="url(#stoneLearningMaps)" {...getTileStrokeProps('learning-maps')} />
            {/* Enlarged Center Feature Stone for "Learning Maps" */}
            <path d="M292 218 L340 212 L388 218 L376 266 L340 276 L304 266 Z" fill="url(#stoneLearningMaps)" {...getTileStrokeProps('learning-maps')} />
            <AngledTileLabel
              x={340}
              y={243}
              lines={['Learning', 'Maps']}
              rotate={0}
              fontSize={12}
              isHighlighted={isSectionHighlighted('learning-maps')}
            />
          </g>

          {/* REGION 4: STUDENT LIFE (Enlarged lower-left wing stone tilted along heart curve) */}
          <g {...getRegionProps('student-life')}>
            <title>Student Life — Life beyond the classroom</title>
            <path d="M176 192 C180 208, 186 224, 194 238 L224 224 L214 184 Z" fill="url(#stoneStudentLife)" {...getTileStrokeProps('student-life')} />
            <path d="M220 184 L250 184 L250 216 L230 222 Z" fill="url(#stoneStudentLife)" {...getTileStrokeProps('student-life')} />
            {/* Enlarged Feature Tile for "Student Life" (tilted +36 deg along left heart edge) */}
            <path d="M198 244 C214 272, 234 298, 256 322 L288 292 L248 224 Z" fill="url(#stoneStudentLife)" {...getTileStrokeProps('student-life')} />
            <path d="M254 224 L294 236 L290 284 L254 224 Z" fill="url(#stoneStudentLife)" {...getTileStrokeProps('student-life')} />
            <AngledTileLabel
              x={244}
              y={272}
              lines={['Student', 'Life']}
              rotate={36}
              fontSize={12}
              isHighlighted={isSectionHighlighted('student-life')}
            />
          </g>

          {/* REGION 5: RESOURCES (Enlarged lower-right wing stone tilted along heart curve) */}
          <g {...getRegionProps('resources')}>
            <title>Resources — Everything families need, all in one place</title>
            <path d="M504 192 C500 208, 494 224, 486 238 L456 224 L466 184 Z" fill="url(#stoneResources)" {...getTileStrokeProps('resources')} />
            <path d="M460 184 L430 184 L430 216 L450 222 Z" fill="url(#stoneResources)" {...getTileStrokeProps('resources')} />
            {/* Enlarged Feature Tile for "Resources" (tilted -36 deg along right heart edge) */}
            <path d="M482 244 C466 272, 446 298, 424 322 L392 292 L432 224 Z" fill="url(#stoneResources)" {...getTileStrokeProps('resources')} />
            <path d="M426 224 L386 236 L390 284 L426 224 Z" fill="url(#stoneResources)" {...getTileStrokeProps('resources')} />
            <AngledTileLabel
              x={436}
              y={274}
              lines={['Resources']}
              rotate={-36}
              fontSize={12}
              isHighlighted={isSectionHighlighted('resources')}
            />
          </g>

          {/* REGION 6: ADMISSIONS (Enlarged bottom diamond keystone for "Admissions") */}
          <g {...getRegionProps('admissions')}>
            <title>Admissions — Choosing a school should feel welcoming</title>
            <path d="M294 272 L322 280 L306 318 L286 300 Z" fill="url(#stoneAdmissions)" {...getTileStrokeProps('admissions')} />
            <path d="M386 272 L358 280 L374 318 L394 300 Z" fill="url(#stoneAdmissions)" {...getTileStrokeProps('admissions')} />
            <path d="M262 328 C276 342, 290 356, 306 368 L316 346 L284 306 Z" fill="url(#stoneAdmissions)" {...getTileStrokeProps('admissions')} />
            <path d="M418 328 C404 342, 390 356, 374 368 L364 346 L396 306 Z" fill="url(#stoneAdmissions)" {...getTileStrokeProps('admissions')} />
            {/* Enlarged Keystone Tile for "Admissions" */}
            <path d="M326 282 L340 284 L354 282 L374 344 L340 404 L306 344 Z" fill="url(#stoneAdmissions)" {...getTileStrokeProps('admissions')} />
            <AngledTileLabel
              x={340}
              y={342}
              lines={['Admissions']}
              rotate={0}
              fontSize={11.5}
              isHighlighted={isSectionHighlighted('admissions')}
            />
          </g>

          {/* CENTER FACETED 3D GOLD STAR */}
          <g
            onClick={() => onSelectSection('learning-maps')}
            onMouseEnter={() => setHoveredId('learning-maps')}
            onMouseLeave={() => setHoveredId(null)}
            className="cursor-pointer transition-transform duration-300 hover:scale-110"
            style={{ transformOrigin: '340px 176px' }}
          >
            <title>The BE Learning Mosaic — Click to explore Learning Maps</title>
            <polygon points="340,124 340,178 328,164" fill="#F6C84C" />
            <polygon points="340,124 352,164 340,178" fill="#C98212" />
            <polygon points="390,162 340,178 352,164" fill="#F4C142" />
            <polygon points="390,162 358,186 340,178" fill="#B8720B" />
            <polygon points="370,218 340,178 358,186" fill="#E8A628" />
            <polygon points="370,218 340,198 340,178" fill="#A86307" />
            <polygon points="310,218 340,198 340,178" fill="#E5A224" />
            <polygon points="310,218 322,186 340,178" fill="#B5700A" />
            <polygon points="290,162 322,186 340,178" fill="#C78012" />
            <polygon points="290,162 328,164 340,178" fill="#FAD266" />
          </g>
        </svg>
      </div>

      {/* Compact Live Hover/Active Section Preview Bar */}
      <div className="mt-2 pt-3 border-t border-be-sand flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white/70 rounded-2xl p-3.5 sm:px-5">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span
              className="w-3 h-3 rounded-full shrink-0"
              style={{ backgroundColor: activeDetails.color || '#145374' }}
            />
            <h3 className="font-editorial text-lg sm:text-xl font-bold text-be-oceanDark">
              {activeDetails.title}
            </h3>
            <span className="text-xs font-semibold text-be-teal">
              · {activeDetails.subtitle}
            </span>
          </div>
          <p className="text-xs sm:text-sm text-be-ink/85 mt-1 line-clamp-2">
            {activeDetails.description}
          </p>
        </div>

        <button
          type="button"
          onClick={() => onSelectSection(activeDetails.id)}
          className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-full bg-be-ocean text-be-cream text-xs font-bold uppercase tracking-wider hover:bg-be-oceanDark shadow-sm transition shrink-0"
        >
          Explore {activeDetails.title}
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
