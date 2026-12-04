/**
 * Single source of truth for personal data, taken from Indra's CV (see docs/PRD.md).
 * Typos from the CV are fixed here (Agt/Okt/Des → Aug/Oct/Dec, etc.).
 *
 * Fields marked TODO(indra) still need confirmation — see docs/PROGRESS.md.
 */

export type Pastel = 'peach' | 'lavender' | 'mint' | 'lemon' | 'sky';

export const profile = {
  fullName: 'Mochammad Indra Maulidana',
  name: 'Indra Maulidana',
  role: 'Front-End Developer',
  heroSubline: 'Front-End Developer · React · Next.js · Tailwind CSS',
  location: 'Jember, ID',
  region: 'Jember, East Java, Indonesia',
  // TODO(indra): confirm the status badge ("Open to work") is still accurate.
  status: 'Open to work',
  email: 'mmochammadindra@gmail.com',
  whatsappUrl: 'https://wa.me/6285955167029',
  linkedinUrl: 'https://linkedin.com/in/mochammad-indra-maulidana-a7b704276/',
  // TODO(indra): add the public GitHub profile URL (tech leads look for it).
  githubUrl: null as string | null,
  cvPath: '/CV-Mochammad-Indra-Maulidana.pdf',
  cvFileName: 'CV-Mochammad-Indra-Maulidana.pdf',
  summary:
    "I'm a front-end developer from Jember who turns designs into fast, accessible web products. I work mostly with React, Next.js, and Tailwind CSS, and I care about solid forms, smooth performance, and interfaces that work on every device.",
  education: {
    school: 'Politeknik Negeri Jember',
    program: 'Informatics Engineering',
    period: 'Aug 2021 – Jun 2025',
    gpa: 3.88,
    gpaMax: 4,
  },
  thesis:
    'Implementation of the Forward Chaining and Certainty Factor Methods in the Early Detection System for Blood Disorders',
  softSkills: ['Teamwork', 'Communication', 'Problem Solving'],
  languages: [
    { name: 'Indonesian', level: 'Native' },
    { name: 'English', level: 'Intermediate' },
  ],
  // TODO(indra): confirm availability wording.
  contactSubline: 'Open to full-time roles and freelance projects.',
} as const;

export interface NavLink {
  id: 'home' | 'work' | 'experience' | 'skills' | 'about' | 'contact';
  label: string;
  href: string;
}

export const navLinks: NavLink[] = [
  { id: 'home', label: 'Home', href: '/#top' },
  { id: 'work', label: 'Work', href: '/#work' },
  { id: 'experience', label: 'Experience', href: '/#experience' },
  { id: 'skills', label: 'Skills', href: '/#skills' },
  { id: 'about', label: 'About', href: '/#about' },
  { id: 'contact', label: 'Contact', href: '/#contact' },
];

export interface Experience {
  id: string;
  role: string;
  company: string;
  location: string;
  start: { month: string; year: number };
  end: { month: string; year: number };
  bullets: string[];
  stats?: { value: number; suffix: string; label: string }[];
  stack?: { label: string; color: Pastel; rotate: number }[];
}

export const experience: Experience[] = [
  {
    id: 'muatmuat',
    role: 'Front End Developer (Project Based)',
    company: 'MuatMuat',
    location: 'Surabaya',
    start: { month: 'Aug', year: 2025 },
    end: { month: 'Dec', year: 2025 },
    bullets: [
      'Built and maintained 30+ pages for a logistics and e-commerce platform serving 10K+ monthly users.',
      'Implemented advanced form validation, multilingual support, and state management with Next.js and Zustand.',
      'Shipped with a 30+ person team in an Agile/Scrum environment.',
    ],
    stats: [
      { value: 30, suffix: '+', label: 'pages' },
      { value: 10, suffix: 'K+', label: 'monthly users' },
      { value: 30, suffix: '+', label: 'teammates' },
    ],
    stack: [
      { label: 'Next.js', color: 'mint', rotate: -6 },
      { label: 'Zustand', color: 'lemon', rotate: 5 },
    ],
  },
  {
    id: 'kodekoding',
    role: 'Front End Developer',
    company: 'KodeKoding',
    location: 'Jember',
    start: { month: 'Apr', year: 2025 },
    end: { month: 'Oct', year: 2025 },
    bullets: [
      'Built a web-based hospital management information system for RSGM UNEJ.',
      'Delivered patient records, scheduling, and reporting modules with back-end developers and stakeholders.',
      'Optimized UI performance and accessibility across devices and browsers.',
    ],
  },
  {
    id: 'sociodigitals',
    role: 'Lead Software Engineer, Front End Focus (Internship)',
    company: 'SocioDigitals',
    location: 'Surabaya',
    start: { month: 'Aug', year: 2024 },
    end: { month: 'Dec', year: 2024 },
    bullets: [
      'Built the front end of a web-based loan platform for a Singapore fintech company.',
      'Built a responsive landing page with WordPress and Elementor.',
      'Redesigned the loan form in Tailwind CSS for better usability and visual consistency.',
    ],
    stack: [
      { label: 'Tailwind CSS', color: 'sky', rotate: -5 },
      { label: 'WordPress', color: 'peach', rotate: 7 },
    ],
  },
];

export const skillGroups: { title: string; items: string[] }[] = [
  {
    title: 'Frontend',
    items: [
      'HTML',
      'CSS',
      'JavaScript',
      'React',
      'Next.js',
      'Tailwind CSS',
      'Bootstrap',
      'Zustand',
    ],
  },
  { title: 'Backend & Data', items: ['PHP', 'Laravel', 'MySQL', 'PostgreSQL'] },
  { title: 'Tools', items: ['Git', 'Figma', 'WordPress + Elementor'] },
];

export const certifications: { title: string; issuer: string; date: string; color: Pastel }[] = [
  { title: 'Web Developer', issuer: 'BNSP', date: 'Jun 2025', color: 'sky' },
  { title: 'Digital Marketing', issuer: 'BNSP', date: 'Nov 2022', color: 'peach' },
  {
    title: 'Network and Computer System Technician',
    issuer: 'BNSP',
    date: 'May 2021',
    color: 'mint',
  },
];

export function formatPeriod(e: Experience) {
  return `${e.start.month} ${e.start.year} – ${e.end.month} ${e.end.year}`;
}
