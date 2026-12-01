export const PROFILE = {
  name: 'Henok Sebratu',
  shortName: 'HS',
  title: 'Full stack developer',
  tagline: 'I build what people use in real life',
  location: 'Addis Ababa, Ethiopia',
  githubUsername: 'henok-seb',
  email: 'henoksebratu4@gmail.com',
  telegram: '@BabySY4',
  telegramUrl: 'https://t.me/BabySY4',
  linkedinUrl: 'https://www.linkedin.com/in/henok-sebratu-placeholder',
  githubUrl: 'https://github.com/henok-seb',
  bio: 'I build practical, fast, and dependable web applications from idea to deployment. Based in Addis Ababa, I focus on clean user interfaces with React and Tailwind CSS backed by reliable Node.js APIs, MongoDB, and SQLite.',
  availability: 'Available for full-stack work & collaborations',
};

export const STATS = [
  { id: 'projects', label: 'Projects Shipped', value: 12, suffix: '+' },
  { id: 'technologies', label: 'Core Technologies', value: 8, suffix: '+' },
  { id: 'commits', label: 'Yearly Commits', value: 450, suffix: '+' },
];

export const SKILL_GROUPS = [
  {
    id: 'frontend',
    title: 'Frontend',
    description:
      'Accessible, responsive interfaces engineered for speed on mobile and desktop viewports.',
    skills: ['HTML', 'CSS', 'JavaScript', 'Tailwind CSS', 'React.js'],
  },
  {
    id: 'backend',
    title: 'Backend',
    description:
      'Structured REST APIs, authentication, validation, rate limiting, and clean server architecture.',
    skills: ['Node.js', 'Express.js', 'REST APIs'],
  },
  {
    id: 'databases',
    title: 'Databases',
    description:
      'Pragmatic data modeling using document stores for scale and embedded SQL for lightweight tools.',
    skills: ['MongoDB', 'SQLite'],
  },
];

export const FLOATING_CODE_CARDS = [
  {
    id: 'frontend',
    title: 'Frontend',
    badge: 'React + Tailwind',
    gradient: 'from-sky-400 to-sky-200 dark:from-sky-500/80 dark:to-cyan-400/60',
    glow: 'rgba(56, 189, 248, 0.35)',
    lines: [
      'export function App() {',
      '  return <UI fast clean />;',
      '}',
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    badge: 'Node + Express',
    gradient: 'from-blue-200 to-indigo-100 dark:from-blue-600/80 dark:to-indigo-500/60',
    glow: 'rgba(59, 130, 246, 0.35)',
    lines: [
      "app.get('/api/projects',",
      '  cache(300), listHandler',
      ');',
    ],
  },
  {
    id: 'database',
    title: 'Database',
    badge: 'MongoDB & SQLite',
    gradient: 'from-emerald-400 to-emerald-200 dark:from-emerald-500/80 dark:to-teal-400/60',
    glow: 'rgba(16, 185, 129, 0.4)',
    lines: [
      'db.projects.find({',
      '  shipped: true',
      '}).sort({ order: 1 });',
    ],
  },
];

export const FALLBACK_PROJECTS = [
  {
    _id: 'fallback-1',
    slug: 'addis-transit-tracker',
    title: 'Addis Transit Tracker',
    category: 'Full Stack App',
    description:
      'Real-time local commuter route finder and fare estimator designed for everyday city navigation.',
    tech: ['React.js', 'Tailwind CSS', 'Node.js', 'MongoDB'],
    liveUrl: 'https://henok-seb.github.io/addis-transit-tracker',
    githubUrl: 'https://github.com/henok-seb/addis-transit-tracker',
    featured: true,
    order: 1,
  },
  {
    _id: 'fallback-2',
    slug: 'gebeya-ledger',
    title: 'Gebeya Ledger',
    category: 'Business Tool',
    description:
      'Lightweight inventory and daily sales ledger built for neighborhood shops with instant receipt summaries.',
    tech: ['React.js', 'Node.js', 'SQLite', 'Tailwind CSS'],
    liveUrl: 'https://henok-seb.github.io/gebeya-ledger',
    githubUrl: 'https://github.com/henok-seb/gebeya-ledger',
    featured: true,
    order: 2,
  },
  {
    _id: 'fallback-3',
    slug: 'bunapay-split',
    title: 'BunaPay Split',
    category: 'Utility Web App',
    description:
      'Clean group expense splitter and shared bill calculator with zero-friction settlement links.',
    tech: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'SQLite'],
    liveUrl: 'https://henok-seb.github.io/bunapay-split',
    githubUrl: 'https://github.com/henok-seb/bunapay-split',
    featured: true,
    order: 3,
  },
  {
    _id: 'fallback-4',
    slug: 'quickform-inbox',
    title: 'QuickForm Inbox',
    category: 'Backend & API',
    description:
      'Self-hosted contact endpoint service featuring honeypot spam protection, rate limiting, and MongoDB persistence.',
    tech: ['Node.js', 'MongoDB', 'JavaScript', 'Tailwind CSS'],
    liveUrl: 'https://henok-seb.github.io/quickform-inbox',
    githubUrl: 'https://github.com/henok-seb/quickform-inbox',
    featured: true,
    order: 4,
  },
  {
    _id: 'fallback-5',
    slug: 'devpulse-board',
    title: 'DevPulse Board',
    category: 'Productivity',
    description:
      'Keyboard-first task and sprint board with fast filtering, command shortcuts, and REST persistence.',
    tech: ['React.js', 'Tailwind CSS', 'Node.js', 'MongoDB'],
    liveUrl: 'https://henok-seb.github.io/devpulse-board',
    githubUrl: 'https://github.com/henok-seb/devpulse-board',
    featured: false,
    order: 5,
  },
];
