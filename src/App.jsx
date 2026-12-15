import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import MosaicHeartNav from './components/MosaicHeartNav';
import ProgramsGrid from './components/ProgramsGrid';
import LearningMapsExplorer from './components/LearningMapsExplorer';
import AdmissionsSection from './components/AdmissionsSection';
import ResourcesHub from './components/ResourcesHub';
import Footer from './components/Footer';
import { MosaicCornerCluster, MosaicCompassMedallion } from './components/MosaicArt';
import {
  Sparkles,
  HeartHandshake,
  Compass,
  ShieldCheck,
  Trees,
  Users,
  BookOpen,
  ArrowRight,
  ChevronRight,
  Palette,
  Activity,
  HandHeart,
  GraduationCap,
  Calendar
} from 'lucide-react';

const VALID_SECTIONS = [
  'home',
  'our-story',
  'programs',
  'learning-maps',
  'admissions',
  'student-life',
  'resources'
];

const JOURNEY_PATHS = [
  {
    id: 'early-childhood',
    ageLabel: 'Ages 2½ – 6 (PK1)',
    title: 'Primary Studio',
    summary:
      'Joyful sensory exploration, practical life independence, foundational literacy & numeracy, and outdoor discovery.',
    targetSection: 'programs',
    cta: 'Explore Primary (PK1)',
    accent: 'border-be-teal/40 bg-be-sage/35'
  },
  {
    id: 'elementary',
    ageLabel: 'Ages 6 – 12',
    title: 'Elementary Studio',
    summary:
      'Multi-age project inquiry, Individualized Learning Plans, Geometry City, ASL, and mastery-based growth.',
    targetSection: 'programs',
    cta: 'Explore Elementary',
    accent: 'border-be-ocean/35 bg-be-mist/50'
  },
  {
    id: 'adolescent',
    ageLabel: 'Ages 12 – 18',
    title: 'Middle & High School',
    summary:
      'Real-world leadership, Socratic seminars, internships, personalized high school pathways, and college/career readiness.',
    targetSection: 'programs',
    cta: 'Explore Adolescent & HS',
    accent: 'border-be-gold/45 bg-be-goldLight/20'
  },
  {
    id: 'visit',
    ageLabel: 'Prospective Families',
    title: 'Schedule a Visit',
    summary:
      'Walk our Wentzville studios at 725 Wall Street, observe learners in action, and explore tuition options.',
    targetSection: 'admissions',
    cta: 'Book a Personal Tour',
    accent: 'border-be-sand bg-white'
  }
];

function BuiltInJourneyFinder({ onSelectSection }) {
  return (
    <section
      id="journey-finder"
      className="py-16 lg:py-20 bg-be-parchment/70 border-y border-be-sand"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-be-teal mb-2">
            Find Your Learner’s Path
          </p>
          <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-be-oceanDark">
            Where Does Your Family’s Journey Begin?
          </h2>
          <p className="mt-3 text-sm sm:text-base text-be-ink/80">
            Select your child’s stage or book a studio visit to explore how Benedicite Education personalizes learning from Primary through High School.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {JOURNEY_PATHS.map((path) => (
            <div
              key={path.id}
              className={`rounded-3xl border-2 p-6 flex flex-col justify-between shadow-sm hover:shadow-md transition ${path.accent}`}
            >
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-be-ocean">
                  {path.id === 'visit' ? (
                    <Calendar className="w-3.5 h-3.5 text-be-gold" />
                  ) : (
                    <GraduationCap className="w-3.5 h-3.5 text-be-teal" />
                  )}
                  {path.ageLabel}
                </span>
                <h3 className="font-editorial text-2xl font-bold text-be-oceanDark mt-2">
                  {path.title}
                </h3>
                <p className="mt-2.5 text-sm text-be-ink/85 leading-relaxed">
                  {path.summary}
                </p>
              </div>

              <button
                type="button"
                onClick={() => onSelectSection(path.targetSection)}
                className="mt-6 inline-flex items-center justify-between w-full px-4 py-3 rounded-2xl bg-be-ocean text-be-cream text-xs font-bold uppercase tracking-wider hover:bg-be-oceanDark transition"
              >
                <span>{path.cta}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function App() {
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash.replace('#', '').trim();
      if (VALID_SECTIONS.includes(hash)) {
        setActiveSection(hash);
      } else {
        setActiveSection('home');
      }
    };
    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  const handleSelectSection = (id) => {
    const target = VALID_SECTIONS.includes(id) ? id : 'home';
    setActiveSection(target);
    window.history.replaceState(null, '', target === 'home' ? '#' : `#${target}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-be-cream text-be-ink font-sans selection:bg-be-gold/30">
      <Navbar activeSection={activeSection} onSelectSection={handleSelectSection} />

      {activeSection !== 'home' && (
        <div className="bg-be-parchment border-b border-be-sand py-3 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex items-center gap-1.5 text-be-muted">
              <button
                type="button"
                onClick={() => handleSelectSection('home')}
                className="font-semibold text-be-ocean hover:underline"
              >
                Home
              </button>
              <ChevronRight className="w-3.5 h-3.5" />
              <span className="font-bold text-be-oceanDark capitalize">
                {activeSection.replace('-', ' ')}
              </span>
            </div>
            <button
              type="button"
              onClick={() => handleSelectSection('home')}
              className="text-be-teal font-semibold hover:underline"
            >
              ← Return to Mosaic Home
            </button>
          </div>
        </div>
      )}

      <main className="flex-1">
        {/* HOME VIEW: 1/3 Welcome Column + 2/3 Dominant Interactive Mosaic Heart */}
        {activeSection === 'home' && (
          <>
            <section className="relative overflow-hidden pt-8 pb-16 lg:pt-12 lg:pb-24">
              <MosaicCornerCluster
                position="top-left"
                className="absolute top-0 left-0 w-44 sm:w-64 opacity-80"
              />
              <MosaicCornerCluster
                position="top-right"
                className="absolute top-0 right-0 w-44 sm:w-64 opacity-80"
              />

              <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                  {/* LEFT COLUMN: 1/3 Width (4 of 12 columns) */}
                  <div className="lg:col-span-4 space-y-5">
                    <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-be-sage text-be-teal text-xs font-bold uppercase tracking-widest">
                      <Sparkles className="w-3.5 h-3.5 text-be-gold" />
                      Connect · Trust · Evolve
                    </div>

                    <h1 className="font-editorial text-4xl sm:text-5xl xl:text-[3.35rem] font-bold text-be-oceanDark leading-[1.08] tracking-tight">
                      A school experience that grows{' '}
                      <span className="italic text-be-teal underline decoration-be-gold decoration-wavy underline-offset-8">
                        like our learners.
                      </span>
                    </h1>

                    <p className="text-base sm:text-lg text-be-ink/85 leading-relaxed">
                      At <strong>Benedicite Education</strong>, our website is more than a collection of pages—it’s a journey through the experiences, relationships, and curiosity that shape each learner’s mosaic.
                    </p>

                    <div className="flex flex-wrap items-center gap-3 pt-1">
                      <button
                        type="button"
                        onClick={() => {
                          document
                            .getElementById('journey-finder')
                            ?.scrollIntoView({ behavior: 'smooth' });
                        }}
                        className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-be-ocean text-be-cream font-bold text-sm shadow-md hover:bg-be-oceanDark transition"
                      >
                        Begin Your Journey
                      </button>
                      <button
                        type="button"
                        onClick={() => handleSelectSection('learning-maps')}
                        className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-be-cream border-2 border-be-sand text-be-oceanDark font-bold text-sm hover:border-be-ocean transition"
                      >
                        Explore Learning Maps
                      </button>
                    </div>

                    <div className="pt-4 border-t border-be-sand grid grid-cols-3 gap-3 text-left">
                      <div>
                        <p className="font-editorial font-bold text-lg text-be-oceanDark">
                          PK1–12
                        </p>
                        <p className="text-xs text-be-muted">Ages 2½ to 18</p>
                      </div>
                      <div>
                        <p className="font-editorial font-bold text-lg text-be-teal">
                          Mastery
                        </p>
                        <p className="text-xs text-be-muted">Play to Purpose</p>
                      </div>
                      <div>
                        <p className="font-editorial font-bold text-lg text-be-gold">
                          Wentzville
                        </p>
                        <p className="text-xs text-be-muted">725 Wall Street</p>
                      </div>
                    </div>
                  </div>

                  {/* RIGHT COLUMN: Dominant 2/3 Width Interactive Mosaic Map (8 of 12 columns) */}
                  <div className="lg:col-span-8">
                    <MosaicHeartNav
                      activeSection={activeSection}
                      onSelectSection={handleSelectSection}
                    />
                  </div>
                </div>
              </div>
            </section>

            <BuiltInJourneyFinder onSelectSection={handleSelectSection} />
          </>
        )}

        {/* OUR STORY VIEW */}
        {activeSection === 'our-story' && (
          <section className="relative py-16 lg:py-24 overflow-hidden">
            <MosaicCornerCluster
              position="top-left"
              className="absolute top-0 left-0 w-44 sm:w-60 opacity-75"
            />
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-14">
              <div className="text-center max-w-3xl mx-auto">
                <MosaicCompassMedallion className="w-60 h-32 mx-auto mb-3" />
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-be-teal mb-2">
                  Our Story · The Heart Behind BE
                </p>
                <h1 className="font-editorial text-4xl sm:text-5xl font-bold text-be-oceanDark">
                  Learning with Heart, Purpose, and Joy
                </h1>
                <p className="mt-4 text-base sm:text-lg text-be-ink/85 leading-relaxed">
                  Benedicite Education is a student-centered PK1–12 learning community in Wentzville, Missouri rooted in three living commitments: <strong>Connect, Trust, and Evolve</strong>.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white border-2 border-be-sand rounded-3xl p-7 shadow-sm">
                  <div className="w-12 h-12 rounded-2xl bg-be-mist text-be-ocean flex items-center justify-center mb-4">
                    <HeartHandshake className="w-6 h-6" />
                  </div>
                  <h2 className="font-editorial text-2xl font-bold text-be-oceanDark">
                    Connect
                  </h2>
                  <p className="mt-2 text-sm text-be-ink/85 leading-relaxed">
                    Every learner is known deeply as a whole person—a builder, athlete, musician, writer, scientist, peacemaker, humanist, and environmentalist.
                  </p>
                </div>

                <div className="bg-white border-2 border-be-sand rounded-3xl p-7 shadow-sm">
                  <div className="w-12 h-12 rounded-2xl bg-be-sage text-be-teal flex items-center justify-center mb-4">
                    <ShieldCheck className="w-6 h-6" />
                  </div>
                  <h2 className="font-editorial text-2xl font-bold text-be-oceanDark">
                    Trust
                  </h2>
                  <p className="mt-2 text-sm text-be-ink/85 leading-relaxed">
                    Learners co-create their goals, manage real studio responsibilities, and grow through meaningful freedom paired with supportive accountability.
                  </p>
                </div>

                <div className="bg-white border-2 border-be-sand rounded-3xl p-7 shadow-sm">
                  <div className="w-12 h-12 rounded-2xl bg-be-goldLight/30 text-be-oceanDark flex items-center justify-center mb-4">
                    <Compass className="w-6 h-6 text-be-gold" />
                  </div>
                  <h2 className="font-editorial text-2xl font-bold text-be-oceanDark">
                    Evolve
                  </h2>
                  <p className="mt-2 text-sm text-be-ink/85 leading-relaxed">
                    Through individualized learning plans, mastery-based milestones, and real-world community engagement, learners continuously adapt and thrive.
                  </p>
                </div>
              </div>

              <div className="bg-be-oceanDark text-be-cream rounded-3xl p-8 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6">
                <div>
                  <h3 className="font-editorial text-2xl sm:text-3xl font-bold">
                    Ready to see how our learning environments come alive?
                  </h3>
                  <p className="text-sm text-be-cream/85 mt-1">
                    Explore our multi-age programs from Primary (PK1) through High School.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleSelectSection('programs')}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-be-gold text-be-ink font-bold text-sm shrink-0 hover:brightness-105 transition"
                >
                  Explore Programs
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </section>
        )}

        {/* PROGRAMS VIEW */}
        {activeSection === 'programs' && (
          <ProgramsGrid onSelectSection={handleSelectSection} />
        )}

        {/* LEARNING MAPS VIEW */}
        {activeSection === 'learning-maps' && <LearningMapsExplorer />}

        {/* ADMISSIONS VIEW */}
        {activeSection === 'admissions' && <AdmissionsSection />}

        {/* STUDENT LIFE VIEW */}
        {activeSection === 'student-life' && (
          <section className="relative py-16 lg:py-24 overflow-hidden">
            <MosaicCornerCluster
              position="top-right"
              className="absolute top-0 right-0 w-44 sm:w-60 opacity-75"
            />
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
              <div className="text-center max-w-3xl mx-auto">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-be-teal mb-2">
                  Student Life · Beyond the Classroom
                </p>
                <h1 className="font-editorial text-4xl sm:text-5xl font-bold text-be-oceanDark">
                  Curiosity in Motion Every Day
                </h1>
                <p className="mt-4 text-base sm:text-lg text-be-ink/85 leading-relaxed">
                  Learning at Benedicite Education extends far beyond textbooks—connecting students to nature, civic life, movement, creative expression, and service.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className="bg-white border-2 border-be-sand rounded-3xl p-7 shadow-sm">
                  <Trees className="w-8 h-8 text-be-teal mb-3" />
                  <h3 className="font-editorial text-xl font-bold text-be-oceanDark">
                    Environmental Learning
                  </h3>
                  <p className="mt-2 text-sm text-be-ink/80 leading-relaxed">
                    Hands-on ecological stewardship, seasonal outdoor inquiry, and living-systems exploration rooted in care for our local environment.
                  </p>
                </div>

                <div className="bg-white border-2 border-be-sand rounded-3xl p-7 shadow-sm">
                  <Palette className="w-8 h-8 text-be-ocean mb-3" />
                  <h3 className="font-editorial text-xl font-bold text-be-oceanDark">
                    STL Public Art & Geometry City
                  </h3>
                  <p className="mt-2 text-sm text-be-ink/80 leading-relaxed">
                    Field explorations across St. Louis cultural spaces paired with collaborative architectural design and mathematical modeling.
                  </p>
                </div>

                <div className="bg-white border-2 border-be-sand rounded-3xl p-7 shadow-sm">
                  <Activity className="w-8 h-8 text-be-gold mb-3" />
                  <h3 className="font-editorial text-xl font-bold text-be-oceanDark">
                    Running Club & Movement
                  </h3>
                  <p className="mt-2 text-sm text-be-ink/80 leading-relaxed">
                    Goal-setting, endurance, physical wellness, and joyful outdoor play built into the rhythm of our four-day school week.
                  </p>
                </div>

                <div className="bg-white border-2 border-be-sand rounded-3xl p-7 shadow-sm">
                  <BookOpen className="w-8 h-8 text-be-teal mb-3" />
                  <h3 className="font-editorial text-xl font-bold text-be-oceanDark">
                    American Sign Language (ASL)
                  </h3>
                  <p className="mt-2 text-sm text-be-ink/80 leading-relaxed">
                    Expressive communication, visual language fluency, and inclusive community connection across age levels.
                  </p>
                </div>

                <div className="bg-white border-2 border-be-sand rounded-3xl p-7 shadow-sm">
                  <HandHeart className="w-8 h-8 text-be-ocean mb-3" />
                  <h3 className="font-editorial text-xl font-bold text-be-oceanDark">
                    Service & Community Stewardship
                  </h3>
                  <p className="mt-2 text-sm text-be-ink/80 leading-relaxed">
                    Learner-led service projects, peer mentorship, and meaningful partnerships throughout Wentzville and St. Charles County.
                  </p>
                </div>

                <div className="bg-white border-2 border-be-sand rounded-3xl p-7 shadow-sm">
                  <Users className="w-8 h-8 text-be-gold mb-3" />
                  <h3 className="font-editorial text-xl font-bold text-be-oceanDark">
                    Student Leadership & Governance
                  </h3>
                  <p className="mt-2 text-sm text-be-ink/80 leading-relaxed">
                    Daily community circles, conflict resolution, and authentic voice in shaping studio agreements and school-wide traditions.
                  </p>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* RESOURCES VIEW */}
        {activeSection === 'resources' && <ResourcesHub />}
      </main>

      <Footer onSelectSection={handleSelectSection} />
    </div>
  );
}
