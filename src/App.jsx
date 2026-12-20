import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import MosaicHeartNav from './components/MosaicHeartNav';
import ProgramsGrid from './components/ProgramsGrid';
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
  Calendar,
  CheckCircle2,
  MapPin,
  FileText,
  ExternalLink,
  Send,
  X,
  Printer
} from 'lucide-react';

const WEB3FORMS_ACCESS_KEY = '1970aff6-9456-4937-b4e3-d1b46c91ef68';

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
    title: 'Primary Learning',
    summary:
      'Joyful sensory exploration, practical life independence, foundational literacy & numeracy, and outdoor discovery.',
    targetSection: 'programs',
    cta: 'Explore Primary (PK1)',
    image: '/images/pk1-scarves.jpg',
    imageAlt: 'Primary PK1 learners playing with scarves'
  },
  {
    id: 'elementary',
    ageLabel: 'Ages 6 – 12',
    title: 'Elementary Learning',
    summary:
      'Multi-age project inquiry, Individualized Learning Plans, Geometry City, ASL, and mastery-based growth.',
    targetSection: 'programs',
    cta: 'Explore Elementary',
    image: '/images/elementary-math-beads.jpg',
    imageAlt: 'Elementary learners working with math beads'
  },
  {
    id: 'adolescent',
    ageLabel: 'Ages 12 – 18',
    title: 'Middle & High School',
    summary:
      'Real-world leadership, Socratic seminars, internships, personalized high school pathways, and college/career readiness.',
    targetSection: 'programs',
    cta: 'Explore Adolescent & HS',
    image: '/images/highschool-be-sign.jpg',
    imageAlt: 'High school learners by the BE sign'
  },
  {
    id: 'visit',
    ageLabel: 'Prospective Families',
    title: 'Schedule a Visit',
    summary:
      'Walk our Wentzville learning spaces at 725 Wall Street, observe learners in action, and explore tuition options.',
    targetSection: 'admissions',
    cta: 'Book a Personal Tour'
  }
];

const LEARNING_MAP_PILLARS = [
  {
    id: 'continuum',
    title: 'The Learning Continuum',
    tag: 'Mastery Over Age',
    summary:
      'Learners progress along a continuous developmental arc from concrete hands-on exploration to abstract synthesis—moving forward as soon as mastery is demonstrated rather than waiting for a calendar year.',
    highlights: [
      'Self-paced fluency in literacy, mathematics, and scientific reasoning',
      'No artificial ceilings or punitive letter-grade labels',
      'Portfolio milestones celebrated with family and learning guides'
    ]
  },
  {
    id: 'ilp',
    title: 'Individualized Learning Plan (ILP)',
    tag: 'Co-Created Goals',
    summary:
      'Every student partners with guides and parents to craft a living Individualized Learning Plan tailored to their strengths, curiosities, and growth edges.',
    highlights: [
      'Weekly goal-setting sprints and reflection check-ins',
      'Balanced focus across core academics, creative arts, and executive function',
      'Adaptive support for neurodiverse and accelerated learners alike'
    ]
  },
  {
    id: 'anchors',
    title: 'Learning Anchors & BE Lenses',
    tag: 'Interdisciplinary Inquiry',
    summary:
      'Big ideas are examined through multiple BE Lenses—historical, scientific, ethical, artistic, and ecological—anchoring knowledge in real-world meaning.',
    highlights: [
      'Deep-dive learning quests connecting math, writing, and design',
      'Field experiences throughout Wentzville and St. Louis',
      'Public exhibitions of student work each session'
    ]
  },
  {
    id: 'rings',
    title: 'Rings of Responsibility',
    tag: 'Self · Learning · World',
    summary:
      'Character and leadership grow outward in concentric rings: caring for oneself, contributing to our learning community, and stewarding the wider world.',
    highlights: [
      'Daily peer mentorship across multi-age learning spaces',
      'Learner-led community agreements and conflict resolution',
      'Service learning and environmental stewardship projects'
    ]
  }
];

const CALENDAR_2026_2027 = [
  {
    month: 'December 2026',
    events: [
      { date: 'Dec 11, 2026', time: '6:30 PM – 7:30 PM', event: 'Rainbow Fish Performance', category: 'Family Event' },
      { date: 'Dec 14, 2026', time: 'All day', event: 'Beginning of Stuco Spirit Week', category: 'School Event' },
      { date: 'Dec 15, 2026', time: 'All day', event: 'Krispy Kreme Fundraiser', category: 'Family Event' },
      { date: 'Dec 15, 2026', time: '1:00 PM – 2:00 PM', event: 'AD Wing Career Fair', category: 'School Event' },
      { date: 'Dec 17, 2026', time: '6:00 PM – 8:00 PM', event: 'Christmas Program', category: 'Family Event' },
      { date: 'Dec 21 – Dec 31, 2026', time: 'All day', event: 'Christmas Break — No School', category: 'No School' }
    ]
  },
  {
    month: 'January 2027',
    events: [
      { date: 'Jan 1 – Jan 4, 2027', time: 'All day', event: 'Christmas Break — No School', category: 'No School' },
      { date: 'Jan 5, 2027', time: 'All day', event: 'Classes Resume', category: 'School Event' },
      { date: 'Jan 14, 2027', time: 'All day', event: 'Panda Express Dine to Donate', category: 'Family Event' },
      { date: 'Jan 18, 2027', time: 'All day', event: 'Martin Luther King Jr. Day — No School', category: 'No School' }
    ]
  },
  {
    month: 'February 2027',
    events: [
      { date: 'Feb 15, 2027', time: 'All day', event: 'Presidents Day — No School', category: 'No School' },
      { date: 'Feb 23, 2027', time: 'All day', event: 'Krispy Kreme Fundraiser', category: 'Family Event' },
      { date: 'Feb 25, 2027', time: 'All day', event: 'No School — Family Conferences', category: 'No School' }
    ]
  },
  {
    month: 'March 2027',
    events: [
      { date: 'Mar 21, 2027', time: 'All day', event: 'Chipotle Dine to Donate', category: 'Family Event' },
      { date: 'Mar 24, 2027', time: 'All day', event: 'School Pictures', category: 'School Event' },
      { date: 'Mar 29 – Mar 31, 2027', time: 'All day', event: 'Spring Break — No School', category: 'No School' }
    ]
  },
  {
    month: 'April 2027',
    events: [
      { date: 'Apr 1 – Apr 6, 2027', time: 'All day', event: 'Spring Break — No School', category: 'No School' },
      { date: 'Apr 7, 2027', time: 'All day', event: 'Classes Resume', category: 'School Event' },
      { date: 'Apr 11, 2027', time: '12:00 PM – 8:00 PM', event: 'Cold Stone Fundraiser', category: 'Family Event' },
      { date: 'Apr 14, 2027', time: 'All day', event: 'Picture Retakes', category: 'School Event' },
      { date: 'Apr 29, 2027', time: '6:00 PM – 7:30 PM', event: 'Senior Capstones', category: 'School Event' }
    ]
  },
  {
    month: 'May 2027',
    events: [
      { date: 'May 4, 2027', time: 'All day', event: 'Chick-fil-A Fundraiser', category: 'Family Event' },
      { date: 'May 12, 2027', time: 'All day', event: 'Senior Lunch', category: 'School Event' },
      { date: 'May 20, 2027', time: '6:30 PM – 7:30 PM', event: 'Graduation', category: 'School Event' },
      { date: 'May 27, 2027', time: 'Dismiss at 12:00 PM', event: 'Last Day of School', category: 'School Event' }
    ]
  }
];

const HANDBOOK_SECTIONS = [
  {
    title: 'Mission & Contact Information',
    body: [
      'Our mission is to BE better. Every day, we cultivate a culture that believes in meaningful education for all. We strive for visible learning that transfers to support each individual in meeting their personal goals through Perception, Connection, and Change.',
      'Emergencies during school hours: Contact Larenda Scales at 314-580-8296. Non-emergencies: admin@benedicite.net.',
      'School Hours: Monday, Tuesday, Wednesday, Thursday — 8:30 AM – 3:20 PM.'
    ]
  },
  {
    title: 'Arrival, Dismissal & Late Pick-Up Policy',
    body: [
      'Arrival (8:30 – 8:40 AM): Elementary Wing enters through the double doors to the left of the Portico when facing WUMC. Adolescent Wing enters through the main covered entrance once a Learning Guide is at the door. Doors lock at 8:40 AM; call/text 314-580-8296 after 8:40 AM.',
      'Dismissal (3:20 – 3:30 PM): Elementary Wing dismisses through the double doors left of the Portico (parents come to the door). Adolescent Wing dismisses through the rear playground door (or main doors during rain).',
      'Late Pick-Up Policy: All learners must be picked up by 3:30 PM. A $20 flat fee applies between 3:31 PM and 3:45 PM, plus $1 per additional minute after 3:45 PM (invoiced via SchoolCues).'
    ]
  },
  {
    title: 'Weather Closings, Absences & Holidays',
    body: [
      'Inclement Weather: BE follows Wentzville public school closing guidelines, plus SchoolCues alerts if staffing travel is unsafe.',
      'Absences: Email admin@benedicite.net by 9:00 AM if your child will be absent. For extended vacations, notify both your child’s teacher and admin@benedicite.net.',
      'Closed Holidays: Thanksgiving Break, Christmas Break, Martin Luther King Jr. Day, Presidents Day, Spring Break, Conference Day, and scheduled PD Days. Tuition is due in full for holiday weeks.'
    ]
  },
  {
    title: 'Health, Illness, First Aid & Medication',
    body: [
      'Keep your child home for fever of 100.4°F+ (must be fever-free 24 hours without medication) or vomiting/diarrhea (symptom-free 24 hours). A Doctor Note is required to return after severe earache/sore throat, undiagnosed rash/pink eye, contagious illness, or lice.',
      'Immunization or signed exemption forms must be on file prior to the first day of the 2026–2027 school year. Ill children at school must be picked up within 1 hour of notification.',
      'First Aid & Medication: A nurse is on campus 3 days each week alongside CPR/First Aid-certified staff. All medications (including vitamins) require a completed Medication Form, original labeled container, and direct handoff to a Learning Guide.'
    ]
  },
  {
    title: 'Meals, Birthdays & Nut-Free Elementary Wing',
    body: [
      'Students bring their own lunch, healthy snacks, and reusable water bottle daily. The Elementary Wing is strictly a nut-free environment.',
      'Birthdays & Parties: Families may bring a class treat after checking with the teacher regarding classroom allergies.'
    ]
  },
  {
    title: 'Cell Phone Policy, Belongings & Dress Guidelines',
    body: [
      'Cell Phones: Per Missouri state law, student cell phone use during school hours is not permitted. Phones must stay in vehicles or turned off inside book bags. To reach a learner during the day, call Larenda (314-580-8296), Ms. Mary (314-239-6417), Ms. Jess (636-734-6608), or WUMC office (636-327-6377) in emergencies.',
      'Personal Belongings: Pack an extra set of labeled clothes in a Ziploc bag and seasonal outdoor gear (gloves, hats, boots). Toys should stay at home.',
      'Dress Guidelines: Clothing should cover chest/midriff, mid-thigh length for shorts/skirts, no visible undergarments, and no inappropriate graphics.'
    ]
  },
  {
    title: 'Property Expectations, Safety & Anti-Bullying Policy',
    body: [
      'Shared WUMC & BE Spaces: Students and families treat all classrooms, playgrounds, and materials with care. Accidental damage must be reported immediately; families may be billed for intentional or repeated negligent damage.',
      'Zero Tolerance: Weapons, smoking, vaping, e-cigarettes, and all legal/illegal substances are strictly prohibited on campus. Authorized pick-up individuals must be listed in SchoolCues and present a driver’s license.',
      'Anti-Bullying & Restorative Approach: BE prioritizes emotional and physical safety, proactive SEL, morning meetings, and restorative conferences focused on accountability, empathy, and healing.'
    ]
  },
  {
    title: 'Volunteers, PTO & Family Communication',
    body: [
      'Volunteers & PTO: Family volunteers complete a background check prior to campus participation. Join our PTO (admin@benedicite.net) to help plan celebrations, support guides, organize fundraisers, and build community.',
      'Conferences & SchoolCues: Scheduled Family Conferences take place in February (additional conferences available anytime). All families must be enrolled in SchoolCues for announcements and Handbook Agreement verification.'
    ]
  },
  {
    title: '2026–2027 Tuition & Enrollment Policies',
    body: [
      'Primary – Elementary (4-day / Private option): $10,070.55 yearly.',
      'Adolescent Middle – High School (4-day / Private option): $10,782.45 yearly. (Three-day homeschool status with record keeping and off-day work is available for the above prices.)',
      'Sibling Discounts & Billing: 5% discount for 2nd child, 10% for 3rd child, 15% for 4th child. Fee-free ACH payments in SchoolCues (credit card fees apply; $25 late fee after 10 days). Withdrawal requires 2 weeks’ written notice; tuition is non-refundable unless the spot is filled.'
    ]
  }
];

function BuiltInJourneyFinder({ onSelectSection }) {
  return (
    <section
      id="journey-finder"
      className="py-16 lg:py-20 border-y border-white/60 bg-white/30 backdrop-blur-md"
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
            Select your child’s stage or book a learning visit to explore how Benedicite Education personalizes learning from Primary through High School.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {JOURNEY_PATHS.map((path) => (
            <div
              key={path.id}
              className="glossy-panel rounded-3xl p-6 flex flex-col justify-between hover:-translate-y-0.5 transition duration-300 relative overflow-hidden group min-h-[260px]"
            >
              {path.image && (
                <>
                  <img
                    src={path.image}
                    alt={path.imageAlt}
                    className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    className="absolute inset-0 bg-white/55 transition-colors duration-300 group-hover:bg-white/40"
                    aria-hidden="true"
                  />
                </>
              )}

              <div className="relative z-10">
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
                <p className="mt-2.5 text-sm text-be-ink font-medium leading-relaxed">
                  {path.summary}
                </p>
              </div>

              <button
                type="button"
                onClick={() => onSelectSection(path.targetSection)}
                className="relative z-10 mt-6 inline-flex items-center justify-between w-full px-4 py-3 rounded-2xl bg-gradient-to-b from-be-ocean to-be-oceanDark text-be-cream text-xs font-bold uppercase tracking-wider shadow-sm hover:brightness-110 transition border border-white/25"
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

function BuiltInLearningMapsView({ onSelectSection }) {
  const [selectedPillarId, setSelectedPillarId] = useState('continuum');
  const activePillar =
    LEARNING_MAP_PILLARS.find((p) => p.id === selectedPillarId) || LEARNING_MAP_PILLARS[0];

  return (
    <section className="relative py-16 lg:py-24 overflow-hidden">
      <MosaicCornerCluster
        position="top-left"
        className="absolute top-0 left-0 w-44 sm:w-60 opacity-75"
      />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
        <div className="text-center max-w-3xl mx-auto">
          <MosaicCompassMedallion className="w-60 h-32 mx-auto mb-3" />
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-be-teal mb-2">
            Learning Maps · How We Grow
          </p>
          <h1 className="font-editorial text-4xl sm:text-5xl font-bold text-be-oceanDark">
            Learning Isn’t Linear. It’s a Mosaic.
          </h1>
          <p className="mt-4 text-base sm:text-lg text-be-ink/85 leading-relaxed">
            Explore the four interconnected frameworks that guide every student’s academic mastery, personal ownership, and real-world curiosity at Benedicite Education.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {LEARNING_MAP_PILLARS.map((pillar) => {
            const isSelected = pillar.id === activePillar.id;
            return (
              <button
                key={pillar.id}
                type="button"
                onClick={() => setSelectedPillarId(pillar.id)}
                className={`text-left p-5 rounded-3xl transition ${
                  isSelected
                    ? 'glossy-panel-dark text-be-cream border-be-gold'
                    : 'glossy-panel text-be-oceanDark hover:brightness-105'
                }`}
              >
                <span
                  className={`text-[11px] font-bold uppercase tracking-wider ${
                    isSelected ? 'text-be-goldLight' : 'text-be-teal'
                  }`}
                >
                  {pillar.tag}
                </span>
                <h2 className="font-editorial text-xl font-bold mt-1">{pillar.title}</h2>
              </button>
            );
          })}
        </div>

        <div className="glossy-panel rounded-3xl p-8 sm:p-10">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-white/70">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-be-teal">
                {activePillar.tag}
              </span>
              <h3 className="font-editorial text-2xl sm:text-3xl font-bold text-be-oceanDark mt-1">
                {activePillar.title}
              </h3>
            </div>
            <button
              type="button"
              onClick={() => onSelectSection('programs')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-b from-be-teal to-be-ocean text-white font-bold text-xs uppercase tracking-wider shadow-sm hover:brightness-110 transition border border-white/30"
            >
              See Age Groups
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <p className="mt-6 text-base sm:text-lg text-be-ink/85 leading-relaxed">
            {activePillar.summary}
          </p>

          <ul className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
            {activePillar.highlights.map((item, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2.5 p-4 rounded-2xl glossy-pill text-sm text-be-ink"
              >
                <CheckCircle2 className="w-4 h-4 text-be-teal shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function BuiltInAdmissionsView() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // "success" | "error" | null

  const handleTourSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    const formData = new FormData(e.target);
    formData.append('access_key', WEB3FORMS_ACCESS_KEY);
    formData.append('subject', 'New Tour / Info Packet Request — Benedicite Education');
    formData.append('from_name', 'Benedicite Education Website');

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify(Object.fromEntries(formData))
      });

      const result = await response.json();
      if (result.success) {
        setSubmitStatus('success');
        e.target.reset();
      } else {
        setSubmitStatus('error');
      }
    } catch (err) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="relative py-16 lg:py-24 overflow-hidden">
      <MosaicCornerCluster
        position="top-right"
        className="absolute top-0 right-0 w-44 sm:w-60 opacity-75"
      />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
        <div className="text-center max-w-3xl mx-auto">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-be-teal mb-2">
            Admissions · Join Our Community
          </p>
          <h1 className="font-editorial text-4xl sm:text-5xl font-bold text-be-oceanDark">
            Choosing a School Should Feel Welcoming
          </h1>
          <p className="mt-4 text-base sm:text-lg text-be-ink/85 leading-relaxed">
            Come walk our learning spaces at 725 Wall Street in Wentzville, meet our guides, and see how learners thrive in a joyful four-day school week.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-6 space-y-5">
            <div className="glossy-panel rounded-3xl p-6">
              <span className="text-xs font-bold uppercase tracking-widest text-be-teal">
                Step 1 · Experience BE
              </span>
              <h2 className="font-editorial text-2xl font-bold text-be-oceanDark mt-1">
                Schedule a Tour
              </h2>
              <p className="mt-2 text-sm text-be-ink/85 leading-relaxed">
                Meet with our leadership team, observe multi-age learning in action, and share your child’s unique strengths and interests.
              </p>
            </div>

            <div className="glossy-panel rounded-3xl p-6">
              <span className="text-xs font-bold uppercase tracking-widest text-be-ocean">
                Step 2 · Student Visit Day
              </span>
              <h2 className="font-editorial text-2xl font-bold text-be-oceanDark mt-1">
                Shadow & Explore with Peers
              </h2>
              <p className="mt-2 text-sm text-be-ink/85 leading-relaxed">
                Prospective students spend a morning or full day alongside peers to experience hands-on projects, circles, and outdoor play firsthand.
              </p>
            </div>

            <div className="glossy-panel rounded-3xl p-6">
              <span className="text-xs font-bold uppercase tracking-widest text-be-gold">
                Step 3 · Family Partnership
              </span>
              <h2 className="font-editorial text-2xl font-bold text-be-oceanDark mt-1">
                Flexible Tuition & Multi-Child Discounts
              </h2>
              <p className="mt-2 text-sm text-be-ink/85 leading-relaxed">
                We partner with families through transparent annual tuition, monthly payment plans, and sibling tuition reductions.
              </p>
            </div>
          </div>

          <div className="lg:col-span-6 glossy-panel rounded-3xl p-8">
            <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-be-oceanDark">
              Request a Tour or Info Packet
            </h2>
            <p className="text-sm text-be-muted mt-1">
              725 Wall Street, Wentzville, MO 63385 · Mon–Thu 8:30 AM – 3:20 PM
            </p>

            {submitStatus === 'success' ? (
              <div className="mt-6 p-6 rounded-2xl glossy-pill border border-be-teal text-be-oceanDark space-y-2">
                <p className="font-editorial text-xl font-bold">
                  Thank you for reaching out to Benedicite Education!
                </p>
                <p className="text-sm text-be-ink/85">
                  Our admissions team will contact you shortly to confirm your tour date. You can also reach us directly at{' '}
                  <a href="mailto:admin@benedicite.net" className="font-bold underline text-be-ocean">
                    admin@benedicite.net
                  </a>
                  .
                </p>
              </div>
            ) : (
              <form onSubmit={handleTourSubmit} className="mt-6 space-y-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-be-oceanDark mb-1">
                    Parent / Guardian Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    placeholder="Your full name"
                    className="w-full px-4 py-3 rounded-2xl border border-white/80 bg-white/65 backdrop-blur-sm text-sm focus:outline-none focus:border-be-ocean"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-be-oceanDark mb-1">
                      Email Address
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      placeholder="you@example.com"
                      className="w-full px-4 py-3 rounded-2xl border border-white/80 bg-white/65 backdrop-blur-sm text-sm focus:outline-none focus:border-be-ocean"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-be-oceanDark mb-1">
                      Learner Age / Program
                    </label>
                    <select
                      name="program"
                      className="w-full px-4 py-3 rounded-2xl border border-white/80 bg-white/65 backdrop-blur-sm text-sm focus:outline-none focus:border-be-ocean"
                    >
                      <option>Primary PK1 (Ages 2½–6)</option>
                      <option>Elementary (Ages 6–12)</option>
                      <option>Middle & High School (Ages 12–18)</option>
                      <option>Multiple Learners</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-be-oceanDark mb-1">
                    Questions or Preferred Tour Days
                  </label>
                  <textarea
                    rows="3"
                    name="message"
                    placeholder="Tell us a little about your learner..."
                    className="w-full px-4 py-3 rounded-2xl border border-white/80 bg-white/65 backdrop-blur-sm text-sm focus:outline-none focus:border-be-ocean"
                  />
                </div>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3.5 rounded-full bg-gradient-to-b from-be-goldLight to-be-gold text-be-ink font-bold text-sm shadow-md hover:brightness-105 transition border border-white/50 disabled:opacity-50"
                >
                  {isSubmitting ? 'Sending...' : 'Schedule My Personal Tour'}
                </button>
                {submitStatus === 'error' && (
                  <p className="text-sm font-medium text-rose-800 bg-rose-100/80 rounded-xl p-3">
                    Something went wrong. Please email us directly at admin@benedicite.net.
                  </p>
                )}
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function BuiltInResourcesView({ onSelectSection }) {
  const [parentName, setParentName] = useState('');
  const [parentEmail, setParentEmail] = useState('');
  const [parentMessage, setParentMessage] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [sendStatus, setSendStatus] = useState(null); // "success" | "error" | null
  const [activeDocModal, setActiveDocModal] = useState(null);

  const handleParentRequestSubmit = async (e) => {
    e.preventDefault();
    setIsSending(true);
    setSendStatus(null);

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: `Parent Information & Resources Request${parentName ? ` from ${parentName}` : ''}`,
          from_name: 'Benedicite Education Website',
          name: parentName,
          email: parentEmail,
          message: parentMessage
        })
      });

      const result = await response.json();
      if (result.success) {
        setSendStatus('success');
        setParentName('');
        setParentEmail('');
        setParentMessage('');
      } else {
        setSendStatus('error');
      }
    } catch (err) {
      setSendStatus('error');
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section className="relative py-16 lg:py-24 overflow-hidden">
      <MosaicCornerCluster
        position="top-left"
        className="absolute top-0 left-0 w-44 sm:w-60 opacity-75"
      />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
        <div className="text-center max-w-3xl mx-auto">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-be-teal mb-2">
            Family Resources · All in One Place
          </p>
          <h1 className="font-editorial text-4xl sm:text-5xl font-bold text-be-oceanDark">
            Guides, Schedules & Community Life
          </h1>
          <p className="mt-4 text-base sm:text-lg text-be-ink/85 leading-relaxed">
            Everything current and prospective Benedicite Education families need to stay connected throughout the school year.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          <div className="glossy-panel rounded-3xl p-7 flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <Calendar className="w-8 h-8 text-be-ocean" />
              <h2 className="font-editorial text-2xl font-bold text-be-oceanDark">
                2026-2027 School Calendar and Happenings
              </h2>
              <p className="text-sm text-be-ink/85 leading-relaxed">
                Our intentional four-day on-campus schedule (<strong>Monday – Thursday, 8:30 AM – 3:20 PM</strong>) preserves Fridays for family adventures, deep creative projects, and rest. Open the full 2026–2027 schedule of school events, fundraisers, breaks, and graduation below.
              </p>
            </div>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => setActiveDocModal('calendar')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-b from-be-ocean to-be-oceanDark text-be-cream text-xs font-bold uppercase tracking-wider shadow-sm hover:brightness-110 transition border border-white/25"
              >
                Open 2026–2027 Calendar & Happenings
                <ExternalLink className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="glossy-panel rounded-3xl p-7 flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <FileText className="w-8 h-8 text-be-teal" />
              <h2 className="font-editorial text-2xl font-bold text-be-oceanDark">
                Family Handbook and Mosaic Guide
              </h2>
              <p className="text-sm text-be-ink/85 leading-relaxed">
                Complete 2026–2027 Family Handbook covering arrival & dismissal, health & wellness policies, cell phone & dress guidelines, restorative anti-bullying practices, PTO involvement, and tuition details.
              </p>
            </div>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => setActiveDocModal('handbook')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-b from-be-teal to-be-ocean text-white text-xs font-bold uppercase tracking-wider shadow-sm hover:brightness-110 transition border border-white/25"
              >
                Open 2026–2027 Family Handbook
                <ExternalLink className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="glossy-panel rounded-3xl p-7 flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <Users className="w-8 h-8 text-be-gold" />
              <h2 className="font-editorial text-2xl font-bold text-be-oceanDark">
                Parent Information request and Resources
              </h2>
              <p className="text-sm text-be-ink/85 leading-relaxed">
                Have a question, PTO skill-share idea, or resource request? Submit your message below and it will be addressed directly to{' '}
                <a href="mailto:admin@benedicite.net" className="text-be-ocean font-semibold underline">
                  admin@benedicite.net
                </a>
                .
              </p>

              <form onSubmit={handleParentRequestSubmit} className="space-y-3 pt-1">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    required
                    value={parentName}
                    onChange={(e) => setParentName(e.target.value)}
                    placeholder="Your Name"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-white/80 bg-white/65 text-sm focus:outline-none focus:border-be-ocean"
                  />
                  <input
                    type="email"
                    required
                    value={parentEmail}
                    onChange={(e) => setParentEmail(e.target.value)}
                    placeholder="Your Email"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-white/80 bg-white/65 text-sm focus:outline-none focus:border-be-ocean"
                  />
                </div>
                <textarea
                  rows="3"
                  required
                  value={parentMessage}
                  onChange={(e) => setParentMessage(e.target.value)}
                  placeholder="Write your parent information request, question, or PTO note..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-white/80 bg-white/65 text-sm focus:outline-none focus:border-be-ocean"
                />
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <button
                    type="submit"
                    disabled={isSending}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-b from-be-goldLight to-be-gold text-be-ink text-xs font-bold uppercase tracking-wider shadow-sm hover:brightness-105 transition border border-white/50 disabled:opacity-50"
                  >
                    <Send className="w-3.5 h-3.5" />
                    {isSending ? 'Sending...' : 'Send to admin@benedicite.net'}
                  </button>
                  {sendStatus === 'success' && (
                    <span className="text-xs font-semibold text-be-teal">
                      Message sent!
                    </span>
                  )}
                  {sendStatus === 'error' && (
                    <span className="text-xs font-semibold text-rose-700">
                      Error sending—please email admin@benedicite.net.
                    </span>
                  )}
                </div>
              </form>
            </div>
          </div>

          <div className="glossy-panel rounded-3xl p-7 flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <MapPin className="w-8 h-8 text-be-ocean" />
              <h2 className="font-editorial text-2xl font-bold text-be-oceanDark">
                Campus Location and Direct Contact
              </h2>
              <p className="text-sm text-be-ink/85 leading-relaxed">
                <strong>725 Wall Street, Wentzville, MO 63385</strong>
                <br />
                Email:{' '}
                <a href="mailto:admin@benedicite.net" className="text-be-ocean font-semibold underline">
                  admin@benedicite.net
                </a>
                <br />
                School Hours Emergency Line: <strong>314-580-8296</strong> (Ms. Larenda)
              </p>
            </div>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => onSelectSection('admissions')}
                className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-be-teal hover:underline"
              >
                BOOK A VISIT →
              </button>
            </div>
          </div>
        </div>
      </div>

      {activeDocModal && (
        <div
          className="fixed inset-0 z-50 bg-be-oceanDark/60 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setActiveDocModal(null)}
        >
          <div
            className="glossy-panel rounded-3xl max-w-4xl w-full max-h-[88vh] flex flex-col shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 px-6 py-4 bg-white/75 border-b border-white/80">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-widest text-be-teal">
                  Benedicite Education · Official 2026–2027 Document
                </p>
                <h3 className="font-editorial text-xl sm:text-2xl font-bold text-be-oceanDark">
                  {activeDocModal === 'calendar'
                    ? '2026-2027 School Calendar and Happenings'
                    : 'Family Handbook and Mosaic Guide (2026–2027)'}
                </h3>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full glossy-pill text-be-teal text-xs font-bold hover:brightness-105 transition"
                >
                  <Printer className="w-3.5 h-3.5" />
                  Print / Save PDF
                </button>
                <button
                  type="button"
                  onClick={() => setActiveDocModal(null)}
                  className="p-2 rounded-full glossy-pill text-be-oceanDark hover:brightness-105 transition"
                  aria-label="Close document"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="p-6 sm:p-8 overflow-y-auto space-y-6">
              {activeDocModal === 'calendar' ? (
                <>
                  <p className="text-sm text-be-ink/85">
                    All times listed in Central Time. Regular on-campus hours are Monday–Thursday, 8:30 AM – 3:20 PM.
                  </p>
                  {CALENDAR_2026_2027.map((group) => (
                    <div
                      key={group.month}
                      className="glossy-panel rounded-2xl overflow-hidden"
                    >
                      <div className="px-5 py-3 bg-gradient-to-r from-be-ocean to-be-oceanDark text-be-cream font-editorial font-bold text-lg">
                        {group.month}
                      </div>
                      <div className="divide-y divide-white/60">
                        {group.events.map((ev, i) => (
                          <div
                            key={i}
                            className="px-5 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-sm"
                          >
                            <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4">
                              <span className="font-bold text-be-oceanDark min-w-[165px]">
                                {ev.date}
                              </span>
                              <span className="text-be-ink font-medium">{ev.event}</span>
                            </div>
                            <div className="flex items-center gap-3 shrink-0">
                              <span className="text-xs text-be-muted">{ev.time}</span>
                              <span
                                className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                                  ev.category === 'No School'
                                    ? 'bg-be-goldLight/60 text-be-oceanDark'
                                    : ev.category === 'Family Event'
                                    ? 'bg-be-sage/80 text-be-teal'
                                    : 'bg-be-mist/80 text-be-ocean'
                                }`}
                              >
                                {ev.category}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </>
              ) : (
                <>
                  {HANDBOOK_SECTIONS.map((sec, idx) => (
                    <div
                      key={idx}
                      className="glossy-panel rounded-2xl p-6 space-y-2.5"
                    >
                      <h4 className="font-editorial text-xl font-bold text-be-oceanDark">
                        {sec.title}
                      </h4>
                      {sec.body.map((para, pIdx) => (
                        <p key={pIdx} className="text-sm text-be-ink/85 leading-relaxed">
                          {para}
                        </p>
                      ))}
                    </div>
                  ))}
                </>
              )}
            </div>
          </div>
        </div>
      )}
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
    <div className="relative min-h-screen flex flex-col text-be-ink font-sans selection:bg-be-gold/30">
      <div
        className="fixed inset-0 -z-10 pointer-events-none overflow-hidden"
        style={{
          background:
            'linear-gradient(135deg, #eae5d9 0%, #f5f2eb 45%, #e3eceb 100%)'
        }}
        aria-hidden="true"
      >
        <div
          className="absolute -top-24 -left-24 w-[34rem] h-[34rem] rounded-full opacity-45 blur-[95px]"
          style={{ background: 'radial-gradient(circle, #187795, transparent 70%)' }}
        />
        <div
          className="absolute top-1/4 -right-28 w-[36rem] h-[36rem] rounded-full opacity-40 blur-[100px]"
          style={{ background: 'radial-gradient(circle, #2E7D6B, transparent 70%)' }}
        />
        <div
          className="absolute bottom-[-8rem] left-1/4 w-[32rem] h-[32rem] rounded-full opacity-35 blur-[95px]"
          style={{ background: 'radial-gradient(circle, #D99B26, transparent 72%)' }}
        />
        <div
          className="absolute top-2/3 right-1/4 w-[28rem] h-[28rem] rounded-full opacity-35 blur-[90px]"
          style={{ background: 'radial-gradient(circle, #0F5C99, transparent 72%)' }}
        />
      </div>

      <Navbar activeSection={activeSection} onSelectSection={handleSelectSection} />

      {activeSection !== 'home' && (
        <div className="bg-white/55 backdrop-blur-md border-b border-white/70 py-3 px-4 sm:px-6 lg:px-8">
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
        {activeSection === 'home' && (
          <>
            <section className="relative overflow-hidden py-5 lg:py-7">
              <MosaicCornerCluster
                position="top-left"
                className="absolute top-0 left-0 w-40 sm:w-56 opacity-75"
              />
              <MosaicCornerCluster
                position="top-right"
                className="absolute top-0 right-0 w-40 sm:w-56 opacity-75"
              />

              <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
                  <div className="lg:col-span-4 space-y-5">
                    <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glossy-pill text-be-teal text-xs font-bold uppercase tracking-widest">
                      <Sparkles className="w-3.5 h-3.5 text-be-gold" />
                      Connect · Trust · Evolve
                    </div>

                    <h1 className="font-editorial text-2xl sm:text-3xl xl:text-[2.1rem] font-bold text-be-oceanDark leading-[1.26] tracking-tight space-y-1">
                      <span className="block">An educational experience</span>
                      <span className="block">
                        driven to{' '}
                        <span className="relative inline-block italic text-be-teal pb-2 pr-0.5 leading-[1.12]">
                          BE BETTER
                          <svg
                            viewBox="0 0 260 14"
                            fill="none"
                            preserveAspectRatio="none"
                            className="absolute left-0 -bottom-0.5 w-full h-2.5 sm:h-3 pointer-events-none"
                            aria-hidden="true"
                          >
                            <path
                              d="M3 10.5C68 3.5 182 3.5 257 9.5"
                              stroke="#D99B26"
                              strokeWidth="4.5"
                              strokeLinecap="round"
                            />
                          </svg>
                        </span>
                        —
                      </span>
                      <span className="block text-xl sm:text-2xl xl:text-[1.65rem] font-semibold text-be-oceanDark/95 leading-[1.3] pt-1">
                        empowering every learner to grow with purpose, curiosity, and character.
                      </span>
                    </h1>

                    <p className="text-sm sm:text-base text-be-ink/85 leading-relaxed">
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
                        className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-gradient-to-b from-be-ocean to-be-oceanDark text-be-cream font-bold text-sm shadow-md hover:brightness-110 transition border border-white/25"
                      >
                        Begin Your Journey
                      </button>
                      <button
                        type="button"
                        onClick={() => handleSelectSection('learning-maps')}
                        className="inline-flex items-center gap-2 px-5 py-3 rounded-full glossy-pill text-be-oceanDark font-bold text-sm hover:brightness-105 transition"
                      >
                        Explore Learning Maps
                      </button>
                    </div>

                    <div className="pt-3 border-t border-white/70 grid grid-cols-3 gap-3 text-left">
                      <div>
                        <p className="font-editorial font-bold text-base sm:text-lg text-be-oceanDark">
                          PK1–12
                        </p>
                        <p className="text-xs text-be-muted">Ages 2½ to 18</p>
                      </div>
                      <div>
                        <p className="font-editorial font-bold text-base sm:text-lg text-be-teal">
                          Mastery
                        </p>
                        <p className="text-xs text-be-muted">Play to Purpose</p>
                      </div>
                      <div>
                        <p className="font-editorial font-bold text-base sm:text-lg text-be-gold">
                          Wentzville
                        </p>
                        <p className="text-xs text-be-muted">725 Wall Street</p>
                      </div>
                    </div>
                  </div>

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
                <div className="glossy-panel rounded-3xl p-7 relative overflow-hidden group min-h-[260px] flex flex-col justify-start">
                  <img
                    src="/images/connect-frisbees.jpg"
                    alt="Two students holding hands in the gym while balancing frisbees on their heads"
                    className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    className="absolute inset-0 bg-white/55 transition-colors duration-300 group-hover:bg-white/40"
                    aria-hidden="true"
                  />
                  <div className="relative z-10">
                    <div className="w-12 h-12 rounded-2xl bg-white/90 shadow-sm text-be-ocean flex items-center justify-center mb-4">
                      <HeartHandshake className="w-6 h-6" />
                    </div>
                    <h2 className="font-editorial text-2xl font-bold text-be-oceanDark">
                      Connect
                    </h2>
                    <p className="mt-2 text-sm text-be-ink font-medium leading-relaxed">
                      Every learner is known deeply as a whole person—a builder, athlete, musician, writer, scientist, peacemaker, humanist, and environmentalist.
                    </p>
                  </div>
                </div>

                <div className="glossy-panel rounded-3xl p-7 relative overflow-hidden group min-h-[260px] flex flex-col justify-start">
                  <img
                    src="/images/trust-coloring.jpg"
                    alt="Adult and student smiling together next to a large coloring banner"
                    className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    className="absolute inset-0 bg-white/55 transition-colors duration-300 group-hover:bg-white/40"
                    aria-hidden="true"
                  />
                  <div className="relative z-10">
                    <div className="w-12 h-12 rounded-2xl bg-white/90 shadow-sm text-be-teal flex items-center justify-center mb-4">
                      <ShieldCheck className="w-6 h-6" />
                    </div>
                    <h2 className="font-editorial text-2xl font-bold text-be-oceanDark">
                      Trust
                    </h2>
                    <p className="mt-2 text-sm text-be-ink font-medium leading-relaxed">
                      Learners co-create their goals, manage real learning responsibilities, and grow through meaningful freedom paired with supportive accountability.
                    </p>
                  </div>
                </div>

                <div className="glossy-panel rounded-3xl p-7 relative overflow-hidden group min-h-[260px] flex flex-col justify-start">
                  <img
                    src="/images/evolve-binoculars.jpg"
                    alt="Young student smiling and looking through wooden binoculars outdoors"
                    className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    className="absolute inset-0 bg-white/55 transition-colors duration-300 group-hover:bg-white/40"
                    aria-hidden="true"
                  />
                  <div className="relative z-10">
                    <div className="w-12 h-12 rounded-2xl bg-white/90 shadow-sm text-be-oceanDark flex items-center justify-center mb-4">
                      <Compass className="w-6 h-6 text-be-gold" />
                    </div>
                    <h2 className="font-editorial text-2xl font-bold text-be-oceanDark">
                      Evolve
                    </h2>
                    <p className="mt-2 text-sm text-be-ink font-medium leading-relaxed">
                      Through individualized learning plans, mastery-based milestones, and real-world community engagement, learners continuously adapt and thrive.
                    </p>
                  </div>
                </div>
              </div>

              <div className="glossy-panel-dark text-be-cream rounded-3xl p-8 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6">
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
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-gradient-to-b from-be-goldLight to-be-gold text-be-ink font-bold text-sm shrink-0 hover:brightness-105 transition border border-white/40"
                >
                  Explore Programs
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </section>
        )}

        {activeSection === 'programs' && (
          <ProgramsGrid onSelectSection={handleSelectSection} />
        )}

        {activeSection === 'learning-maps' && (
          <BuiltInLearningMapsView onSelectSection={handleSelectSection} />
        )}

        {activeSection === 'admissions' && <BuiltInAdmissionsView />}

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
                <div className="glossy-panel rounded-3xl p-7">
                  <Trees className="w-8 h-8 text-be-teal mb-3" />
                  <h3 className="font-editorial text-xl font-bold text-be-oceanDark">
                    Environmental Learning
                  </h3>
                  <p className="mt-2 text-sm text-be-ink/80 leading-relaxed">
                    Hands-on ecological stewardship, seasonal outdoor inquiry, and living-systems exploration rooted in care for our local environment.
                  </p>
                </div>

                <div className="glossy-panel rounded-3xl p-7">
                  <Palette className="w-8 h-8 text-be-ocean mb-3" />
                  <h3 className="font-editorial text-xl font-bold text-be-oceanDark">
                    STL Public Art & Geometry City
                  </h3>
                  <p className="mt-2 text-sm text-be-ink/80 leading-relaxed">
                    Field explorations across St. Louis cultural spaces paired with collaborative architectural design and mathematical modeling.
                  </p>
                </div>

                <div className="glossy-panel rounded-3xl p-7">
                  <Activity className="w-8 h-8 text-be-gold mb-3" />
                  <h3 className="font-editorial text-xl font-bold text-be-oceanDark">
                    Running Club & Movement
                  </h3>
                  <p className="mt-2 text-sm text-be-ink/80 leading-relaxed">
                    Goal-setting, endurance, physical wellness, and joyful outdoor play built into the rhythm of our four-day school week.
                  </p>
                </div>

                <div className="glossy-panel rounded-3xl p-7">
                  <BookOpen className="w-8 h-8 text-be-teal mb-3" />
                  <h3 className="font-editorial text-xl font-bold text-be-oceanDark">
                    American Sign Language (ASL)
                  </h3>
                  <p className="mt-2 text-sm text-be-ink/80 leading-relaxed">
                    Expressive communication, visual language fluency, and inclusive community connection across age levels.
                  </p>
                </div>

                <div className="glossy-panel rounded-3xl p-7">
                  <HandHeart className="w-8 h-8 text-be-ocean mb-3" />
                  <h3 className="font-editorial text-xl font-bold text-be-oceanDark">
                    Service & Community Stewardship
                  </h3>
                  <p className="mt-2 text-sm text-be-ink/80 leading-relaxed">
                    Learner-led service projects, peer mentorship, and meaningful partnerships throughout Wentzville and St. Charles County.
                  </p>
                </div>

                <div className="glossy-panel rounded-3xl p-7">
                  <Users className="w-8 h-8 text-be-gold mb-3" />
                  <h3 className="font-editorial text-xl font-bold text-be-oceanDark">
                    Student Leadership & Governance
                  </h3>
                  <p className="mt-2 text-sm text-be-ink/80 leading-relaxed">
                    Daily community circles, conflict resolution, and authentic voice in shaping learning agreements and school-wide traditions.
                  </p>
                </div>
              </div>
            </div>
          </section>
        )}

        {activeSection === 'resources' && (
          <BuiltInResourcesView onSelectSection={handleSelectSection} />
        )}
      </main>

      <Footer onSelectSection={handleSelectSection} />
    </div>
  );
}
