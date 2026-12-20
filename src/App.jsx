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
    title: 'Primary Studio',
    summary:
      'Joyful sensory exploration, practical life independence, foundational literacy & numeracy, and outdoor discovery.',
    targetSection: 'programs',
    cta: 'Explore Primary (PK1)'
  },
  {
    id: 'elementary',
    ageLabel: 'Ages 6 – 12',
    title: 'Elementary Studio',
    summary:
      'Multi-age project inquiry, Individualized Learning Plans, Geometry City, ASL, and mastery-based growth.',
    targetSection: 'programs',
    cta: 'Explore Elementary'
  },
  {
    id: 'adolescent',
    ageLabel: 'Ages 12 – 18',
    title: 'Middle & High School',
    summary:
      'Real-world leadership, Socratic seminars, internships, personalized high school pathways, and college/career readiness.',
    targetSection: 'programs',
    cta: 'Explore Adolescent & HS'
  },
  {
    id: 'visit',
    ageLabel: 'Prospective Families',
    title: 'Schedule a Visit',
    summary:
      'Walk our Wentzville studios at 725 Wall Street, observe learners in action, and explore tuition options.',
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
      'Portfolio milestones celebrated with family and studio guides'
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
      'Deep-dive studio quests connecting math, writing, and design',
      'Field experiences throughout Wentzville and St. Louis',
      'Public exhibitions of student work each session'
    ]
  },
  {
    id: 'rings',
    title: 'Rings of Responsibility',
    tag: 'Self · Studio · World',
    summary:
      'Character and leadership grow outward in concentric rings: caring for oneself, contributing to our studio community, and stewarding the wider world.',
    highlights: [
      'Daily peer mentorship across multi-age studios',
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
      { date: 'Mar 29 – Mar 31, 2027', time: 'All day', event: 'Spring Break — No School', category:
