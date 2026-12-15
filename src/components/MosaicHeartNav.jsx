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

/* Coordinates for floating hover tooltip over each region */
const HOVER_CALLOUT_POSITIONS = {
  'our-story': { top: '12%', left: '28%' },
  programs: { top: '12%', left: '72%' },
  'learning-maps': { top: '42%', left: '50%' },
  'student-life': { top: '52%', left: '25%' },
  resources: { top: '52%', left: '75%' },
  admissions: { top: '76%', left: '50%' }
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

/* Crisp SVG Pill Button Label placed at each cluster's coordinates */
function MosaicPillLabel({ x, y, width, label, isHighlighted }) {
  const height = 26;
  return (
    <g
      style={{
        pointerEvents: 'none',
        transition: 'transform 0.25s ease',
        transform: isHighlighted ? 'translateY(-2px)' : 'translateY(0)'
      }}
    >
      {/* Soft drop shadow */}
      <rect
        x={x - width / 2}
        y={y - height / 2 + 2}
        width={width}
        height={height}
        rx={height / 2}
        fill="rgba(13, 43, 69, 0.35)"
      />
      {/* High-contrast cream/gold pill body */}
      <rect
        x={x - width / 2}
        y={y - height / 2}
        width={width}
        height={height}
        rx={height / 2}
        fill={isHighlighted ? '#D99B26' : '#FAF7F0'}
        stroke={isHighlighted ? '#FAF7F0' : '#145374'}
        strokeWidth={isHighlighted ? '2' : '1.5'}
      />
      {/* Button Label + Right Chevron */}
      <text
        x={x}
        y={y + 4}
        textAnchor="middle"
        fill={isHighlighted ? '#1C2B33' : '#103D56'}
        fontSize="11.5"
        fontWeight="800"
        letterSpacing="0.02em"
      >
        {label} ›
      </text>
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
        opacity: isDimmed ? 0.55 : 1,
        filter: isHighlighted
          ? 'brightness(1.1) drop-shadow(0px 5px 12px rgba(20,83,
