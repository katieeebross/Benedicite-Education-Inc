export const SCHOOL_INFO = {
  name: 'Benedicite Education',
  shortName: 'BE',
  tagline: 'BE Better. Every Day.',
  motto: 'One learner. One journey. One beautiful mosaic.',
  philosophyPillars: ['Connect', 'Trust', 'Evolve'],
  missionTitle: 'Provide a Meaningful Education for All',
  missionStatement:
    "Through the student's interests, strengths and passions, we engage the student in learning. Through relevant, purposeful and meaningful work, we connect students to their roles in the world.",
  address: '725 Wall Street, Wentzville, MO 63385',
  email: 'admin@benedicite.net',
  website: 'benedicite.net',
  // Optional: Paste your free Web3Forms or Formspree endpoint/key below to send directly without opening email client
  formEndpoint: '',
  tourSchedule: {
    personalTours: 'Mondays by appointment & Tue / Wed / Thu after school',
    observationDays: 'Student Visit or Parent Observation Day: Tue / Wed / Thu during school hours'
  },
  tuitionOptions: [
    'Pay in full',
    'Pay per semester',
    '9-month payment plan',
    '12-month payment plan'
  ],
  multiChildDiscounts: [
    { child: '2nd Child', discount: '5% tuition discount' },
    { child: '3rd Child', discount: '10% tuition discount' },
    { child: '4th+ Child', discount: '15% tuition discount' }
  ]
};

export const CAMPUS_GALLERY = [
  {
    src: '/images/hero-be-sign-students.jpg',
    alt: 'Benedicite Education learners gathered around the mosaic campus sign',
    caption: 'Our community at 725 Wall Street',
    tag: 'Campus Community'
  },
  {
    src: '/images/pk1-wooden-binoculars.jpg',
    alt: 'Young BE learner exploring the outdoors with wooden binoculars',
    caption: 'Wonder-driven outdoor exploration',
    tag: 'Foundations'
  },
  {
    src: '/images/elementary-tree-wonder.jpg',
    alt: 'Elementary learner examining tree bark closely in nature',
    caption: 'Noticing patterns in the natural world',
    tag: 'Discovery'
  },
  {
    src: '/images/middle-grocery-math.jpg',
    alt: 'Middle school learners applying budgeting and math in a grocery store',
    caption: 'Real-world math & life skills in action',
    tag: 'Applied Learning'
  },
  {
    src: '/images/highschool-accordion-music.jpg',
    alt: 'High school student playing an accordion outdoors among autumn leaves',
    caption: 'Music, passions & creative expression',
    tag: 'Contribution'
  },
  {
    src: '/images/student-mirror-joy.jpg',
    alt: 'Smiling BE student working at a window desk with headphones',
    caption: 'Joyful, self-directed learning',
    tag: 'Learner Voice'
  }
];

export const VISITOR_JOURNEYS = [
  {
    id: 'exploring',
    label: "I'm exploring schools",
    badge: 'Prospective Families',
    headline: 'A place where your child is known, supported, and inspired.',
    summary:
      'There is nothing common or standard about Benedicite Education. We partner with families to provide a personalized, play-based to mastery-based journey rooted in curiosity, real-world projects, and deep belonging.',
    highlights: [
      {
        title: 'Multi-Age Learning Communities',
        detail: 'PK1 (Ages 2½–6), Elementary (Ages 6–12), and Adolescent (Ages 12–18) environments.'
      },
      {
        title: 'Flexible Payment & Family Discounts',
        detail: 'Four payment options plus 5%–15% multi-child discounts.'
      },
      {
        title: 'See BE in Action',
        detail: 'Schedule a Personal Tour (Mon or T/W/Th after school) or Student Observation Day.'
      }
    ],
    primaryCta: { text: 'Schedule a Visit', target: '#admissions' },
    secondaryCta: { text: 'Explore Programs', target: '#programs' }
  },
  {
    id: 'family',
    label: "I'm a current BE family",
    badge: 'BE Community Hub',
    headline: 'Everything BE families need, gathered in one calm space.',
    summary:
      'Partnering together across home and campus—access calendars, observation days, parent involvement opportunities, and guides for supporting your learner along the BE Continuum.',
    highlights: [
      {
        title: 'Family Resources & Handbooks',
        detail: 'Quick access to forms, annual handbooks, and weekly community updates.'
      },
      {
        title: 'Parent Partnership & Conferences',
        detail: 'Track Individualized Learning Plans (ILPs), portfolios, and upcoming Public Exhibitions.'
      },
      {
        title: 'Campus Calendar & Events',
        detail: 'Stay connected with Thanksgiving Feast, Running Club, Farm days, and community gatherings.'
      }
    ],
    primaryCta: { text: 'Jump to Family Resources', target: '#resources' },
    secondaryCta: { text: 'View Student Life', target: '#student-life' }
  },
  {
    id: 'educator',
    label: "I'm an educator",
    badge: 'Guides & Mentors',
    headline: 'Differentiation is not a recipe—it is a way of thinking.',
    summary:
      'At BE, guides and mentors partner with learners to honor voice, executive function, and mastery-based progression aligned to Missouri DESE Core Priority Competencies.',
    highlights: [
      {
        title: 'Continuous Growth Architecture',
        detail: 'Four progression bands (Foundation, Application, Analysis, Transfer) across K–12.'
      },
      {
        title: 'Human-First Supportive Tech',
        detail: 'Adaptive practice and AI tutors ask guiding questions so human mentors focus on connection.'
      },
      {
        title: 'Multi-Layer Evidence',
        detail: 'Portfolios, exit cards, reflections, public exhibitions, and capstone field research.'
      }
    ],
    primaryCta: { text: 'Explore the Mosaic Framework', target: '#learning-maps' },
    secondaryCta: { text: 'Connect With Our Team', target: '#contact' }
  },
  {
    id: 'maps',
    label: "I'm here for the Learning Maps",
    badge: 'The BE Framework',
    headline: "Learning isn't linear. It's a mosaic.",
    summary:
      'Explore how our six interconnected frameworks—Learner Continuum, Learner Profile, Individualized Learning Plan, Learning Anchors, BE Lenses, and Rings of Responsibility—work together.',
    highlights: [
      {
        title: '6 Interconnected Pieces',
        detail: 'From Who Am I Becoming? to How Do I Use My Learning? across Self, Community & World.'
      },
      {
        title: 'Play-Based to Mastery-Based',
        detail: 'Learners move through Foundations, Discovery, and Contribution at their own readiness.'
      },
      {
        title: 'Real-World Application',
        detail: 'Replacing isolated memorization with authentic local investigations and projects.'
      }
    ],
    primaryCta: { text: 'Open Interactive Learning Maps', target: '#learning-maps' },
    secondaryCta: { text: 'Read Our Philosophy', target: '#our-story' }
  }
];

export const MOSAIC_SECTIONS = [
  {
    id: 'our-story',
    title: 'Our Story',
    subtitle: 'The heart behind BE',
    color: '#145374',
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
    color: '#4FA3A5',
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
    color: '#1D6B87',
    description:
      'Farm learning, STL public art explorations, Running Club, ASL, Geometry City, service, wellness, and student leadership.'
  },
  {
    id: 'resources',
    title: 'Resources',
    subtitle: 'Everything families need, all in one place',
    color: '#3B8E7A',
    description:
      'Campus calendar, family forms, handbooks, blog stories, and professional learning guides.'
  }
];

export const PROGRAMS = [
  {
    id: 'pk1',
    ageBadge: 'Ages 2½ – 6',
    title: 'PK1 · Play-Based Foundations',
    continuumPhase: 'Foundations',
    image: '/images/pk1-archway-twins.jpg',
    imageAlt: 'Two smiling PK1 learners sitting together under the brick campus archway',
    accentBg: 'bg-be-sage',
    accentBorder: 'border-be-teal/30',
    tagColor: 'bg-be-teal text-white',
    quote: '“Putting the play in kindergarten—building the roots of becoming through wonder, movement, and connection.”',
    description:
      'Young learners explore materials, notice patterns, practice self-regulation, and build caring friendships in a warm, sensory-rich environment.',
    highlights: [
      'Hands-on Montessori & play-based discovery',
      'Co-regulation, calming routines & social-emotional care',
      'Early number sense, storytelling & outdoor nature play'
    ]
  },
  {
    id: 'elementary',
    ageBadge: 'Ages 6 – 12',
    title: 'Elementary · Guided Discovery',
    continuumPhase: 'Foundations → Discovery',
    image: '/images/elementary-tree-wonder.jpg',
    imageAlt: 'Elementary learner examining tree bark closely during outdoor science inquiry',
    accentBg: 'bg-be-mist',
    accentBorder: 'border-be-ocean/25',
    tagColor: 'bg-be-ocean text-white',
    quote: '“Guided growth, growing independence, reflection, and collaboration across real-world projects.”',
    description:
      'Learners investigate wonder questions, build Geometry Cities, practice mastery-based math & literacy, and learn how they learn.',
    highlights: [
      'Individualized Learning Plans (ILPs) & executive function coaching',
      'Multidisciplinary projects like Geometry City & STL Public Art',
      'Supportive adaptive practice paired with 1:1 mentor conferences'
    ]
  },
  {
    id: 'middle',
    ageBadge: 'Ages 12 – 14',
    title: 'Middle School · Farm & Inquiry',
    continuumPhase: 'Discovery → Contribution',
    image: '/images/middle-grocery-math.jpg',
    imageAlt: 'Middle school learners collaborating on a real-world grocery budgeting project',
    accentBg: 'bg-[#F5EBD6]',
    accentBorder: 'border-be-gold/40',
    tagColor: 'bg-be-gold text-be-ink',
    quote: '“Why the Farm? Because real-world ecosystems teach responsibility, systems thinking, and purpose.”',
    description:
      'Adolescents bridge hands-on environmental stewardship with deeper analytical lenses—examining Patterns, Cause & Effect, and Perspective.',
    highlights: [
      'Farm-based experiential learning & environmental stewardship',
      'Socratic discussions, peer collaboration & conflict repair',
      'Analysis-level mastery across sciences, humanities & math'
    ]
  },
  {
    id: 'highschool',
    ageBadge: 'Ages 14 – 18',
    title: 'High School · Independent Transfer',
    continuumPhase: 'Contribution',
    image: '/images/highschool-accordion-music.jpg',
    imageAlt: 'High school student playing an accordion outdoors surrounded by autumn leaves',
    accentBg: 'bg-be-parchment',
    accentBorder: 'border-be-ocean/30',
    tagColor: 'bg-be-oceanDark text-white',
    quote: '“Transferring learning into purpose, leadership, self-direction, and impact beyond self.”',
    description:
      'A new option for high school: learners design capstone engineering & field research, build authentic portfolios, and prepare for college and life.',
    highlights: [
      'Capstone Engineering & Field Research diagnostics',
      'Public Exhibitions of Learning & authentic graduation portfolios',
      'Flagship opportunities, internships & college/career mentorship'
    ]
  }
];

export const LEARNING_MAP_PIECES = [
  {
    id: 'continuum',
    number: '01',
    question: 'Where am I on my journey?',
    title: 'The BE Learner Continuum',
    tagline: 'A continuum is not a ladder—it is a flexible map of growth.',
    summary:
      'Not based on age, grade, or a fixed label. Learners grow over time across three interconnected phases—Foundations, Discovery, and Contribution—at their own readiness.',
    pillars: [
      {
        name: 'Foundations',
        detail: 'Building the base through play, support, movement, wonder, and early experiences.'
      },
      {
        name: 'Discovery',
        detail: 'Growing through guided exploration, practice, reflection, and increasing independence.'
      },
      {
        name: 'Contribution',
        detail: 'Using strengths, voice, and learning to make a purposeful impact beyond self.'
      }
    ]
  },
  {
    id: 'profile',
    number: '02',
    question: 'Who am I becoming?',
    title: 'The BE Learner Profile',
    tagline: 'Nurtured through the whole learner: Mind, Body, Spirit, and Connections.',
    summary:
      'Learning is not about becoming the same. It is about becoming more fully yourself while helping something beautiful take shape.',
    pillars: [
      {
        name: 'Intentional & Engaged',
        detail: 'Making thoughtful choices, setting meaningful goals, and following deep curiosity.'
      },
      {
        name: 'Resilient & Community-Based',
        detail: 'Embracing challenge, regulating emotions, repairing conflict, and serving others.'
      },
      {
        name: 'Whole-Child Dimensions',
        detail: 'Mind (inquiry), Body (movement & regulation), Spirit (identity & purpose), Connections (empathy).'
      }
    ]
  },
  {
    id: 'ilp',
    number: '03',
    question: 'What skills can I practice?',
    title: 'Individualized Learning Plan (ILP)',
    tagline: 'Skills are not a gate to hold learners back—they are stepping stones forward.',
    summary:
      'Learners practice, revise, and master core skills at their exact readiness level while participating in rich, age-appropriate projects.',
    pillars: [
      {
        name: 'Executive Function & Self-Advocacy',
        detail: 'Goal setting, planning, time management, working memory, and reflection.'
      },
      {
        name: 'Mastery Cycle: Learn → Practice → Retrieve → Apply',
        detail: 'Low-pressure retrieval practice, 1:1 mentor lessons, projects, and real-world feedback.'
      },
      {
        name: 'Tech That Supports People',
        detail: 'Adaptive tools & AI tutors ask guiding questions so human guides focus on relationships.'
      }
    ]
  },
  {
    id: 'anchors',
    number: '04',
    question: 'What do I deeply understand?',
    title: 'The BE Learning Anchors',
    tagline: 'Unified K–12 System Blueprint synced to Missouri DESE Core Priority Competencies.',
    summary:
      'Instead of isolated annual boxes that reset every year, BE maps continuous growth tracks across Foundation, Application, Analysis, and Transfer bands.',
    pillars: [
      {
        name: 'Real-World Inquiry Over Memorization',
        detail: 'Instead of memorizing a water cycle diagram, learners map how urban growth affects St. Louis groundwater.'
      },
      {
        name: 'Multi-Layer Evidence Architecture',
        detail: 'Reflections, exit cards, active portfolios, mentor conferences, and Public Exhibitions.'
      },
      {
        name: 'Capstone Validation',
        detail: 'Independent, cross-disciplinary field investigations demonstrating Transfer-level mastery.'
      }
    ]
  },
  {
    id: 'lenses',
    number: '05',
    question: 'How do I think and make connections?',
    title: 'The BE Lenses',
    tagline: 'Three ways to see. A lifetime of understanding. Notice. Explain. Understand.',
    summary:
      'Carried across every subject and experience, these three conceptual lenses train learners to look deeper and think bigger.',
    pillars: [
      {
        name: '1. Patterns (Notice)',
        detail: 'What repeats, connects, or organizes? Number systems, ecosystems, habits, and story structures.'
      },
      {
        name: '2. Cause & Effect (Explain)',
        detail: 'Why did this happen and what changed? Feedback loops, experiments, choices, and consequences.'
      },
      {
        name: '3. Perspective (Understand)',
        detail: 'How do experiences shape meaning? Empathy, evidence, missing voices, and multiple viewpoints.'
      }
    ]
  },
  {
    id: 'rings',
    number: '06',
    question: 'How do I use my learning?',
    title: 'Three Rings of Responsibility',
    tagline: 'Not just do better, score better, or finish better—BE Better.',
    summary:
      'Every choice, skill, reflection, and act of repair ripples outward from Self, to Community, to the World.',
    pillars: [
      {
        name: 'Self',
        detail: 'How does this impact my mind, body, and spirit? What skill can I practice today?'
      },
      {
        name: 'Community',
        detail: 'How does this impact my classroom and neighbors? What does this community need from me?'
      },
      {
        name: 'World',
        detail: 'How can my passions, citizenship, and learning help make the wider world better?'
      }
    ]
  }
];

export const CORE_VALUES = [
  { name: 'Curiosity', desc: "Igniting the fire for learning from each student's own questions and wonder." },
  { name: 'Environment', desc: 'A safe, welcoming space built on respect of self, others, and shared community.' },
  { name: 'Diversity', desc: 'Creating multiple avenues of learning that honor different minds and strengths.' },
  { name: 'Relevance', desc: 'Purposeful, meaningful work drawn from authentic interests and real-world needs.' },
  { name: 'Identity', desc: 'Helping each learner discover who they are within family, community, and world.' },
  { name: 'Awareness', desc: 'Cultivating self-awareness, emotional regulation, and intrinsic self-discipline.' },
  { name: 'Support', desc: 'A close partnership of students, learning guides, mentors, and parents.' },
  { name: 'Integrity', desc: 'Practicing responsibility, conflict repair, thoughtful decision-making, and accountability.' }
];

export const STUDENT_LIFE_STORIES = [
  {
    category: 'Outdoor & Ecology',
    title: 'Why the Farm & Nature Play',
    image: '/images/elementary-autumn-leaves.jpg',
    excerpt: 'Hands-on stewardship, seasonal cycles, and joyful outdoor discovery beyond four classroom walls.'
  },
  {
    category: 'Arts & Expression',
    title: 'Music, Public Art & Creative Voice',
    image: '/images/highschool-accordion-music.jpg',
    excerpt: 'From outdoor acoustic sessions to exploring STL public art, learners share their passions.'
  },
  {
    category: 'Applied Math',
    title: 'Real-World Budgeting & Geometry City',
    image: '/images/middle-grocery-math.jpg',
    excerpt: 'Planning meals, comparing unit prices, and building cities with hands-on mathematical reasoning.'
  },
  {
    category: 'Community & Mentorship',
    title: 'Whole-Child Joy & Learner Agency',
    image: '/images/student-whiteboard-portrait.jpg',
    excerpt: 'Small-group conferences, student-led lessons, and a close-knit community where every learner belongs.'
  }
];

export const ADMISSIONS_FAQS = [
  {
    q: 'How is Benedicite Education different from traditional school or homeschooling?',
    a: 'BE is a support team, partner, and learning community for families who want a deeply personalized, mastery-based education without carrying the full weight of homeschooling alone. There are no rigid one-size-fits-all grade boxes.'
  },
  {
    q: 'How can our family visit the Wentzville campus?',
    a: 'We offer Personal Tours to meet the team and tour 725 Wall Street on Mondays by appointment and Tuesdays, Wednesdays, and Thursdays after school. We also host Student Visits and Parent Observation Days on T/W/Th during school hours.'
  },
  {
    q: 'What tuition payment options and family discounts are available?',
    a: 'Families can choose from 4 flexible payment schedules: Pay in Full, Pay per Semester, 9-Month Plan, or 12-Month Plan. We also offer multi-child discounts: 5% off for your 2nd child, 10% off for your 3rd child, and 15% off for your 4th+ child.'
  },
  {
    q: 'How do you track academic progress without traditional letter-grade pressure?',
    a: 'Every learner has an Individualized Learning Plan (ILP) synced to Missouri DESE Core Priority Competencies. Growth is documented through active portfolios, mentor conferences, reflection protocols, and Public Exhibitions of Learning.'
  }
];
