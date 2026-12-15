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

/* Botanical Mosaic Leaf Vine (flanks left and right of the heart) */
function BotanicalMosaicBranch({ mirror = false }) {
  return (
    <g transform={mirror ? 'translate(680, 0) scale(-1, 1)' : undefined}>
      {/* Main curved navy stem */}
      <path
        d="M174 378 C122 332, 92 252, 86 112"
        stroke="#104978"
        strokeWidth="3.2"
        strokeLinecap="round"
        fill="none"
      />

      {/* Top tip leaf */}
      <path d="M86 112 C72 88, 76 62, 92 44 C104 66, 102 92, 86 112 Z" fill="url(#leafSageBlue)" />
      <path d="M89 106 L91 54" stroke="#0F4C75" strokeWidth="1.2" opacity="0.55" />

      {/* Left upper leaf */}
      <path d="M86 146 C58 134, 42 114, 34 90 C60 96, 78 116, 86 146 Z" fill="url(#leafTeal)" />
      <path d="M82 142 L42 98" stroke="#0F4C75" strokeWidth="1.2" opacity="0.55" />

      {/* Right upper leaf */}
      <path d="M88 158 C114 138, 128 114, 134 88 C110 98, 94 122, 88 158 Z" fill="url(#leafSageBlue)" />
      <path d="M90 152 L126 98" stroke="#0F4C75" strokeWidth="1.2" opacity="0.55" />

      {/* Left mid-upper leaf */}
      <path d="M90 198 C56 190, 34 172, 22 148 C52 152, 76 170, 90 198 Z" fill="url(#leafSageBlue)" />
      <path d="M85 194 L32 156" stroke="#0F4C75" strokeWidth="1.2" opacity="0.55" />

      {/* Right mid leaf */}
      <path d="M95 218 C126 198, 144 172, 150 144 C122 154, 104 180, 95 218 Z" fill="url(#leafTeal)" />
      <path d="M98 212 L142 154" stroke="#0F4C75" strokeWidth="1.2" opacity="0.55" />

      {/* Left mid-lower leaf */}
      <path d="M104 256 C68 252, 42 236, 26 214 C58 214, 86 230, 104 256 Z" fill="url(#leafOcean)" />
      <path d="M98 252 L36 220" stroke="#0B3B60" strokeWidth="1.2" opacity="0.55" />

      {/* Right lower leaf */}
      <path d="M116 284 C146 268, 166 244, 174 218 C146 226, 126 248, 116 284 Z" fill="url(#leafOcean)" />
      <path d="M120 278 L166 226" stroke="#0B3B60" strokeWidth="1.2" opacity="0.55" />

      {/* Left bottom leaf */}
      <path d="M132 324 C96 326, 68 314, 48 294 C80 290, 110 302, 132 324 Z" fill="url(#leafOcean)" />
      <path d="M126 320 L58 298" stroke="#0B3B60" strokeWidth="1.2" opacity="0.55" />

      {/* Berry stems & gold/blue berries */}
      <path d="M138 334 C154 328, 166 320, 174 312" stroke="#104978" strokeWidth="1.8" fill="none" />
      <circle cx="176" cy="310" r="5.5" fill="url(#berryGold)" />

      <path d="M152 354 C142 344, 134 338, 126 334" stroke="#104978" strokeWidth="1.8" fill="none" />
      <circle cx="123" cy="333" r="5" fill="url(#berryOcean)" />

      <path d="M158 362 C146 360, 136 360, 128 362" stroke="#104978" strokeWidth="1.8" fill="none" />
      <circle cx="124" cy="363" r="5.5" fill="url(#berryGold)" />
    </g>
  );
}

export default function MosaicHeartNav({ activeSection, onSelectSection }) {
  const sections =
    Array.isArray(MOSAIC_SECTIONS) && MOSAIC_SECTIONS.length > 0
      ? MOSAIC_SECTIONS
      : FALLBACK_SECTIONS;

  const [hoveredId, setHoveredId] = useState(null);

  const currentSectionId = hoveredId || (activeSection !== 'home' ? activeSection : 'our-story');
  const activeDetails =
    sections.find((s) => s.id === currentSectionId) || sections[0];

  const getRegionProps = (sectionId) => {
    const isHighlighted = hoveredId === sectionId || activeSection === sectionId;
    const isDimmed = hoveredId && hoveredId !== sectionId;
    return {
      onMouseEnter: () => setHoveredId(sectionId),
      onMouseLeave: () => setHoveredId(null),
      onClick: () => onSelectSection(sectionId),
      className: 'cursor-pointer transition-all duration-300',
      style: {
        opacity: isDimmed ? 0.52 : 1,
        filter: isHighlighted ? 'brightness(1.12) drop-shadow(0px 4px 10px rgba(20,83,116,0.28))' : 'none',
        transform: isHighlighted ? 'scale(1.015)' : 'scale(1)',
        transformOrigin: '340px 210px'
      }
    };
  };

  return (
    <div className="relative bg-be-cream/90 backdrop-blur-sm border-2 border-be-sand rounded-[2.25rem] p-5 sm:p-7 shadow-md overflow-hidden">
      {/* Subtle watercolor corner glow */}
      <div
        className="pointer-events-none absolute -top-12 -left-12 w-44 h-44 rounded-full opacity-35 blur-2xl"
        style={{ background: 'radial-gradient(circle, #4FA3A5, transparent 70%)' }}
      />
      <div
        className="pointer-events-none absolute -bottom-12 -right-12 w-44 h-44 rounded-full opacity-35 blur-2xl"
        style={{ background: 'radial-gradient(circle, #145374, transparent 70%)' }}
      />

      {/* Top Interactive Helper Pill */}
      <div className="flex items-center justify-between gap-2 mb-2">
        <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-be-teal">
          <Sparkles className="w-3.5 h-3.5 text-be-gold" />
          Interactive Mosaic Map
        </span>
        <span className="text-[11px] font-medium text-be-muted">
          Hover or click any piece
        </span>
      </div>

      {/* Detailed Stained-Glass Heart + Botanical Vines SVG */}
      <div className="relative w-full max-w-[540px] mx-auto">
        <svg
          viewBox="0 0 680 430"
          className="w-full h-auto select-none"
          role="img"
          aria-label="Interactive Benedicite Education Stained-Glass Mosaic Heart Navigation"
        >
          <defs>
            {/* Watercolor Stone Gradients */}
            <linearGradient id="stoneOcean" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#0D4F8B" />
              <stop offset="55%" stopColor="#166EB5" />
              <stop offset="100%" stopColor="#1D88C9" />
            </linearGradient>
            <linearGradient id="stoneOceanDeep" x1="1" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0B4375" />
              <stop offset="100%" stopColor="#1976B8" />
            </linearGradient>
            <linearGradient id="stoneTeal" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#128A96" />
              <stop offset="50%" stopColor="#23A8AC" />
              <stop offset="100%" stopColor="#46BFC0" />
            </linearGradient>
            <linearGradient id="stoneSage" x1="0" y1="1" x2="1" y2="0">
              <stop offset="0%" stopColor="#287B58" />
              <stop offset="55%" stopColor="#439C6E" />
              <stop offset="100%" stopColor="#6BB583" />
            </linearGradient>

            {/* Leaf & Berry Gradients */}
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

          {/* Left & Right Botanical Mosaic Vines */}
          <BotanicalMosaicBranch mirror={false} />
          <BotanicalMosaicBranch mirror={true} />

          {/* REGION 1: OUR STORY (Top-Left Ocean & Teal Crown Stones) */}
          <g {...getRegionProps('our-story')}>
            <title>Our Story — The heart behind BE</title>
            <path d="M276 42 C256 36, 236 40, 220 50 L236 86 L282 76 Z" fill="url(#stoneOcean)" />
            <path d="M284 44 L318 68 L302 98 L288 78 Z" fill="url(#stoneTeal)" />
            <path d="M212 56 C192 70, 178 90, 172 112 L212 122 L228 92 Z" fill="url(#stoneOceanDeep)" />
            <path d="M236 94 L278 84 L286 116 L246 130 Z" fill="url(#stoneSage)" />
            <path d="M292 86 L326 110 L312 142 L292 120 Z" fill="url(#stoneTeal)" />
            <path d="M170 120 C166 142, 168 164, 174 184 L214 176 L210 130 Z" fill="url(#stoneTeal)" />
            <path d="M218 132 L246 138 L254 176 L220 174 Z" fill="url(#stoneOcean)" />
          </g>

          {/* REGION 2: PROGRAMS (Top-Right Ocean, Teal & Sage Crown Stones) */}
          <g {...getRegionProps('programs')}>
            <title>Programs — Every learner has a unique path</title>
            <path d="M404 42 C424 36, 444 40, 460 50 L444 86 L398 76 Z" fill="url(#stoneOceanDeep)" />
            <path d="M396 44 L362 68 L378 98 L392 78 Z" fill="url(#stoneTeal)" />
            <path d="M468 56 C488 70, 502 90, 508 112 L468 122 L452 92 Z" fill="url(#stoneOcean)" />
            <path d="M444 94 L402 84 L394 116 L434 130 Z" fill="url(#stoneSage)" />
            <path d="M388 86 L354 110 L368 142 L388 120 Z" fill="url(#stoneOcean)" />
            <path d="M510 120 C514 142, 512 164, 506 184 L466 176 L470 130 Z" fill="url(#stoneTeal)" />
            <path d="M462 132 L434 138 L426 176 L460 174 Z" fill="url(#stoneTeal)" />
          </g>

          {/* REGION 3: LEARNING MAPS (Inner Green & Teal Core Stones around the Gold Star) */}
          <g {...getRegionProps('learning-maps')}>
            <title>Learning Maps — Learning isn't linear. It's a mosaic</title>
            <path d="M254 140 L288 126 L306 156 L266 176 Z" fill="url(#stoneSage)" />
            <path d="M426 140 L392 126 L374 156 L414 176 Z" fill="url(#stoneSage)" />
            <path d="M258 184 L294 182 L286 218 L256 214 Z" fill="url(#stoneTeal)" />
            <path d="M422 184 L386 182 L394 218 L424 214 Z" fill="url(#stoneSage)" />
            <path d="M294 226 L326 222 L318 262 L288 254 Z" fill="url(#stoneSage)" />
            <path d="M386 226 L354 222 L362 262 L392 254 Z" fill="url(#stoneTeal)" />
            <path d="M326 268 L354 268 L340 298 Z" fill="url(#stoneSage)" />
          </g
