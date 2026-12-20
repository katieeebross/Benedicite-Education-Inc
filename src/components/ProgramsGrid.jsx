import React, { useState } from 'react';
import { PROGRAMS, SCHOOL_INFO } from '../data/mosaicData';
import { MosaicCornerCluster, MosaicCompassMedallion, MosaicNumberBadge } from './MosaicArt';
import { Sprout, Sparkles, Clock, Users, Compass, CheckCircle2, ArrowRight } from 'lucide-react';

const UPDATED_PROGRAM_PHOTOS = {
  pk1: {
    image: '/images/pk1-scarves.jpg',
    imageAlt: 'PK1 learner joyfully tossing colorful scarves up in the air outdoors'
  },
  elementary: {
    image: '/images/elementary-math-beads.jpg',
    imageAlt: 'Elementary learners working together with Montessori math beads and number cards on a rug'
  },
  middle: {
    image: '/images/middle-feather-wings.jpg',
    imageAlt: 'Two middle school students smiling in front of a colorful feather wings art display'
  },
  highschool: {
    image: '/images/highschool-be-sign.jpg',
    imageAlt: 'High school students gathered around the Benedicite Education campus sign'
  }
};

const FALLBACK_PROGRAMS = [
  {
    id: 'pk1',
    ageBadge: 'Ages 2½ – 6',
    title: 'PK1 · Play-Based Foundations',
    continuumPhase: 'Foundations',
    image: UPDATED_PROGRAM_PHOTOS.pk1.image,
    imageAlt: UPDATED_PROGRAM_PHOTOS.pk1.imageAlt,
    accentBg: 'bg-be-sage',
    accentBorder: 'border-be-teal/35',
    tagColor: 'bg-be-teal text-white',
    description:
      'Putting the play in kindergarten—young learners explore materials, notice patterns, practice self-regulation, and build caring friendships in a warm, sensory-rich environment.',
    highlights: [
      'Hands-on Montessori & play-based discovery',
      'Co-regulation, calming routines & social-emotional care',
      'Early number sense, storytelling & outdoor environmental play'
    ]
  },
  {
    id: 'elementary',
    ageBadge: 'Ages 6 – 12',
    title: 'Elementary · Guided Discovery',
    continuumPhase: 'Discovery',
    image: UPDATED_PROGRAM_PHOTOS.elementary.image,
    imageAlt: UPDATED_PROGRAM_PHOTOS.elementary.imageAlt,
    accentBg: 'bg-be-mist',
    accentBorder: 'border-be-ocean/30',
    tagColor: 'bg-be-ocean text-white',
    description:
      'Guided growth, growing independence, reflection, and collaboration—learners investigate wonder questions, build Geometry Cities, and practice mastery-based math & literacy.',
    highlights: [
      'Individualized Learning Plans (ILPs) & executive function coaching',
      'Multidisciplinary projects like Geometry City & STL Public Art',
      'Supportive adaptive practice paired with 1:1 mentor conferences'
    ]
  },
  {
    id: 'middle',
    ageBadge: 'Ages 12 – 14',
    title: 'Middle School · Environmental & Inquiry',
    continuumPhase: 'Discovery',
    image: UPDATED_PROGRAM_PHOTOS.middle.image,
    imageAlt: UPDATED_PROGRAM_PHOTOS.middle.imageAlt,
    accentBg: 'bg-[#F5EBD6]',
    accentBorder: 'border-be-gold/45',
    tagColor: 'bg-be-gold text-be-ink',
    description:
      'Adolescents bridge hands-on environmental stewardship and real-world ecosystems with deeper analytical lenses—examining Patterns, Cause & Effect, and Perspective.',
    highlights: [
      'Environmental experiential learning & ecosystem stewardship',
      'Socratic discussions, peer collaboration & conflict repair',
      'Analysis-level mastery across sciences, humanities & math'
    ]
  },
  {
    id: 'highschool',
    ageBadge: 'Ages 14 – 18',
    title: 'High School · Independent Transfer',
    continuumPhase: 'Contribution',
    image: UPDATED_PROGRAM_PHOTOS.highschool.image,
    imageAlt: UPDATED_PROGRAM_PHOTOS.highschool.imageAlt,
    accentBg: 'bg-be-parchment',
    accentBorder: 'border-be-ocean/35',
    tagColor: 'bg-be-oceanDark text-white',
    description:
      'Transferring learning into purpose, leadership, self-direction, and impact beyond self—learners design capstone engineering & environmental field research and build authentic portfolios.',
    highlights: [
      'Capstone Engineering & Environmental Field Research diagnostics',
      'Public Exhibitions of Learning & authentic graduation portfolios',
      'Flagship opportunities, internships & college/career mentorship'
    ]
  }
];

export default function ProgramsGrid() {
  const [selectedPhase, setSelectedPhase] = useState('All');
  const rawList = Array.isArray(PROGRAMS) && PROGRAMS.length > 0 ? PROGRAMS : FALLBACK_PROGRAMS;
  const programList = rawList.map((prog) =>
    UPDATED_PROGRAM_PHOTOS[prog.id]
      ? { ...prog, ...UPDATED_PROGRAM_PHOTOS[prog.id] }
      : prog
  );

  const filterTabs = [
    { id: 'All', label: 'All Communities (PK1–12)' },
    { id: 'Foundations', label: 'Foundations (Ages 2½–6)' },
    { id: 'Discovery', label: 'Discovery (Ages 6–14)' },
    { id: 'Contribution', label: 'Contribution (Ages 14–18)' }
  ];

  const filteredPrograms =
    selectedPhase === 'All'
      ? programList
      : programList.filter((prog) =>
          (prog.continuumPhase || '').toLowerCase().includes(selectedPhase.toLowerCase())
        );

  return (
    <section
      id="programs"
      className="relative py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-be-cream mosaic-bg-pattern overflow-hidden"
    >
      {/* Watercolor Mosaic Corner Artwork */}
      <MosaicCornerCluster position="top-left" className="absolute top-0 left-0 w-44 sm:w-64 opacity-80" />
      <MosaicCornerCluster position="top-right" className="absolute top-0 right-0 w-44 sm:w-64 opacity-80" />

      <div className="relative max-w-7xl mx-auto">
        {/* Page Hero Header with Mosaic Compass Medallion */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="flex justify-center mb-3">
            <MosaicCompassMedallion className="w-72 sm:w-80 h-36 sm:h-40" />
          </div>

          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-be-sage border border-be-teal/25 text-xs font-bold uppercase tracking-[0.18em] text-be-teal mb-4">
            <Sprout className="w-4 h-4 text-be-gold" />
            Multi-Age Learning Communities · PK1 – High School
          </span>

          <h1 className="font-editorial text-4xl sm:text-5xl lg:text-6xl font-bold text-be-oceanDark leading-tight">
            Every learner has a unique path.
          </h1>

          <p className="text-be-ink/85 mt-4 text-base sm:text-lg leading-relaxed">
            Instead of rigid, isolated grade boxes that reset every year, our programs grow organically from play-based wonder in PK1 to independent real-world capstones in High School.
          </p>

          {/* Interactive Continuum Phase Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 mt-8">
            {filterTabs.map((tab) => {
              const active = selectedPhase === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setSelectedPhase(tab.id)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all border ${
                    active
                      ? 'bg-be-ocean text-be-cream border-be-ocean shadow-sm'
                      : 'bg-be-cream/90 text-be-oceanDark border-be-sand hover:border-be-ocean/40'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 2x2 Mosaic Collage Grid of PK1 – High School Programs */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-7 lg:gap-9 mb-16">
          {filteredPrograms.map((prog, idx) => (
            <article
              key={prog.id}
              className={`${prog.accentBg} border-2 ${prog.accentBorder} rounded-[2rem] overflow-hidden flex flex-col justify-between transition-all hover:-translate-y-1 hover:shadow-lg shadow-sm relative`}
            >
              {/* Mosaic Tile Top Ribbon */}
              <div className="grid grid-cols-6 h-2.5 w-full">
                <div className="bg-be-ocean" />
                <div className="bg-be-teal" />
                <div className="bg-be-watercolor" />
                <div className="bg-be-gold" />
                <div className="bg-be-teal" />
                <div className="bg-be-oceanDark" />
              </div>

              {/* Seamless Uncropped Program Photo Header */}
              <div className="relative h-72 sm:h-80 w-full overflow-hidden bg-white/30">
                {/* Ambient blurred backdrop so any photo shape fills edge-to-edge */}
                <img
                  src={prog.image}
                  alt=""
                  aria-hidden="true"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                  }}
                  className="absolute inset-0 w-full h-full object-cover blur-2xl scale-110 opacity-45"
                  loading="lazy"
                />
                {/* Soft gradient wash for badge legibility */}
                <div className="absolute inset-0 bg-gradient-to-b from-be-oceanDark/25 via-transparent to-be-oceanDark/25 pointer-events-none" />
                {/* Full uncropped photo */}
                <img
                  src={prog.image}
                  alt={prog.imageAlt}
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                  }}
                  className="relative z-10 w-full h-full object-contain p-2 drop-shadow-md transition-transform duration-500 hover:scale-[1.03]"
                  loading="lazy"
                />
                <div className="absolute top-4 left-4 right-4 z-20 flex flex-wrap items-center justify-between gap-2">
                  <span className={`text-xs font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-full shadow-sm ${prog.tagColor}`}>
                    {prog.ageBadge}
                  </span>
                  <span className="text-xs font-semibold text-be-oceanDark bg-be-cream/95 backdrop-blur-sm px-3 py-1 rounded-full border border-be-sand shadow-sm">
                    Continuum: {prog.continuumPhase}
                  </span>
                </div>
              </div>

              <div className="p-7 sm:p-9 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3.5 mb-3">
                    <MosaicNumberBadge
                      number={`0${idx + 1}`}
                      tone={idx % 2 === 0 ? 'ocean' : 'teal'}
                    />
                    <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-be-oceanDark">
                      {prog.title}
                    </h2>
                  </div>

                  <p className="text-be-ink/85 text-sm sm:text-base leading-relaxed mb-6">
                    {prog.description}
                  </p>
                </div>

                <div className="pt-5 border-t border-be-oceanDark/10 space-y-2.5">
                  {prog.highlights.map((h, i) => (
                    <div key={i} className="flex items-start gap-2.5 text-xs sm:text-sm font-medium text-be-oceanDark">
                      <Sparkles className="w-4 h-4 text-be-gold shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* How Our Weekly Rhythm & Multi-Age Placement Works */}
        <div className="relative bg-be-cream/95 border-2 border-be-sand rounded-[2rem] overflow-hidden shadow-sm">
          <div className="grid grid-cols-8 h-2.5 w-full">
            <div className="bg-be-ocean" />
            <div className="bg-be-teal" />
            <div className="bg-be-watercolor" />
            <div className="bg-be-gold" />
            <div className="bg-be-oceanDark" />
            <div className="bg-be-teal" />
            <div className="bg-be-watercolor" />
            <div className="bg-be-gold" />
          </div>

          <div className="p-8 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-be-teal">
                Designed Around Whole-Child Readiness
              </span>
              <h3 className="font-editorial text-2xl sm:text-4xl font-bold text-be-oceanDark">
                How learners move through the BE Continuum
              </h3>
              <p className="text-sm sm:text-base text-be-ink/85 leading-relaxed">
                Whether your child joins us at age 2½ in PK1 or transfers into our Adolescent community in High School, every learner builds an Individualized Learning Plan (ILP) with mentor guidance.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                <div className="p-4 rounded-2xl bg-be-parchment border border-be-sand">
                  <div className="flex items-center gap-2 text-be-ocean font-bold text-sm mb-1">
                    <Clock className="w-4 h-4 text-be-gold" />
                    4-Day Campus Week
                  </div>
                  <p className="text-xs text-be-muted leading-relaxed">
                    {SCHOOL_INFO?.schoolHours || 'Monday – Thursday · 8:30 AM – 3:20 PM'} plus 3-day homeschool partnership options.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-be-parchment border border-be-sand">
                  <div className="flex items-center gap-2 text-be-teal font-bold text-sm mb-1">
                    <Users className="w-4 h-4 text-be-gold" />
                    Multi-Age Mentorship
                  </div>
                  <p className="text-xs text-be-muted leading-relaxed">
                    Older learners model leadership while younger learners gain confidence in close-knit cohorts.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-be-parchment border border-be-sand">
                  <div className="flex items-center gap-2 text-be-oceanDark font-bold text-sm mb-1">
                    <CheckCircle2 className="w-4 h-4 text-be-gold" />
                    DESE Aligned Mastery
                  </div>
                  <p className="text-xs text-be-muted leading-relaxed">
                    Synced to Missouri DESE Core Priority Competencies through real-world projects and portfolios.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 bg-be-ocean text-be-cream rounded-3xl p-7 space-y-4">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-be-goldLight">
                <Compass className="w-4 h-4" />
                Next Steps for Families
              </div>
              <h4 className="font-editorial text-2xl font-bold">
                See our classrooms in action
              </h4>
              <p className="text-sm text-be-cream/85 leading-relaxed">
                Explore how our six Learning Map pieces support your child—or schedule a personal tour at 725 Wall Street in Wentzville.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href="#admissions"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-be-gold text-be-ink font-bold text-xs sm:text-sm hover:brightness-105 transition"
                >
                  Schedule a Tour
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href="#learning-maps"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-be-oceanDark border border-be-cream/25 text-be-cream font-semibold text-xs sm:text-sm hover:bg-be-teal/30 transition"
                >
                  View Learning Maps
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
