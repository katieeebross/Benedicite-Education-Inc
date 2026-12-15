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

/* Coordinates for floating hover callout over each region */
const HOVER_CALLOUT_POSITIONS = {
  'our-story': { top: '11%', left: '28%' },
  programs: { top: '11%', left: '72%' },
  'learning-maps': { top: '40%', left: '50%' },
  'student-life': { top: '53%', left: '24%' },
  resources: { top: '53%', left: '76%' },
  admissions: { top: '79%', left: '50%' }
};

/* Color-matched translucent backing tones for each mosaic cluster */
const REGION_BADGE_TONES = {
  'our-story': {
    bg: 'rgba(12, 74, 126, 0.56)',
    bgHover: 'rgba(12, 74, 126, 0.88)',
    border: 'rgba(250, 247, 240, 0.48)'
  },
  programs: {
    bg: 'rgba(30, 104, 92, 0.56)',
    bgHover: 'rgba(30, 104, 92, 0.88)',
    border: 'rgba(250, 247, 240, 0.48)'
  },
  'learning-maps': {
    bg: 'rgba(46, 125, 92, 0.56)',
    bgHover: 'rgba(46, 125, 92, 0.88)',
    border: 'rgba(250, 247, 240, 0.48)'
  },
  'student-life': {
    bg: 'rgba(17, 125, 142, 0.56)',
    bgHover: 'rgba(17, 125, 142, 0.88)',
    border: 'rgba(250, 247, 240, 0.48)'
  },
  resources: {
    bg: 'rgba(21, 107, 140, 0.56)',
    bgHover: 'rgba(21, 107, 140, 0.88)',
    border: 'rgba(250, 247, 240, 0.48)'
  },
  admissions: {
    bg: 'rgba(10, 62, 107, 0.58)',
    bgHover: 'rgba(10, 62, 107, 0.88)',
    border: 'rgba(250, 247, 240, 0.48)'
  }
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

/* Integrated Stained-Glass Typography with Color-Matched Translucent Backing & Dock Magnification */
function IntegratedMosaicLabel({ x, y, lines, sectionId, isHighlighted }) {
  const tone = REGION_BADGE_TONES[sectionId] || REGION_BADGE_TONES['our-story'];

  return (
    <g transform={`translate(${x}, ${y})`} style={{ pointerEvents: 'none' }}>
      <g
        style={{
          transform: isHighlighted ? 'translateY(-4px) scale(1.26)' : 'translateY(0px) scale(1)',
          transformOrigin: '0px 0px',
          transition: 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1)'
        }}
      >
        <ellipse
          cx="0"
          cy={lines.length > 1 ? 2 : -1}
          rx={lines.length > 1 ? 46 : 50}
          ry={lines.length > 1 ? 22 : 16}
          fill={isHighlighted ? tone.bgHover : tone.bg}
          stroke={isHighlighted ? '#F6C84C' : tone.border}
          strokeWidth={isHighlighted ? '1.8' : '1'}
          style={{ transition: 'fill 200ms ease, stroke 200ms ease' }}
        />

        {lines.map((line, index) => {
          const yOffset =
            lines.length === 1
              ? 4.5
              : index === 0
              ? -3.5
              : 13;
          return (
            <text
              key={index}
              x="0"
              y={yOffset}
              textAnchor="middle"
              fill={isHighlighted ? '#F9D978' : '#FAF7F0'}
              fontSize="13.5"
              fontWeight="800"
              letterSpacing="0.04em"
              style={{
                paintOrder: 'stroke',
                stroke: 'rgba(10, 35, 56, 0.65)',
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
          ? 'brightness(1.14) drop-shadow(0px 8px 18px rgba(20,83,116,0.34))'
          : 'none',
        transform: isHighlighted ? 'scale(1.02)' : 'scale(1)',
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
    <div className="relative bg-be-cream/95 backdrop-blur-md border-2 border-be-sand rounded-[2.75rem] p-6 sm:p-10 lg:p-12 shadow-xl overflow-hidden">
      {/* Ambient watercolor corner glows */}
      <div
        className="pointer-events-none absolute -top-16 -left-16 w-64 h-64 rounded-full opacity-40 blur-3xl"
        style={{ background: 'radial-gradient(circle, #4FA3A5, transparent 70%)' }}
      />
      <div
        className="pointer-events-none absolute -bottom-16 -right-16 w-64 h-64 rounded-full opacity-40 blur-3xl"
        style={{ background: 'radial-gradient(circle, #145374, transparent 70%)' }}
      />

      {/* Top Interactive Navigation Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4 pb-3 border-b border-be-sand/80">
        <span className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-be-teal">
          <Sparkles className="w-4 h-4 text-be-gold" />
          Interactive BE Mosaic Navigation
        </span>
        <span className="text-xs sm:text-sm font-semibold text-be-ocean">
          Click any section of the heart to explore
        </span>
      </div>

      {/* Hero-Scale Centered Stained-Glass Heart SVG */}
      <div className="relative w-full max-w-[780px] mx-auto my-2">
        {/* Floating On-Heart Hover Callout Badge */}
        {hoveredDetails && calloutPos && (
          <div
            className="pointer-events-none absolute z-20 -translate-x-1/2 -translate-y-1/2 transition-all duration-200"
            style={{ top: calloutPos.top, left: calloutPos.left }}
          >
            <div className="bg-be-oceanDark/95 text-be-cream backdrop-blur-md border-2 border-be-gold shadow-2xl rounded-2xl px-4 py-2.5 text-center min-w-[190px] max-w-[245px]">
              <p className="text-[10px] font-bold uppercase tracking-widest text-be-goldLight">
                Explore Section →
              </p>
              <p className="font-editorial font-bold text-base sm:text-lg text-white leading-tight mt-0.5">
                {hoveredDetails.title}
              </p>
              <p className="text-xs text-be-cream/90 leading-snug mt-0.5">
                {hoveredDetails.subtitle}
              </p>
            </div>
          </div>
        )}

        <svg
          viewBox="0 0 680 430"
          className="w-full h-auto select-none"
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

          {/* REGION 1: OUR STORY */}
          <g {...getRegionProps('our-story')}>
            <title>Our Story — The heart behind BE</title>
            <path d="M276 42 C256 36, 236 40, 220 50 L236 86 L282 76 Z" fill="url(#stoneOurStory)" {...getTileStrokeProps('our-story')} />
            <path d="M284 44 L318 68 L302 98 L288 78 Z" fill="url(#stoneOurStory)" {...getTileStrokeProps('our-story')} />
            <path d="M212 56 C192 70, 178 90, 172 112 L212 122 L228 92 Z" fill="url(#stoneOurStory)" {...getTileStrokeProps('our-story')} />
            <path d="M236 94 L278 84 L286 116 L246 130 Z" fill="url(#stoneOurStory)" {...getTileStrokeProps('our-story')} />
            <path d="M292 86 L326 110 L312 142 L292 120 Z" fill="url(#stoneOurStory)" {...getTileStrokeProps('our-story')} />
            <path d="M170 120 C166 142, 168 164, 174 184 L214 176 L210 130 Z" fill="url(#stoneOurStory)" {...getTileStrokeProps('our-story')} />
            <path d="M218 132 L246 138 L254 176 L220 174 Z" fill="url(#stoneOurStory)" {...getTileStrokeProps('our-story')} />
            <IntegratedMosaicLabel
              x={236}
              y={112}
              lines={['Our Story']}
              sectionId="our-story"
              isHighlighted={isSectionHighlighted('our-story')}
            />
          </g>

          {/* REGION 2: PROGRAMS */}
          <g {...getRegionProps('programs')}>
            <title>Programs — Every learner has a unique path</title>
            <path d="M404 42 C424 36, 444 40, 460 50 L444 86 L398 76 Z" fill="url(#stonePrograms)" {...getTileStrokeProps('programs')} />
            <path d="M396 44 L362 68 L378 98 L392 78 Z" fill="url(#stonePrograms)" {...getTileStrokeProps('programs')} />
            <path d="M468 56 C488 70, 502 90, 508 112 L468 122 L452 92 Z" fill="url(#stonePrograms)" {...getTileStrokeProps('programs')} />
            <path d="M444 94 L402 84 L394 116 L434 130 Z" fill="url(#stonePrograms)" {...getTileStrokeProps('programs')} />
            <path d="M388 86 L354 110 L368 142 L388 120 Z" fill="url(#stonePrograms)" {...getTileStrokeProps('programs')} />
            <path d="M510 120 C514 142, 512 164, 506 184 L466 176 L470 130 Z" fill="url(#stonePrograms)" {...getTileStrokeProps('programs')} />
            <path d="M462 132 L434 138 L426 176 L460 174 Z" fill="url(#stonePrograms)" {...getTileStrokeProps('programs')} />
            <IntegratedMosaicLabel
              x={444}
              y={112}
              lines={['Programs']}
              sectionId="programs"
              isHighlighted={isSectionHighlighted('programs')}
            />
          </g>

          {/* REGION 3: LEARNING MAPS */}
          <g {...getRegionProps('learning-maps')}>
            <title>Learning Maps — Learning isn't linear. It's a mosaic</title>
            <path d="M254 140 L288 126 L306 156 L266 176 Z" fill="url(#stoneLearningMaps)" {...getTileStrokeProps('learning-maps')} />
            <path d="M426 140 L392 126 L374 156 L414 176 Z" fill="url(#stoneLearningMaps)" {...getTileStrokeProps('learning-maps')} />
            <path d="M258 184 L294 182 L286 218 L256 214 Z" fill="url(#stoneLearningMaps)" {...getTileStrokeProps('learning-maps')} />
            <path d="M422 184 L386 182 L394 218 L424 214 Z" fill="url(#stoneLearningMaps)" {...getTileStrokeProps('learning-maps')} />
            <path d="M294 226 L326 222 L318 262 L288 254 Z" fill="url(#stoneLearningMaps)" {...getTileStrokeProps('learning-maps')} />
            <path d="M386 226 L354 222 L362 262 L392 254 Z" fill="url(#stoneLearningMaps)" {...getTileStrokeProps('learning-maps')} />
            <path d="M326 268 L354 268 L340 298 Z" fill="url(#stoneLearningMaps)" {...getTileStrokeProps('learning-maps')} />
            <IntegratedMosaicLabel
              x={340}
              y={248}
              lines={['Learning', 'Maps']}
              sectionId="learning-maps"
              isHighlighted={isSectionHighlighted('learning-maps')}
            />
          </g>

          {/* REGION 4: STUDENT LIFE */}
          <g {...getRegionProps('student-life')}>
            <title>Student Life — Life beyond the classroom</title>
            <path d="M176 192 C182 214, 192 236, 204 256 L236 238 L216 184 Z" fill="url(#stoneStudentLife)" {...getTileStrokeProps('student-life')} />
            <path d="M222 184 L250 184 L250 222 L238 232 Z" fill="url(#stoneStudentLife)" {...getTileStrokeProps('student-life')} />
            <path d="M208 264 C222 284, 238 304, 256 322 L282 296 L242 246 Z" fill="url(#stoneStudentLife)" {...getTileStrokeProps('student-life')} />
            <path d="M250 242 L282 256 L278 288 L248 250 Z" fill="url(#stoneStudentLife)" {...getTileStrokeProps('student-life')} />
            <IntegratedMosaicLabel
              x={222}
              y={248}
              lines={['Student', 'Life']}
              sectionId="student-life"
              isHighlighted={isSectionHighlighted('student-life')}
            />
          </g>

          {/* REGION 5: RESOURCES */}
          <g {...getRegionProps('resources')}>
            <title>Resources — Everything families need, all in one place</title>
            <path d="M504 192 C498 214, 488 236, 476 256 L444 238 L464 184 Z" fill="url(#stoneResources)" {...getTileStrokeProps('resources')} />
            <path d="M458 184 L430 184 L430 222 L442 232 Z" fill="url(#stoneResources)" {...getTileStrokeProps('resources')} />
            <path d="M472 264 C458 284, 442 304, 424 322 L398 296 L438 246 Z" fill="url(#stoneResources)" {...getTileStrokeProps('resources')} />
            <path d="M430 242 L398 256 L402 288 L432 250 Z" fill="url(#stoneResources)" {...getTileStrokeProps('resources')} />
            <IntegratedMosaicLabel
              x={458}
              y={248}
              lines={['Resources']}
              sectionId="resources"
              isHighlighted={isSectionHighlighted('resources')}
            />
          </g>

          {/* REGION 6: ADMISSIONS */}
          <g {...getRegionProps('admissions')}>
            <title>Admissions — Choosing a school should feel welcoming</title>
            <path d="M288 264 L318 270 L306 312 L286 298 Z" fill="url(#stoneAdmissions)" {...getTileStrokeProps('admissions')} />
            <path d="M392 264 L362 270 L374 312 L394 298 Z" fill="url(#stoneAdmissions)" {...getTileStrokeProps('admissions')} />
            <path d="M324 274 L340 306 L356 274 L346 326 L334 326 Z" fill="url(#stoneAdmissions)" {...getTileStrokeProps('admissions')} />
            <path d="M262 328 C278 344, 294 358, 310 372 L328 344 L288 306 Z" fill="url(#stoneAdmissions)" {...getTileStrokeProps('admissions')} />
            <path d="M418 328 C402 344, 386 358, 370 372 L352 344 L392 306 Z" fill="url(#stoneAdmissions)" {...getTileStrokeProps('admissions')} />
            <path d="M334 334 L346 334 L364 378 L340 404 L316 378 Z" fill="url(#stoneAdmissions)" {...getTileStrokeProps('admissions')} />
            <IntegratedMosaicLabel
              x={340}
              y={346}
              lines={['Admissions']}
              sectionId="admissions"
              isHighlighted={isSectionHighlighted('admissions')}
            />
          </g>

          {/* CENTER FACETED 3D GOLD STAR */}
          <g
            onClick={() => onSelectSection('learning-maps')}
            onMouseEnter={() => setHoveredId('learning-maps')}
            onMouseLeave={() => setHoveredId(null)}
            className="cursor-pointer transition-transform duration-300 hover:scale-110"
            style={{ transformOrigin: '340px 180px' }}
          >
            <title>The BE Learning Mosaic — Click to explore Learning Maps</title>
            <polygon points="340,126 340,182 328,168" fill="#F6C84C" />
            <polygon points="340,126 352,168 340,182" fill="#C98212" />
            <polygon points="392,166 340,182 352,168" fill="#F4C142" />
            <polygon points="392,166 358,190 340,182" fill="#B8720B" />
            <polygon points="372,226 340,182 358,190" fill="#E8A628" />
            <polygon points="372,226 340,202 340,182" fill="#A86307" />
            <polygon points="308,226 340,202 340,182" fill="#E5A224" />
            <polygon points="308,226 322,190 340,182" fill="#B5700A" />
            <polygon points="288,166 322,190 340,182" fill="#C78012" />
            <polygon points="288,166 328,168 340,182" fill="#FAD266" />
          </g>
        </svg>
      </div>

      {/* Live Hover/Active Section Preview Bar */}
      <div className="mt-4 pt-5 border-t border-be-sand flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white/60 rounded-2xl p-4 sm:px-6">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span
              className="w-3.5 h-3.5 rounded-full shrink-0"
              style={{ backgroundColor: activeDetails.color || '#145374' }}
            />
            <h3 className="font-editorial text-xl sm:text-2xl font-bold text-be-oceanDark">
              {activeDetails.title}
            </h3>
            <span className="text-xs sm:text-sm font-semibold text-be-teal">
              · {activeDetails.subtitle}
            </span>
          </div>
          <p className="text-sm sm:text-base text-be-ink/85 mt-1.5 leading-relaxed">
            {activeDetails.description}
          </p>
        </div>

        <button
          type="button"
          onClick={() => onSelectSection(activeDetails.id)}
          className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-be-ocean text-be-cream text-xs sm:text-sm font-bold uppercase tracking-wider hover:bg-be-oceanDark shadow-sm transition shrink-0"
        >
          Explore {activeDetails.title}
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
