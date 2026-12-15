import { MosaicCornerCluster, MosaicCompassMedallion } from './components/MosaicArt';
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import MosaicHeartNav from './components/MosaicHeartNav';
import WavyMarquee from './components/WavyMarquee';
import JourneySelector from './components/JourneySelector';
import ProgramsGrid from './components/ProgramsGrid';
import LearningMaps from './components/LearningMaps';
import Footer from './components/Footer';
import {
  SCHOOL_INFO,
  CORE_VALUES,
  STUDENT_LIFE_STORIES,
  ADMISSIONS_FAQS,
  FAMILY_RESOURCES,
  UPCOMING_KEY_DATES
} from './data/mosaicData';
import {
  Sparkles,
  Calendar,
  BookOpen,
  HeartHandshake,
  Check,
  ChevronDown,
  Send,
  FileText,
  Users,
  Mail,
  ExternalLink,
  Download,
  ArrowLeft
} from 'lucide-react';

const VALID_PAGES = [
  'home',
  'our-story',
  'programs',
  'learning-maps',
  'admissions',
  'student-life',
  'resources'
];

function MosaicDividerBar() {
  return (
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
  );
}

export default function App() {
  const getInitialPage = () => {
    const hash = window.location.hash.replace('#', '');
    return VALID_PAGES.includes(hash) ? hash : 'home';
  };

  const [activePage, setActivePage] = useState(getInitialPage);
  const [highlightedNav, setHighlightedNav] = useState(getInitialPage);
  const [openFaq, setOpenFaq] = useState(0);
  const [tourSubmitted, setTourSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    phone: '',
    role: 'Interested Parent',
    visitType: 'Personal Tour (Mon or T/W/Th After School)',
    message: ''
  });

  const navigateToPage = (pageId) => {
    const targetPage = VALID_PAGES.includes(pageId) ? pageId : 'home';
    setActivePage(targetPage);
    setHighlightedNav(targetPage);
    if (targetPage === 'home') {
      window.history.pushState(null, '', window.location.pathname);
    } else {
      window.history.pushState(null, '', `#${targetPage}`);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Support browser Back/Forward buttons & internal anchor clicks
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      if (VALID_PAGES.includes(hash)) {
        setActivePage(hash);
        setHighlightedNav(hash);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else if (!hash) {
        setActivePage('home');
        setHighlightedNav('home');
      }
    };

    const handleInternalAnchorClick = (e) => {
      const anchor = e.target.closest('a[href^="#"]');
      if (!anchor) return;
      const targetId = anchor.getAttribute('href').replace('#', '');
      if (VALID_PAGES.includes(targetId)) {
        e.preventDefault();
        navigateToPage(targetId);
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    document.addEventListener('click', handleInternalAnchorClick);
    return () => {
      window.removeEventListener('hashchange', handleHashChange);
      document.removeEventListener('click', handleInternalAnchorClick);
    };
  }, []);

  // Scroll-spy listener: highlights quick link when scrolling on/past active sections
  useEffect(() => {
    const handleScroll = () => {
      const sections = VALID_PAGES.filter((id) => id !== 'home');
      let current = activePage;

      for (const id of sections) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 180) {
            current = id;
          }
        }
      }
      setHighlightedNav(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [activePage]);

  const handleHeartImgError = (e) => {
    if (!e.currentTarget.dataset.fallbackTried) {
      e.currentTarget.dataset.fallbackTried = 'true';
      e.currentTarget.src = '/BE-Mark-transparent.png';
    }
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      `BE Visit Request: ${formState.visitType} — ${formState.name}`
    );
    const body = encodeURIComponent(
      `Name: ${formState.name}\n` +
      `Email: ${formState.email}\n` +
      `Phone: ${formState.phone || 'Not provided'}\n` +
      `Role: ${formState.role}\n` +
      `Preferred Visit: ${formState.visitType}\n\n` +
      `About Our Learner / Questions:\n${formState.message || 'Looking forward to connecting!'}`
    );
    return `mailto:${SCHOOL_INFO.email}?subject=${subject}&body=${body}`;
  };

  const handleTourSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    if (SCHOOL_INFO.formEndpoint) {
      try {
        await fetch(SCHOOL_INFO.formEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            ...formState,
            _subject: `BE Visit Request from ${formState.name}`
          })
        });
      } catch (err) {
        console.error('Form endpoint fallback to mailto:', err);
      }
    } else {
      window.location.href = buildMailtoHref();
    }

    setSubmitting(false);
    setTourSubmitted(true);
  };

  const getResourceIcon = (id) => {
    switch (id) {
      case 'calendar':
        return <Calendar className="w-5 h-5 text-be-ocean shrink-0" />;
      case 'handbook':
        return <FileText className="w-5 h-5 text-be-teal shrink-0" />;
      case 'mosaic-guide':
        return <BookOpen className="w-5 h-5 text-be-gold shrink-0" />;
      default:
        return <Users className="w-5 h-5 text-be-ocean shrink-0" />;
    }
  };

  const BackToHomeBar = ({ currentLabel }) => (
    <div className="bg-be-parchment/90 border-b border-be-sand px-4 sm:px-6 lg:px-8 py-3">
      <div className="max-w-7xl mx-auto flex items-center justify-between text-xs">
        <button
          type="button"
          onClick={() => navigateToPage('home')}
          className="inline-flex items-center gap-1.5 font-semibold text-be-ocean hover:text-be-teal transition"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to Home Mosaic
        </button>
        <span className="uppercase tracking-widest font-bold text-be-muted">
          {currentLabel}
        </span>
      </div>
    </div>
  );

  return (
    <div id="top" className="min-h-screen flex flex-col bg-be-cream text-be-ink">
      <Navbar activeSection={highlightedNav} onSelectSection={navigateToPage} />

      <main className="flex-grow">
        {/* ================= PAGE 1: HOME ================= */}
        {activePage === 'home' && (
          <>
            <section className="relative py-14 sm:py-20 px-4 sm:px-6 lg:px-8 watercolor-wash-teal mosaic-bg-pattern overflow-hidden">
              <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
                {/* Left Editorial Story Column */}
                <div className="lg:col-span-6 space-y-6">
                  <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-be-sage border border-be-teal/25 text-be-teal text-xs font-bold uppercase tracking-widest">
                    <Sparkles className="w-3.5 h-3.5 text-be-gold" />
                    Connect ~ Trust ~ Evolve
                  </div>

                  <h1 className="font-editorial text-4xl sm:text-6xl font-bold text-be-oceanDark leading-[1.08] tracking-tight">
                    A school experience that grows{' '}
                    <span className="italic font-normal text-be-teal underline decoration-be-gold decoration-wavy underline-offset-8">
                      like our learners.
                    </span>
                  </h1>

                  <p className="text-base sm:text-lg text-be-ink/85 leading-relaxed max-w-xl">
                    At <strong>Benedicite Education</strong>, our website is more than a collection of pages—it's a journey through the experiences, relationships, and curiosity that shape each learner's mosaic.
                  </p>

                  {/* Pill Action Row */}
                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <a
                      href="#journey-finder"
                      className="px-7 py-3.5 rounded-full bg-be-ocean text-be-cream font-semibold text-sm sm:text-base shadow-sm hover:bg-be-oceanDark transition"
                    >
                      Begin Your Journey
                    </a>
                    <button
                      type="button"
                      onClick={() => navigateToPage('learning-maps')}
                      className="px-7 py-3.5 rounded-full bg-be-cream border-2 border-be-ocean/25 text-be-oceanDark font-semibold text-sm sm:text-base hover:border-be-ocean transition"
                    >
                      Explore Learning Maps
                    </button>
                  </div>

                  {/* Campus Photo Strip + 3 Pillars */}
                  <div className="pt-4 flex flex-col sm:flex-row sm:items-center gap-5 border-t border-be-sand">
                    <div className="flex -space-x-3 shrink-0">
                      <img
                        src="/images/hero-be-sign-students.jpg"
                        alt="BE learners at campus sign"
                        className="w-12 h-12 rounded-full object-cover border-2 border-be-cream shadow-sm"
                      />
                      <img
                        src="/images/pk1-wooden-binoculars.jpg"
                        alt="Young explorer with wooden binoculars"
                        className="w-12 h-12 rounded-full object-cover border-2 border-be-cream shadow-sm"
                      />
                      <img
                        src="/images/elementary-tree-wonder.jpg"
                        alt="Elementary nature wonder"
                        className="w-12 h-12 rounded-full object-cover border-2 border-be-cream shadow-sm"
                      />
                      <img
                        src="/images/highschool-accordion-music.jpg"
                        alt="Student playing accordion"
                        className="w-12 h-12 rounded-full object-cover border-2 border-be-cream shadow-sm"
                      />
                    </div>
                    <div className="grid grid-cols-3 gap-4 flex-1">
                      <div>
                        <p className="font-editorial text-lg sm:text-xl font-bold text-be-ocean">PK1–12</p>
                        <p className="text-xs text-be-muted">Ages 2½ to 18</p>
                      </div>
                      <div>
                        <p className="font-editorial text-lg sm:text-xl font-bold text-be-teal">Mastery</p>
                        <p className="text-xs text-be-muted">Play to Purpose</p>
                      </div>
                      <div>
                        <p className="font-editorial text-lg sm:text-xl font-bold text-be-gold">Wentzville</p>
                        <p className="text-xs text-be-muted">725 Wall Street</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Interactive Mosaic Heart Roadmap */}
                <div className="lg:col-span-6">
                  <MosaicHeartNav
                    activeSection={highlightedNav}
                    onSelectSection={navigateToPage}
                  />
                </div>
              </div>
            </section>

            <WavyMarquee />
            <JourneySelector />
          </>
        )}

        {/* ================= PAGE 2: OUR STORY ================= */}
        {activePage === 'our-story' && (
          <>
            <BackToHomeBar currentLabel="Our Story & Philosophy" />
            <section id="our-story" className="py-20 px-4 sm:px-6 lg:px-8 bg-be-parchment mosaic-bg-pattern">
              <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
                  {/* Layered Mosaic Photo Collage */}
                  <div className="lg:col-span-5 relative pb-8">
                    <div className="rounded-t-[11rem] rounded-b-3xl overflow-hidden border-4 border-be-cream shadow-md bg-be-ocean aspect-[4/4.3]">
                      <img
                        src="/images/hero-be-sign-students.jpg"
                        alt="Benedicite Education learners gathered around the campus mosaic sign"
                        className="w-full h-full object-cover object-center"
                      />
                    </div>

                    {/* Overlapping Oval Inset Photo */}
                    <div className="hidden sm:block absolute -left-5 bottom-2 w-36 h-44 rounded-full overflow-hidden border-4 border-be-cream shadow-lg bg-be-sage">
                      <img
                        src="/images/pk1-wooden-binoculars.jpg"
                        alt="Young learner looking through wooden binoculars"
                        className="w-full h-full object-cover"
                      />
                    </div>

                    {/* Campus Tile Badge with BE-Mark-transparent.png */}
                    <div className="relative sm:absolute sm:-right-4 sm:bottom-0 mt-4 sm:mt-0 max-w-xs ml-auto bg-be-ocean text-be-cream px-5 py-4 rounded-2xl shadow-lg border-2 border-be-cream/30 flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-white p-1.5 shrink-0">
                        <img
                          src="/images/BE-Mark-transparent.png"
                          onError={handleHeartImgError}
                          alt="BE Heart"
                          className="w-full h-full object-contain"
                        />
                      </div>
                      <div>
                        <p className="font-editorial font-bold text-sm text-be-cream">
                          One Beautiful Mosaic
                        </p>
                        <p className="text-[11px] uppercase tracking-widest text-be-goldLight font-bold mt-0.5">
                          725 Wall Street · Wentzville, MO
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Philosophy & Mission Copy */}
                  <div className="lg:col-span-7 space-y-6">
                    <span className="text-xs font-bold uppercase tracking-[0.18em] text-be-teal">
                      Our Story & Mission
                    </span>
                    <h2 className="font-editorial text-4xl sm:text-5xl font-bold text-be-oceanDark leading-tight">
                      {SCHOOL_INFO.missionTitle}
                    </h2>
                    <p className="text-base sm:text-lg text-be-ink/85 leading-relaxed">
                      {SCHOOL_INFO.missionStatement}
                    </p>

                    {/* Connect / Trust / Evolve Mosaic Trio */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                      <div className="p-5 rounded-2xl bg-be-cream border-t-4 border-t-be-ocean border border-be-sand shadow-sm">
                        <h4 className="font-editorial text-xl font-bold text-be-ocean">Connect</h4>
                        <p className="text-xs sm:text-sm text-be-muted mt-1.5 leading-relaxed">
                          Both a social bond and looking within—tuning into our innermost core and strengths.
                        </p>
                      </div>
                      <div className="p-5 rounded-2xl bg-be-cream border-t-4 border-t-be-teal border border-be-sand shadow-sm">
                        <h4 className="font-editorial text-xl font-bold text-be-teal">Trust</h4>
                        <p className="text-xs sm:text-sm text-be-muted mt-1.5 leading-relaxed">
                          Remaining open to self-study, honest reflection, and guidance from trusted mentors.
                        </p>
                      </div>
                      <div className="p-5 rounded-2xl bg-be-cream border-t-4 border-t-be-gold border border-be-sand shadow-sm">
                        <h4 className="font-editorial text-xl font-bold text-be-gold">Evolve</h4>
                        <p className="text-xs sm:text-sm text-be-muted mt-1.5 leading-relaxed">
                          Looking first at how we can grow ourselves as we help make the world better.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* The Values We Live By Mosaic Grid */}
                <div className="bg-be-cream border border-be-sand rounded-[2rem] overflow-hidden shadow-sm">
                  <MosaicDividerBar />
                  <div className="p-7 sm:p-10">
                    <h3 className="font-editorial text-2xl sm:text-3xl font-bold text-be-oceanDark mb-6">
                      The Values We Live By
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                      {CORE_VALUES.map((val, idx) => {
                        const tileAccents = [
                          'border-l-4 border-l-be-ocean',
                          'border-l-4 border-l-be-teal',
                          'border-l-4 border-l-be-watercolor',
                          'border-l-4 border-l-be-gold'
                        ];
                        return (
                          <div
                            key={val.name}
                            className={`p-4 rounded-2xl bg-be-parchment/75 border border-be-sand/80 ${tileAccents[idx % 4]}`}
                          >
                            <h4 className="font-editorial font-bold text-lg text-be-ocean">{val.name}</h4>
                            <p className="text-xs sm:text-sm text-be-ink/80 mt-1 leading-relaxed">{val.desc}</p>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </>
        )}

        {/* ================= PAGE 3: PROGRAMS ================= */}
        {activePage === 'programs' && (
          <>
            <BackToHomeBar currentLabel="Multi-Age Programs" />
            <ProgramsGrid />
          </>
        )}

        {/* ================= PAGE 4: LEARNING MAPS ================= */}
        {activePage === 'learning-maps' && (
          <>
            <BackToHomeBar currentLabel="BE Learning Maps" />
            <LearningMaps />
          </>
        )}

        {/* ================= PAGE 5: ADMISSIONS ================= */}
        {activePage === 'admissions' && (
          <>
            <BackToHomeBar currentLabel="Admissions & Tuition" />
            <section id="admissions" className="py-20 px-4 sm:px-6 lg:px-8 bg-be-cream mosaic-bg-pattern">
              <div className="max-w-7xl mx-auto">
                <div className="text-center max-w-2xl mx-auto mb-14">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.18em] text-be-teal mb-2">
                    <HeartHandshake className="w-4 h-4 text-be-gold" />
                    Admissions & Tuition
                  </span>
                  <h2 className="font-editorial text-4xl sm:text-5xl font-bold text-be-oceanDark">
                    Choosing a school should feel welcoming.
                  </h2>
                  <p className="text-be-muted mt-3 text-base sm:text-lg">
                    Come experience our Wentzville learning spaces in person, meet our mentors, and see how BE partners with your family.
                  </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  {/* Left Column: Visit Options, Tuition Flexibility & FAQs */}
                  <div className="lg:col-span-7 space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="p-6 rounded-3xl bg-be-sage border-t-4 border-t-be-teal border border-be-teal/25">
                        <span className="text-xs font-bold uppercase tracking-wider text-be-teal">
                          Step 01 · Family Tour
                        </span>
                        <h3 className="font-editorial text-xl font-bold text-be-oceanDark mt-1">
                          Personal Campus Tour
                        </h3>
                        <p className="text-sm text-be-ink/85 mt-2 leading-relaxed">
                          Meet our team, tour 725 Wall Street, and ask questions. Available <strong>Mondays by appointment</strong> and <strong>Tue/Wed/Thu after school</strong>.
                        </p>
                      </div>

                      <div className="p-6 rounded-3xl bg-be-mist border-t-4 border-t-be-ocean border border-be-ocean/20">
                        <span className="text-xs font-bold uppercase tracking-wider text-be-ocean">
                          Step 02 · Experience BE
                        </span>
                        <h3 className="font-editorial text-xl font-bold text-be-oceanDark mt-1">
                          Student & Parent Observation
                        </h3>
                        <p className="text-sm text-be-ink/85 mt-2 leading-relaxed">
                          Join us during live learning hours on <strong>Tuesdays, Wednesdays, or Thursdays</strong> to feel the warmth and rhythm of BE firsthand.
                        </p>
                      </div>
                    </div>

                    {/* Tuition & Discounts Card */}
                    <div className="p-6 sm:p-8 rounded-3xl bg-be-parchment border border-be-sand">
                      <h3 className="font-editorial text-2xl font-bold text-be-oceanDark mb-4">
                        Flexible Tuition Plans & Family Discounts
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div>
                          <p className="text-xs font-bold uppercase tracking-wider text-be-muted mb-2.5">
                            4 Payment Schedules
                          </p>
                          <ul className="space-y-2">
                            {SCHOOL_INFO.tuitionOptions.map((opt) => (
                              <li key={opt} className="flex items-center gap-2 text-sm font-medium text-be-ink">
                                <Check className="w-4 h-4 text-be-teal" />
                                {opt}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <p className="text-xs font-bold uppercase tracking-wider text-be-muted mb-2.5">
                            Multi-Child Family Discounts
                          </p>
                          <ul className="space-y-2">
                            {SCHOOL_INFO.multiChildDiscounts.map((item) => (
                              <li key={item.child} className="flex items-center justify-between text-sm bg-be-cream px-3.5 py-2 rounded-xl border border-be-sand">
                                <span className="font-semibold text-be-oceanDark">{item.child}</span>
                                <span className="font-bold text-be-teal">{item.discount}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>

                    {/* Accordion FAQs */}
                    <div className="space-y-3">
                      <h3 className="font-editorial text-2xl font-bold text-be-oceanDark">
                        Frequently Asked Questions
                      </h3>
                      {ADMISSIONS_FAQS.map((faq, idx) => {
                        const isOpen = openFaq === idx;
                        return (
                          <div
                            key={idx}
                            className="rounded-2xl border border-be-sand bg-be-cream overflow-hidden"
                          >
                            <button
                              type="button"
                              onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                              className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 font-semibold text-be-oceanDark text-sm sm:text-base"
                            >
                              <span>{faq.q}</span>
                              <ChevronDown
                                className={`w-4 h-4 text-be-ocean shrink-0 transition-transform ${
                                  isOpen ? 'rotate-180' : ''
                                }`}
                              />
                            </button>
                            {isOpen && (
                              <div className="px-5 pb-4 text-sm text-be-ink/80 leading-relaxed border-t border-be-sand/60 pt-3">
                                {faq.a}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Right Column: Interactive Visit & Inquiry Form */}
                  <div className="lg:col-span-5 bg-be-ocean text-be-cream rounded-[2rem] overflow-hidden shadow-md">
                    <MosaicDividerBar />
                    <div className="p-7 sm:p-9">
                      <span className="inline-block text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full bg-be-gold text-be-ink mb-3">
                        Start a Conversation
                      </span>
                      <h3 className="font-editorial text-2xl sm:text-3xl font-bold">
                        Schedule Your Visit
                      </h3>
                      <p className="text-sm text-be-cream/85 mt-2 mb-6">
                        Fill out your details below to send an inquiry straight to <strong>admin@benedicite.net</strong>.
                      </p>

                      {tourSubmitted ? (
                        <div className="p-6 rounded-2xl bg-be-oceanDark border border-be-watercolor/40 space-y-4">
                          <h4 className="font-editorial text-xl font-bold text-be-goldLight">
                            Ready to connect, {formState.name || 'Friend'}!
                          </h4>
                          <p className="text-sm text-be-cream/90 leading-relaxed">
                            We've prepared your message for our Wentzville admissions team. If your email app didn't open automatically, click below to send directly:
                          </p>
                          <a
                            href={buildMailtoHref()}
                            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-be-gold text-be-ink font-bold text-xs uppercase tracking-wider hover:brightness-105"
                          >
                            <Mail className="w-4 h-4" />
                            Open Email to admin@benedicite.net
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                          <div>
                            <button
                              type="button"
                              onClick={() => setTourSubmitted(false)}
                              className="text-xs font-semibold text-be-goldLight underline"
                            >
                              Edit or send another request
                            </button>
                          </div>
                        </div>
                      ) : (
                        <form onSubmit={handleTourSubmit} className="space-y-4">
                          <div>
                            <label className="block text-xs font-semibold uppercase tracking-wider mb-1.5 text-be-cream/90">
                              Full Name *
                            </label>
                            <input
                              type="text"
                              required
                              value={formState.name}
                              onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                              placeholder="Jane Doe"
                              className="w-full px-4 py-3 rounded-xl bg-be-cream text-be-ink text-sm focus:outline-none focus:ring-2 focus:ring-be-gold"
                            />
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <div>
                              <label className="block text-xs font-semibold uppercase tracking-wider mb-1.5 text-be-cream/90">
                                Email Address *
                              </label>
                              <input
                                type="email"
                                required
                                value={formState.email}
                                onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                                placeholder="family@example.com"
                                className="w-full px-4 py-3 rounded-xl bg-be-cream text-be-ink text-sm focus:outline-none focus:ring-2 focus:ring-be-gold"
                              />
                            </div>
                            <div>
                              <label className="block text-xs font-semibold uppercase tracking-wider mb-1.5 text-be-cream/90">
                                Phone (Optional)
                              </label>
                              <input
                                type="tel"
                                value={formState.phone}
                                onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                                placeholder="(636) 555-0199"
                                className="w-full px-4 py-3 rounded-xl bg-be-cream text-be-ink text-sm focus:outline-none focus:ring-2 focus:ring-be-gold"
                              />
                            </div>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <div>
                              <label className="block text-xs font-semibold uppercase tracking-wider mb-1.5 text-be-cream/90">
                                I am a...
                              </label>
                              <select
                                value={formState.role}
                                onChange={(e) => setFormState({ ...formState, role: e.target.value })}
                                className="w-full px-3.5 py-3 rounded-xl bg-be-cream text-be-ink text-sm focus:outline-none"
                              >
                                <option>Interested Parent</option>
                                <option>Interested Student</option>
                                <option>Interested Educator</option>
                                <option>Community Sponsor</option>
                              </select>
                            </div>
                            <div>
                              <label className="block text-xs font-semibold uppercase tracking-wider mb-1.5 text-be-cream/90">
                                Preferred Visit
                              </label>
                              <select
                                value={formState.visitType}
                                onChange={(e) => setFormState({ ...formState, visitType: e.target.value })}
                                className="w-full px-3.5 py-3 rounded-xl bg-be-cream text-be-ink text-sm focus:outline-none"
                              >
                                <option>Personal Tour (Mon or T/W/Th)</option>
                                <option>Student Observation Day</option>
                                <option>General Info Call</option>
                              </select>
                            </div>
                          </div>

                          <div>
                            <label className="block text-xs font-semibold uppercase tracking-wider mb-1.5 text-be-cream/90">
                              Tell us about your learner
                            </label>
                            <textarea
                              rows="3"
                              value={formState.message}
                              onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                              placeholder="Ages, interests, questions..."
                              className="w-full px-4 py-3 rounded-xl bg-be-cream text-be-ink text-sm focus:outline-none focus:ring-2 focus:ring-be-gold"
                            />
                          </div>

                          <button
                            type="submit"
                            disabled={submitting}
                            className="w-full py-3.5 rounded-full bg-be-gold text-be-ink font-bold text-sm flex items-center justify-center gap-2 hover:brightness-105 transition shadow-sm"
                          >
                            <Send className="w-4 h-4" />
                            {submitting ? 'Preparing Message...' : 'Request Visit & Info'}
                          </button>
                        </form>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </>
        )}

        {/* ================= PAGE 6: STUDENT LIFE ================= */}
        {activePage === 'student-life' && (
          <>
            <BackToHomeBar currentLabel="Student Life" />
            <section id="student-life" className="py-20 px-4 sm:px-6 lg:px-8 watercolor-wash-gold mosaic-bg-pattern">
              <div className="max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-[0.18em] text-be-teal">
                      Life Beyond the Classroom
                    </span>
                    <h2 className="font-editorial text-4xl sm:text-5xl font-bold text-be-oceanDark mt-2">
                      Student Life & Community Stories
                    </h2>
                  </div>
                  <p className="text-sm text-be-muted max-w-md">
                    Real moments, real learners, real connections—across our Wentzville campus, local parks, and environmental projects.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {STUDENT_LIFE_STORIES.map((story, idx) => (
                    <div
                      key={idx}
                      className="bg-be-cream border border-be-sand rounded-3xl overflow-hidden flex flex-col justify-between hover:shadow-md transition group"
                    >
                      <div>
                        <div className="h-48 w-full overflow-hidden bg-be-sand/40">
                          <img
                            src={story.image}
                            alt={story.title}
                            className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                            loading="lazy"
                          />
                        </div>
                        <div className="p-6">
                          <span className="inline-block text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-be-sage text-be-teal mb-3">
                            {story.category}
                          </span>
                          <h3 className="font-editorial text-xl font-bold text-be-oceanDark">
                            {story.title}
                          </h3>
                          <p className="text-sm text-be-ink/80 mt-2.5 leading-relaxed">
                            {story.excerpt}
                          </p>
                        </div>
                      </div>
                      <div className="px-6 pb-5">
                        <span className="text-xs font-bold text-be-ocean">
                          Life at BE →
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </>
        )}

        {/* ================= PAGE 7: RESOURCES ================= */}
        {activePage === 'resources' && (
          <>
            <BackToHomeBar currentLabel="Family & Educator Resources" />
            <section id="resources" className="py-20 px-4 sm:px-6 lg:px-8 watercolor-wash-gold mosaic-bg-pattern">
              <div className="max-w-7xl mx-auto">
                <div className="bg-be-cream border-2 border-be-sand rounded-[2rem] overflow-hidden shadow-sm">
                  <MosaicDividerBar />
                  <div className="p-8 sm:p-10">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                      <div>
                        <span className="text-xs font-bold uppercase tracking-widest text-be-gold">
                          Family & Educator Hub
                        </span>
                        <h3 className="font-editorial text-3xl font-bold text-be-oceanDark mt-1">
                          Everything families need, all in one place.
                        </h3>
                        <p className="text-sm text-be-muted mt-1">
                          Open or download our official 2026–2027 School Calendar, Family Handbook, and BE Learning Mosaic Guide.
                        </p>
                      </div>
                      <a
                        href="mailto:admin@benedicite.net"
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-be-ocean text-be-cream text-sm font-semibold hover:bg-be-oceanDark transition shrink-0"
                      >
                        <Mail className="w-4 h-4" />
                        Contact Office
                      </a>
                    </div>

                    {/* 4 Interactive Downloadable Resource Cards */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
                      {FAMILY_RESOURCES.map((res) => (
                        <a
                          key={res.id}
                          href={res.href}
                          target={res.href.startsWith('mailto:') ? undefined : '_blank'}
                          rel={res.href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                          className={`p-5 rounded-2xl border-2 ${res.accentColor} flex flex-col justify-between hover:-translate-y-1 hover:shadow-md transition group`}
                        >
                          <div>
                            <div className="flex items-center justify-between gap-2 mb-3">
                              <div className="w-10 h-10 rounded-xl bg-be-cream border border-be-sand flex items-center justify-center">
                                {getResourceIcon(res.id)}
                              </div>
                              <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-be-cream text-be-oceanDark border border-be-sand">
                                {res.badge}
                              </span>
                            </div>
                            <h4 className="font-editorial font-bold text-be-oceanDark text-lg group-hover:text-be-ocean">
                              {res.title}
                            </h4>
                            <p className="text-xs text-be-ink/80 mt-2 leading-relaxed">
                              {res.description}
                            </p>
                          </div>

                          <div className="mt-5 pt-3 border-t border-be-oceanDark/10 flex items-center justify-between text-xs font-bold text-be-ocean group-hover:text-be-teal">
                            <span>{res.actionLabel}</span>
                            <Download className="w-4 h-4" />
                          </div>
                        </a>
                      ))}
                    </div>

                    {/* Quick Highlights from 2026-2027 School Calendar & Handbook */}
                    <div className="rounded-2xl bg-be-parchment border border-be-sand p-6">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                        <h4 className="font-editorial text-xl font-bold text-be-oceanDark">
                          2026–2027 Key School Dates & Hours at a Glance
                        </h4>
                        <span className="text-xs font-semibold text-be-teal">
                          School Hours: Mon–Thu · 8:30 AM – 3:20 PM
                        </span>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                        {UPCOMING_KEY_DATES.map((item, idx) => (
                          <div
                            key={idx}
                            className="bg-be-cream rounded-xl p-3.5 border border-be-sand flex flex-col justify-between"
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-xs font-bold text-be-ocean">{item.date}</span>
                              <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-be-sage text-be-teal">
                                {item.type}
                              </span>
                            </div>
                            <p className="text-xs sm:text-sm font-medium text-be-ink mt-1.5">
                              {item.event}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </>
        )}
      </main>

      {/* Contact/Footer section appears ONLY at the bottom */}
      <Footer />
    </div>
  );
}
