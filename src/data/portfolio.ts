/**
 * Central portfolio data — Kunal Sengar's personal portfolio.
 * Every fact on the site comes from this file. Update it here and the whole site follows.
 * Nothing here should be added unless it is verified factual information.
 */

export type Palette = { from: string; via: string; to: string; accent: string };

export const profile = {
  fullName: 'Kunal Sengar',
  displayName: 'Kunal Sengar',
  firstName: 'KUNAL',
  seriesTag: 'THE SERIES',
  /** Fictional studio card shown at the very start of the opening sequence. */
  originalLabel: 'A KUNAL ORIGINAL',
  role: 'Creative Developer & AI Engineer',
  tagline: ['Creative Developer', 'AI Engineer', 'Full Stack'],
  intro:
    'A B.Tech Computer Science & Engineering student and full-stack developer building real client websites, AI-powered tools, and cross-platform applications with React.js, Node.js, and modern web technologies.',
  location: 'Kashipur, Uttarakhand, India',
  email: 'kunaalsengar27@gmail.com',
  links: {
    linkedin: 'https://linkedin.com/in/kunal-sengar',
    github: 'https://github.com/kunaalsengar',
  },
  resumePdf: '/assets/Kunal_Sengar_Resume.pdf',
  portrait: {
    src: '/assets/portrait-720.webp',
    srcSet: '/assets/portrait-420.webp 420w, /assets/portrait-720.webp 720w, /assets/portrait-1100.webp 1100w',
    alt: 'Portrait of Kunal Sengar',
  },
  interests: [
    'Full Stack Web Development',
    'Modern Frontend Development',
    'Interactive Web Experiences',
    'AI & Automation',
    '3D Web Experiences',
    'Creative Technology',
  ],
};

export const education = [
  {
    school: 'Teerthanker Mahaveer University',
    place: 'Moradabad, Uttar Pradesh',
    degree: 'Bachelor of Technology — Computer Science & Engineering',
    period: 'October 2023 – Present',
    score: 'B.Tech CSE',
  },
];

export const experience = [
  {
    company: 'VibeSoft',
    role: 'Full Stack Developer',
    place: 'Kashipur, Uttarakhand, India',
    period: '7 June 2026 – Present',
    points: [
      'Building and maintaining client websites, full-stack web applications, and CMS solutions.',
      'Developing cross-platform mobile applications and custom e-commerce stores.',
      'Working across the full stack with React.js, Node.js, Express.js, MongoDB, and MySQL.',
    ],
  },
];

export type Metric = { value: string; label: string };

export type Project = {
  id: string;
  title: string;
  year: string;
  genre: string;
  logline: string;
  stack: string[];
  build: string[];
  features: string[];
  metrics: Metric[];
  /** Omit when the repository isn't public — the GitHub button is hidden instead of linking to a 404. */
  github?: string;
  /** Live site URL — shown as a visit button in the project modal. */
  live?: string;
  palette: Palette;
  motif: 'shield' | 'flow' | 'tenants';
};

export const projects: Project[] = [
  {
    id: 'gamingpcworld',
    title: 'GamingPCWorld',
    year: '2026',
    genre: 'E-Commerce • WordPress • WooCommerce',
    logline: 'A live e-commerce destination for gaming PC hardware, peripherals and accessories.',
    stack: ['WordPress', 'WooCommerce', 'Elementor', 'PHP', 'MySQL'],
    build: [
      'Designed and built a full-featured e-commerce store for gaming hardware, with custom theme implementation, product catalogues, and WooCommerce checkout flows.',
      'Optimised site performance, implemented responsive layouts, and configured SEO-ready page structures for maximum visibility.',
    ],
    features: [
      'Full WooCommerce e-commerce store',
      'Custom WordPress theme & Elementor layouts',
      'Product catalogue with categories & filters',
      'Responsive mobile-first design',
      'SEO-optimised page structure',
    ],
    metrics: [],
    live: 'https://www.gamingpcworld.com/',
    palette: { from: '#1a0a02', via: '#7a3b06', to: '#0a0806', accent: '#ffb547' },
    motif: 'flow',
  },
  {
    id: 'trupahadi',
    title: 'TruPahadi',
    year: '2026',
    genre: 'Brand Website • React • Node.js',
    logline: 'A live client website celebrating authentic Pahadi culture and artisanal products.',
    stack: ['React.js', 'Node.js', 'CSS3', 'Responsive Design'],
    build: [
      'Developed a visually rich brand website for TruPahadi, showcasing authentic hill-region products with an immersive, story-first layout.',
      'Implemented smooth animations, a custom product showcase, and mobile-first responsive design to deliver a premium brand experience.',
    ],
    features: [
      'Brand storytelling & immersive layout',
      'Custom product showcase section',
      'Smooth scroll animations',
      'Mobile-first responsive design',
    ],
    metrics: [],
    live: 'https://trupahadi.com/',
    palette: { from: '#03150f', via: '#0d5a40', to: '#050a08', accent: '#46e3a8' },
    motif: 'shield',
  },
  {
    id: 'sahota-hospital',
    title: 'Sahota Hospital',
    year: '2026',
    genre: 'Healthcare Website • WordPress',
    logline: 'A live professional website for Sahota Hospital, Kashipur — a trusted local healthcare institution.',
    stack: ['WordPress', 'Elementor', 'PHP', 'MySQL'],
    build: [
      'Built a clean, trust-focused hospital website with department listings, doctor profiles, and clear contact and appointment information.',
      'Implemented an accessible, mobile-friendly layout with fast-loading pages designed for patients and families.',
    ],
    features: [
      'Department & services listing',
      'Doctor profiles section',
      'Contact & appointment info',
      'Accessible, mobile-friendly design',
    ],
    metrics: [],
    live: 'https://sahotahospitalksp.com/',
    palette: { from: '#04121f', via: '#0f4c6e', to: '#05080d', accent: '#4cc9ff' },
    motif: 'tenants',
  },
  {
    id: 'jjm-hospital',
    title: 'JJM Hospital Kashipur',
    year: '2026',
    genre: 'Healthcare Website • WordPress',
    logline: 'A live digital presence for JJM Hospital Kashipur, serving the local community with clear healthcare information.',
    stack: ['WordPress', 'Elementor', 'PHP', 'MySQL'],
    build: [
      'Designed and developed a professional hospital website communicating services, timings, and contact pathways to patients and visitors.',
      'Ensured fast load times, responsive design, and clear visual hierarchy for a wide demographic of users.',
    ],
    features: [
      'Services & timings information',
      'Clear contact pathways',
      'Fast-loading pages',
      'Responsive, accessible layout',
    ],
    metrics: [],
    live: 'https://jjmhospitalkashipur.com/',
    palette: { from: '#120822', via: '#3d1a6e', to: '#07060c', accent: '#b98bff' },
    motif: 'shield',
  },
  {
    id: 'webmate',
    title: 'WebMate AI',
    year: '2026',
    genre: 'AI • Full Stack • Personal Project',
    logline: 'A personal AI-powered web assistant project — currently in active development.',
    stack: ['React.js', 'Node.js', 'Express.js', 'AI / LLM'],
    build: [
      'Building an AI-powered web assistant that helps users navigate, understand, and interact with web content through natural language.',
      'Integrating large language model APIs with a full-stack React and Node.js architecture for real-time AI interactions.',
    ],
    features: [
      'AI-powered web assistant',
      'Natural language interface',
      'Full-stack React + Node.js architecture',
      'LLM API integration',
    ],
    metrics: [],
    github: 'https://github.com/kunaalsengar/WebMate',
    palette: { from: '#2a0610', via: '#7a0f24', to: '#0b0710', accent: '#ff3d5a' },
    motif: 'flow',
  },
];

export type Achievement = {
  id: string;
  title: string;
  org: string;
  detail: string;
  date?: string;
  laurel: string;
  link?: string;
};

export const achievements: Achievement[] = [
  {
    id: 'isc2-candidate',
    title: 'ISC2 Candidate Status',
    org: 'ISC2',
    date: 'May 2026 – May 2027',
    detail: 'Recognised as an official ISC2 Candidate, demonstrating commitment to cybersecurity excellence, ethics, and professional standards.',
    laurel: 'Cybersecurity',
    link: '#',
  },
  {
    id: 'deloitte-simulation',
    title: 'Cyber Job Simulation',
    org: 'Deloitte Australia (Forage)',
    date: 'July 2026',
    detail: "Completed Deloitte Australia's virtual cyber job simulation, gaining practical hands-on experience in real-world cybersecurity advisory.",
    laurel: 'Simulation',
    link: '#',
  },
  {
    id: 'ibm-big-data',
    title: 'Big Data for Beginner',
    org: 'IBM',
    date: 'Nov 2025',
    detail: 'Earned the IBM Big Data for Beginner – 3C certification, mastering big data systems, analytics architecture, and data processing fundamentals.',
    laurel: 'Big Data',
    link: '#',
  },
  {
    id: 'python-developer',
    title: 'Python Developer',
    org: 'Technical Training Program',
    date: 'June 2025 – July 2025',
    detail: 'Completed intensive Python Developer certification covering data structures, OOP principles, REST API integration, and automation.',
    laurel: 'Programming',
    link: '#',
  },
];

export type Certification = { issuer: string; name: string; link: string; date?: string };

export const certifications: Certification[] = [
  { issuer: 'ISC2', name: 'ISC2 Candidate Status (May 2026 – May 2027)', link: '#', date: '2026–2027' },
  { issuer: 'Deloitte Australia', name: 'Cyber Job Simulation (July 2026)', link: '#', date: 'July 2026' },
  { issuer: 'IBM', name: 'Big Data for Beginner – 3C (Nov 2025)', link: '#', date: 'Nov 2025' },
  { issuer: 'Python Institute', name: 'Python Developer Certification (2025)', link: '#', date: 'Jun–Jul 2025' },
];

export type Skill = { name: string; mono: string; note?: string };
export type SkillCategory = { id: string; title: string; subtitle: string; skills: Skill[] };

export const skillCategories: SkillCategory[] = [
  {
    id: 'frontend',
    title: 'Frontend',
    subtitle: 'Interfaces & the web platform',
    skills: [
      { name: 'React.js', mono: 'Re', note: 'Primary' },
      { name: 'HTML5', mono: 'Ht' },
      { name: 'CSS3', mono: 'Cs' },
      { name: 'JavaScript (ES6+)', mono: 'Js' },
      { name: 'Tailwind CSS', mono: 'Tw' },
      { name: 'Bootstrap', mono: 'Bs' },
      { name: 'Responsive Web Design', mono: 'Rw' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    subtitle: 'Server-side logic & APIs',
    skills: [
      { name: 'Node.js', mono: 'No' },
      { name: 'Express.js', mono: 'Ex' },
      { name: 'REST API Design', mono: 'Ap' },
      { name: 'JWT Authentication', mono: 'Jw' },
    ],
  },
  {
    id: 'cms',
    title: 'CMS & E-Commerce',
    subtitle: 'WordPress, Shopify & beyond',
    skills: [
      { name: 'WordPress', mono: 'Wp' },
      { name: 'Elementor', mono: 'El' },
      { name: 'WooCommerce', mono: 'Wc' },
      { name: 'Shopify', mono: 'Sh' },
      { name: 'Theme Customization', mono: 'Th' },
    ],
  },
  {
    id: 'databases',
    title: 'Database',
    subtitle: 'Data modeling & persistence',
    skills: [
      { name: 'MongoDB', mono: 'Mg' },
      { name: 'Mongoose', mono: 'Mo' },
      { name: 'MySQL', mono: 'My' },
      { name: 'CRUD Operations', mono: 'Cr' },
      { name: 'Schema Design', mono: 'Sc' },
    ],
  },
  {
    id: 'languages',
    title: 'Languages',
    subtitle: 'Code that powers it all',
    skills: [
      { name: 'JavaScript', mono: 'Js', note: 'Primary' },
    ],
  },
  {
    id: 'interests',
    title: 'Interests',
    subtitle: 'Coming soon to the series',
    skills: [
      { name: 'AI & Automation', mono: 'Ai' },
      { name: '3D Web Experiences', mono: '3d' },
      { name: 'Creative Technology', mono: 'Ct' },
    ],
  },
];

/**
 * Factual cross-references shown when a skill card is hovered/tapped:
 * where the skill appears in the projects, certifications or achievements on the resume.
 */
export const skillEvidence: Record<string, string[]> = {
  'React.js': ['TruPahadi', 'WebMate AI', 'VibeSoft – Full Stack Developer'],
  'HTML5': ['GamingPCWorld', 'Sahota Hospital', 'JJM Hospital Kashipur'],
  'CSS3': ['TruPahadi', 'GamingPCWorld'],
  'JavaScript (ES6+)': ['TruPahadi', 'WebMate AI'],
  'Tailwind CSS': ['VibeSoft – Full Stack Developer'],
  'Bootstrap': ['VibeSoft – Full Stack Developer'],
  'Node.js': ['WebMate AI', 'TruPahadi', 'VibeSoft – Full Stack Developer'],
  'Express.js': ['WebMate AI', 'VibeSoft – Full Stack Developer'],
  'REST API Design': ['WebMate AI', 'VibeSoft – Full Stack Developer'],
  'JWT Authentication': ['VibeSoft – Full Stack Developer'],
  'WordPress': ['GamingPCWorld', 'Sahota Hospital', 'JJM Hospital Kashipur'],
  'Elementor': ['GamingPCWorld', 'Sahota Hospital', 'JJM Hospital Kashipur'],
  'WooCommerce': ['GamingPCWorld'],
  'MongoDB': ['VibeSoft – Full Stack Developer'],
  'MySQL': ['GamingPCWorld', 'Sahota Hospital', 'JJM Hospital Kashipur'],
  'JavaScript': ['TruPahadi', 'WebMate AI'],
  'AI & Automation': ['WebMate AI'],
};

export type Episode = {
  code: string;
  title: string;
  description: string;
  tags: string[];
  runtime: string;
  palette: Palette;
};

export type Season = {
  number: number;
  title: string;
  period: string;
  synopsis: string;
  episodes: Episode[];
};

const crimson: Palette = { from: '#24060b', via: '#6e0d1d', to: '#09070a', accent: '#ff3d5a' };
const amber: Palette = { from: '#1c1003', via: '#6b3c06', to: '#0a0806', accent: '#ffb547' };
const ocean: Palette = { from: '#04121f', via: '#0f4c6e', to: '#05080d', accent: '#4cc9ff' };
const violet: Palette = { from: '#120822', via: '#3d1a6e', to: '#07060c', accent: '#b98bff' };
const jade: Palette = { from: '#03150f', via: '#0d5a40', to: '#050a08', accent: '#46e3a8' };

export const seasons: Season[] = [
  {
    number: 1,
    title: 'The Foundation',
    period: '2023 – Present',
    synopsis: 'B.Tech Computer Science & Engineering at Teerthanker Mahaveer University — the beginning of the journey.',
    episodes: [
      {
        code: 'S01 E01',
        title: 'The Engineer',
        description: 'Bachelor of Technology in Computer Science & Engineering at Teerthanker Mahaveer University, Moradabad.',
        tags: ['B.Tech', 'CSE', 'TMU'],
        runtime: 'Oct 2023 – Present',
        palette: violet,
      },
      {
        code: 'S01 E02',
        title: 'The Stack',
        description: 'Learning the full web stack — React.js, Node.js, Express.js, MongoDB, MySQL and modern frontend technologies.',
        tags: ['React.js', 'Node.js', 'MongoDB', 'MySQL'],
        runtime: 'Self-directed',
        palette: ocean,
      },
    ],
  },
  {
    number: 2,
    title: 'Enter: Professional',
    period: '2026 – Present',
    synopsis: 'Full Stack Developer at VibeSoft — building real-world client websites, apps and e-commerce platforms.',
    episodes: [
      {
        code: 'S02 E01',
        title: 'The Developer',
        description: 'Full Stack Developer at VibeSoft, Kashipur — building client websites and full-stack web applications from day one.',
        tags: ['VibeSoft', 'Full Stack', 'React.js'],
        runtime: '7 Jun 2026 – Present',
        palette: crimson,
      },
      {
        code: 'S02 E02',
        title: 'The Builder',
        description: 'Developing cross-platform mobile applications, CMS solutions, and custom e-commerce stores for real clients.',
        tags: ['WordPress', 'WooCommerce', 'Node.js'],
        runtime: 'VibeSoft',
        palette: amber,
      },
    ],
  },
  {
    number: 3,
    title: 'Client Originals',
    period: '2026',
    synopsis: 'Four live client websites — gaming e-commerce, brand identity, and healthcare — shipped and running in production.',
    episodes: [
      {
        code: 'S03 E01',
        title: 'The E-Commerce Launch',
        description: 'GamingPCWorld — a full WooCommerce e-commerce store for gaming hardware, live and serving customers.',
        tags: ['WooCommerce', 'WordPress', 'E-Commerce'],
        runtime: 'gamingpcworld.com',
        palette: amber,
      },
      {
        code: 'S03 E02',
        title: 'The Brand',
        description: 'TruPahadi — an immersive brand website celebrating authentic Pahadi culture and artisanal products.',
        tags: ['React.js', 'Brand Design', 'Animation'],
        runtime: 'trupahadi.com',
        palette: jade,
      },
      {
        code: 'S03 E03',
        title: 'The Healthcare Duo',
        description: 'Sahota Hospital and JJM Hospital Kashipur — two live hospital websites serving the local community.',
        tags: ['WordPress', 'Healthcare', 'Accessibility'],
        runtime: 'sahotahospitalksp.com · jjmhospitalkashipur.com',
        palette: ocean,
      },
    ],
  },
  {
    number: 4,
    title: 'Personal Originals',
    period: '2026 – Present',
    synopsis: 'WebMate AI — a personal AI-powered web assistant, currently in active development.',
    episodes: [
      {
        code: 'S04 E01',
        title: 'The AI Project',
        description: 'WebMate AI — building an AI-powered web assistant with React.js, Node.js, and large language model APIs.',
        tags: ['AI', 'LLM', 'React.js', 'Node.js'],
        runtime: 'In development',
        palette: crimson,
      },
    ],
  },
  {
    number: 5,
    title: "What's Next",
    period: 'Now streaming',
    synopsis: 'The next arc — deeper AI & automation, 3D web experiences and creative technology.',
    episodes: [
      {
        code: 'S05 E01',
        title: 'The Next Chapter',
        description: 'Exploring AI & Automation, 3D Web Experiences, and Creative Technology — engineering the future, one project at a time.',
        tags: ['AI & Automation', '3D Web', 'Creative Tech'],
        runtime: 'In production',
        palette: violet,
      },
    ],
  },
];

export type TopPick = { label: string; title: string; detail: string; palette: Palette };

export const topPicks: TopPick[] = [
  { label: 'Primary framework', title: 'React.js', detail: 'The core of every modern frontend build', palette: ocean },
  { label: 'Live client work', title: 'GamingPCWorld', detail: 'Full WooCommerce e-commerce — live at gamingpcworld.com', palette: amber },
  { label: 'AI original', title: 'WebMate AI', detail: 'Personal AI web assistant — in active development', palette: crimson },
  { label: 'Brand project', title: 'TruPahadi', detail: 'Immersive brand website — live at trupahadi.com', palette: jade },
  { label: 'Full stack role', title: 'VibeSoft', detail: 'Full Stack Developer · June 2026 – Present', palette: violet },
  { label: 'Healthcare clients', title: 'Hospital Websites', detail: 'Sahota Hospital & JJM Hospital — live and serving patients', palette: ocean },
  { label: 'CMS expertise', title: 'WordPress & WooCommerce', detail: 'Four live client deployments', palette: amber },
  { label: 'Cybersecurity', title: 'ISC2 Candidate', detail: 'Committed to cybersecurity best practices', palette: crimson },
  { label: 'Education', title: 'B.Tech CSE', detail: 'Teerthanker Mahaveer University · 2023 – Present', palette: jade },
  { label: 'Current mission', title: 'AI & Creative Tech', detail: '3D web, automation and beyond', palette: violet },
];

/** Slides for the "▶ Play Intro" cinematic sequence. */
export type IntroSlide = { kicker: string; title: string; lines: string[]; chips?: string[] };

export const introSlides: IntroSlide[] = [
  {
    kicker: 'Education',
    title: 'B.Tech · CSE',
    lines: ['Teerthanker Mahaveer University, Moradabad', 'October 2023 – Present'],
    chips: ['Computer Science'],
  },
  {
    kicker: 'Skills',
    title: 'React first.',
    lines: ['Node.js, Express.js · WordPress, WooCommerce', 'MongoDB, MySQL · REST APIs, JWT, Tailwind CSS'],
    chips: ['React.js', 'Node.js', 'WordPress', 'MongoDB', 'MySQL'],
  },
  {
    kicker: 'Professional',
    title: 'Full Stack Dev',
    lines: ['Full Stack Developer at VibeSoft, Kashipur', 'Client websites · Apps · E-Commerce · CMS solutions'],
  },
  {
    kicker: 'Projects',
    title: 'Five Originals',
    lines: ['GamingPCWorld — Live WooCommerce e-commerce store', 'TruPahadi — Live brand website', 'Sahota & JJM Hospitals — Live healthcare websites'],
  },
  {
    kicker: 'Personal Project',
    title: 'WebMate AI',
    lines: ['An AI-powered web assistant — in active development', 'React.js · Node.js · LLM APIs'],
  },
  {
    kicker: 'Certified',
    title: '4 Certifications',
    lines: ['ISC2 Candidate Status · Deloitte Australia Simulation', 'IBM Big Data for Beginner · Python Developer'],
  },
  {
    kicker: 'Current mission',
    title: 'Now exploring',
    lines: ['AI & Automation · 3D Web Experiences · Creative Technology'],
  },
];

export type ProfileId = 'kunal' | 'recruiter' | 'developer' | 'creative';
export type SectionId = 'story' | 'originals' | 'picks' | 'moments' | 'skills' | 'journey';

export const viewerProfiles: {
  id: ProfileId;
  name: string;
  blurb: string;
  color: string;
  order: SectionId[];
}[] = [
  {
    id: 'kunal',
    name: 'Kunal',
    blurb: 'The full series, in order',
    color: '#e5132b',
    order: ['story', 'originals', 'picks', 'moments', 'skills', 'journey'],
  },
  {
    id: 'recruiter',
    name: 'Recruiter',
    blurb: 'Resume, achievements & skills first',
    color: '#4cc9ff',
    order: ['story', 'moments', 'skills', 'originals', 'picks', 'journey'],
  },
  {
    id: 'developer',
    name: 'Developer',
    blurb: 'Projects, stack & GitHub first',
    color: '#46e3a8',
    order: ['originals', 'skills', 'story', 'moments', 'picks', 'journey'],
  },
  {
    id: 'creative',
    name: 'Creative',
    blurb: 'The story arc & highlights first',
    color: '#ffb547',
    order: ['story', 'journey', 'picks', 'originals', 'moments', 'skills'],
  },
];

export const sectionMeta: Record<SectionId, { nav: string; card: string; meta: string; palette: Palette }> = {
  story: { nav: 'Resume', card: 'The Full Story', meta: 'Resume • View & download', palette: violet },
  originals: { nav: 'Originals', card: 'My Projects', meta: `${projects.length} Originals • 2026`, palette: crimson },
  picks: { nav: 'Top Picks', card: 'Top Picks', meta: 'Top 10 from the archive', palette: jade },
  moments: { nav: 'Moments', card: 'My Achievements', meta: `${achievements.length} Moments • ${certifications.length} Certifications`, palette: crimson },
  skills: { nav: 'Skills', card: 'My Skills', meta: `${skillCategories.length} Categories`, palette: ocean },
  journey: { nav: 'Journey', card: 'My Journey', meta: `${seasons.length} Seasons • ${seasons.reduce((n, s) => n + s.episodes.length, 0)} Episodes`, palette: amber },
};
