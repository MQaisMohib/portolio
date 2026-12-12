/**
 * Central portfolio content grounded in Muhammad Qais's GitHub profile (MQaisMohib).
 * Edit this file to update bio, milestones, skills, projects, or contact links.
 */

export type SkillCategory = 'Frontend' | 'Backend & DB' | 'Tools & APIs';

export interface SkillItem {
  id: string;
  name: string;
  category: SkillCategory;
  summary: string;
  orbitRadius: number;
  orbitSpeed: number;
  initialAngle: number;
  yOffset: number;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  stack: string[];
  repoUrl: string;
  liveUrl?: string;
  featured?: boolean;
  previewTheme: {
    from: string;
    via: string;
    to: string;
    pattern: 'grid' | 'routes' | 'qr' | 'pulse' | 'film' | 'waves';
    badge: string;
  };
}

export interface MilestoneItem {
  id: string;
  label: string;
  title: string;
  organization: string;
  detail: string;
}

export const PROFILE = {
  name: 'Muhammad Qais',
  role: 'Software Engineer',
  location: 'Lahore, Pakistan',
  availability: 'Open to Software Engineering Roles',
  bio: 'BS Computer Science student at Lahore Garrison University focused on building full-stack web applications, interactive interfaces, and real-world software systems.',
  extendedBio:
    'I enjoy turning complex workflows—from RTL Urdu publishing and motorway route convergence to QR-governed university circulation—into fast, accessible products shipped on modern web stacks.',
  email: 'qaismohib340@gmail.com',
  githubUrl: 'https://github.com/MQaisMohib',
  githubHandle: 'MQaisMohib',
  linkedinUrl: 'https://www.linkedin.com/in/qaismohib/',
  linkedinHandle: 'qaismohib',
} as const;

export const ABOUT_MILESTONES: MilestoneItem[] = [
  {
    id: 'education',
    label: 'Education',
    title: 'BS Computer Science',
    organization: 'Lahore Garrison University',
    detail:
      'Undergraduate computer science coursework covering data structures, algorithms, databases, and software engineering.',
  },
  {
    id: 'intratech',
    label: 'Competition',
    title: 'IntraTech 3.0 — Sector 3',
    organization: 'Team Duo (Qais & Dua)',
    detail:
      'Built a role-governed, QR-authenticated university library circulation platform for Selected Problem #4.',
  },
  {
    id: 'fellowship',
    label: 'Programs',
    title: 'TYM Fellowship & NAVTTC',
    organization: 'Applied Web Engineering',
    detail:
      'Delivered practical web engineering tasks and full-stack project work including AromaHub under NAVTTC.',
  },
  {
    id: 'hacktoberfest',
    label: 'Open Source',
    title: 'Hacktoberfest Contributor',
    organization: '2023 · 2024 · 2025',
    detail:
      'Three consecutive years contributing pull requests and collaborating across open-source web and Python repositories.',
  },
];

export const SKILLS: SkillItem[] = [
  {
    id: 'react',
    name: 'React',
    category: 'Frontend',
    summary: 'Component architecture, hooks, and interactive 3D/DOM interfaces.',
    orbitRadius: 2.3,
    orbitSpeed: 0.42,
    initialAngle: 0.2,
    yOffset: 0.35,
  },
  {
    id: 'nextjs',
    name: 'Next.js',
    category: 'Frontend',
    summary: 'App Router full-stack apps with SSR, routing, and Vercel deployment.',
    orbitRadius: 2.5,
    orbitSpeed: 0.36,
    initialAngle: 1.5,
    yOffset: -0.25,
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    category: 'Frontend',
    summary: 'Strict static typing across UI components, state stores, and schemas.',
    orbitRadius: 2.8,
    orbitSpeed: 0.31,
    initialAngle: 2.8,
    yOffset: 0.45,
  },
  {
    id: 'tailwind',
    name: 'Tailwind CSS',
    category: 'Frontend',
    summary: 'Responsive design systems, RTL layouts, and utility-first styling.',
    orbitRadius: 3.1,
    orbitSpeed: 0.28,
    initialAngle: 4.1,
    yOffset: -0.35,
  },
  {
    id: 'shadcn',
    name: 'shadcn/ui',
    category: 'Frontend',
    summary: 'Accessible, composable UI primitives customized for product flows.',
    orbitRadius: 3.3,
    orbitSpeed: 0.25,
    initialAngle: 5.2,
    yOffset: 0.15,
  },
  {
    id: 'supabase',
    name: 'Supabase',
    category: 'Backend & DB',
    summary: 'Auth, Postgres persistence, and SSR session management.',
    orbitRadius: 2.4,
    orbitSpeed: -0.35,
    initialAngle: 0.9,
    yOffset: -0.45,
  },
  {
    id: 'postgresql',
    name: 'PostgreSQL',
    category: 'Backend & DB',
    summary: 'Relational schemas, role-governed data integrity, and queries.',
    orbitRadius: 2.9,
    orbitSpeed: -0.29,
    initialAngle: 2.3,
    yOffset: 0.5,
  },
  {
    id: 'zod',
    name: 'Zod',
    category: 'Backend & DB',
    summary: 'Runtime schema validation for forms, payloads, and API boundaries.',
    orbitRadius: 3.4,
    orbitSpeed: -0.24,
    initialAngle: 3.7,
    yOffset: -0.15,
  },
  {
    id: 'python-cpp',
    name: 'Python / C++',
    category: 'Backend & DB',
    summary: 'Core programming, algorithmic problem solving, and PHP/CLI foundations.',
    orbitRadius: 3.7,
    orbitSpeed: -0.21,
    initialAngle: 5.0,
    yOffset: 0.3,
  },
  {
    id: 'maplibre',
    name: 'MapLibre GL',
    category: 'Tools & APIs',
    summary: 'Interactive vector maps, route convergence, and live ETA layers.',
    orbitRadius: 2.6,
    orbitSpeed: 0.33,
    initialAngle: 0.6,
    yOffset: -0.5,
  },
  {
    id: 'zustand',
    name: 'Zustand',
    category: 'Tools & APIs',
    summary: 'Lightweight client state synchronization for real-time views.',
    orbitRadius: 3.2,
    orbitSpeed: 0.27,
    initialAngle: 2.1,
    yOffset: 0.25,
  },
  {
    id: 'canvas-audio',
    name: 'Canvas & Web Audio',
    category: 'Tools & APIs',
    summary: 'Zero-dependency 2D graphing and synthesized browser sound effects.',
    orbitRadius: 3.6,
    orbitSpeed: 0.22,
    initialAngle: 3.6,
    yOffset: -0.4,
  },
  {
    id: 'git-vercel',
    name: 'Git & Vercel',
    category: 'Tools & APIs',
    summary: 'Version control workflows, open-source PRs, and continuous deployment.',
    orbitRadius: 3.9,
    orbitSpeed: -0.19,
    initialAngle: 4.9,
    yOffset: 0.4,
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'qais',
    title: 'Qais (قیس)',
    subtitle: 'Urdu Poetry Platform & Book Marketplace',
    description:
      'An Urdu-first (RTL) poetry platform and independent book marketplace with optional English toggle, Light/Night reading modes, three user roles (Reader, Poet, Admin), and local Pakistani payment support.',
    highlights: [
      'Full RTL (dir="rtl", lang="ur") typography with Noto Nastaliq support and English toggle',
      'Role-based dashboards for Readers, Poets, and Admins backed by Supabase SSR',
      'Supports Cash on Delivery, JazzCash, Easypaisa, and Bank Transfer flows',
    ],
    stack: ['Next.js 16', 'TypeScript', 'Tailwind v4', 'shadcn/ui', 'Supabase', 'Zod'],
    repoUrl: 'https://github.com/MQaisMohib/Qais',
    liveUrl: 'https://qais-two.vercel.app/',
    featured: true,
    previewTheme: {
      from: '#0B1628',
      via: '#12263F',
      to: '#08101C',
      pattern: 'grid',
      badge: 'RTL · Marketplace',
    },
  },
  {
    id: 'meetx',
    title: 'MeetX (MeetOnWay)',
    subtitle: 'Motorway Convergence & Shared Route Planner',
    description:
      'Built for Pakistan’s motorway network (M-1 to M-5 & GT Road) so travelers starting from different cities toward the same destination can compute their optimal Meet Point and merge into one shared route.',
    highlights: [
      'Computes natural motorway convergence interchanges (e.g. Abdul Hakeem, Pindi Bhattian)',
      'Tracks live ETAs on an interactive MapLibre GL map with Zustand state sync',
      'QR code trip sharing for quick multi-traveler coordination',
    ],
    stack: ['Next.js', 'TypeScript', 'MapLibre GL', 'Supabase', 'Zustand', 'Tailwind CSS'],
    repoUrl: 'https://github.com/MQaisMohib/MeetX',
    featured: true,
    previewTheme: {
      from: '#091826',
      via: '#0E293D',
      to: '#070D17',
      pattern: 'routes',
      badge: 'Maps · Geo',
    },
  },
  {
    id: 'vibecoders',
    title: 'Smart University Library',
    subtitle: 'QR-Authenticated Circulation Ecosystem',
    description:
      'IntraTech 3.0 (Sector 3, Problem #4) duo project: a role-governed, QR-authenticated university library circulation platform built to eliminate desk bottlenecks and guarantee zero-duplicate active loans.',
    highlights: [
      'Digital QR student card scanning via html5-qrcode and instant QR generation',
      'Deterministic borrowing policy enforcement with zero-duplicate active loan integrity',
      'Role-governed circulation workflows backed by Supabase',
    ],
    stack: ['Next.js', 'TypeScript', 'Supabase', 'html5-qrcode', 'qrcode', 'Tailwind CSS'],
    repoUrl: 'https://github.com/MQaisMohib/vibecoders',
    liveUrl: 'https://vibecoders-orcin.vercel.app',
    featured: true,
    previewTheme: {
      from: '#0A1524',
      via: '#132A3E',
      to: '#070B14',
      pattern: 'qr',
      badge: 'IntraTech 3.0',
    },
  },
  {
    id: 'typepulse',
    title: 'TypePulse',
    subtitle: 'Zero-Dependency Typing Speed Game',
    description:
      'A single-file typing speed game featuring 5 difficulty modes, live WPM and accuracy tracking, a personal-best Ghost Racer, Canvas WPM-over-time graph, and synthesized Web Audio API sound effects.',
    highlights: [
      '5 modes: Easy, Medium, Hard, Expert, and Survival with rank titles & local history',
      'Real-time HTML5 Canvas WPM-over-time graph and Ghost Racer',
      'Synthesized Web Audio API feedback with mute/volume controls and mobile tap-to-type',
    ],
    stack: ['HTML5', 'CSS3', 'JavaScript', 'Canvas API', 'Web Audio API'],
    repoUrl: 'https://github.com/MQaisMohib/typing-speed-game',
    liveUrl: 'https://typing-speed-game-self.vercel.app',
    previewTheme: {
      from: '#091422',
      via: '#102438',
      to: '#070A12',
      pattern: 'pulse',
      badge: 'Canvas · Audio',
    },
  },
  {
    id: 'videoclipper',
    title: 'VideoClipper',
    subtitle: 'Web Video Clipping Interface',
    description:
      'A deployed web application focused on streamlined video clipping workflows with a clean, responsive browser interface hosted on Vercel.',
    highlights: [
      'Deployed production web build on Vercel',
      'Focused media workflow UI designed for fast interaction',
    ],
    stack: ['TypeScript', 'Web UI', 'Vercel'],
    repoUrl: 'https://github.com/MQaisMohib/videoclipper',
    liveUrl: 'https://videoclipper-psi.vercel.app',
    previewTheme: {
      from: '#0B1322',
      via: '#16243A',
      to: '#070A10',
      pattern: 'film',
      badge: 'Media · Web',
    },
  },
  {
    id: 'aromahub',
    title: 'AromaHub',
    subtitle: 'NAVTTC Full-Stack Web Project',
    description:
      'Full-stack web engineering project developed under the NAVTTC training program, combining structured product presentation with responsive web architecture.',
    highlights: [
      'Built as a capstone web project under the NAVTTC program',
      'Responsive storefront-style layout and structured navigation',
    ],
    stack: ['HTML5', 'CSS3', 'JavaScript', 'Web Stack'],
    repoUrl: 'https://github.com/MQaisMohib/AromaHub-navtacc-project',
    previewTheme: {
      from: '#0B1420',
      via: '#142334',
      to: '#07090E',
      pattern: 'waves',
      badge: 'NAVTTC Project',
    },
  },
];
