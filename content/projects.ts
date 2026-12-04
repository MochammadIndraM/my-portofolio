/**
 * Projects, case-study metadata and the 12 project cards shown in the story wheel.
 * Narrative case-study copy lives in content/case-studies/<slug>.mdx.
 *
 * Until real screenshots exist in public/projects/, every card renders a UI mockup
 * built in code (components/mockups) with sample data only — no real patient,
 * client or user data.
 */

export type ProjectSlug =
  'muatmuat' | 'rsgm-unej' | 'singapore-fintech-loan' | 'blood-disorder-expert-system';

export type ScreenId =
  | 'mm-tracking'
  | 'mm-catalog'
  | 'mm-booking'
  | 'mm-multilingual'
  | 'rsgm-records'
  | 'rsgm-schedule'
  | 'rsgm-reports'
  | 'socio-landing'
  | 'socio-form'
  | 'socio-calculator'
  | 'blood-symptoms'
  | 'blood-result'
  | 'blood-rules';

export interface Project {
  slug: ProjectSlug;
  /** Full title used on the case-study page. */
  title: string;
  /** Short name used in the wheel caption. */
  name: string;
  context: string;
  client: string;
  role: string;
  period: string;
  year: string;
  /** Team description for the case-study meta block. */
  team: string;
  /** null = not stated in the CV yet (TODO(indra)). */
  stack: string[] | null;
  summary: string;
  results: { value: string; label: string }[];
  screens: { id: ScreenId; caption: string }[];
  /** Accent colour for the case-study hero background. */
  tint: 'sky' | 'peach' | 'mint' | 'lavender' | 'lemon';
}

export const projects: Project[] = [
  {
    slug: 'muatmuat',
    title: 'MuatMuat — Logistics & E-commerce Platform',
    name: 'MuatMuat',
    context: 'MuatMuat, Surabaya (project based)',
    client: 'MuatMuat, Surabaya',
    role: 'Front End Developer',
    period: 'Aug – Dec 2025',
    year: '2025',
    team: '30+ people, Agile/Scrum',
    stack: ['Next.js', 'Zustand'],
    summary:
      'A logistics and e-commerce platform serving 10K+ monthly users. I built and maintained 30+ pages with advanced form validation and multilingual support.',
    results: [
      { value: '30+', label: 'pages built and maintained' },
      { value: '10K+', label: 'monthly users served' },
      { value: '30+', label: 'person Agile/Scrum team' },
    ],
    screens: [
      { id: 'mm-tracking', caption: 'Shipment tracking dashboard' },
      { id: 'mm-catalog', caption: 'Cargo marketplace catalog' },
      { id: 'mm-booking', caption: 'Multi-step booking form with inline validation' },
      { id: 'mm-multilingual', caption: 'Order summary with language switcher' },
    ],
    tint: 'sky',
  },
  {
    slug: 'rsgm-unej',
    title: 'RSGM UNEJ Hospital Information System',
    name: 'RSGM UNEJ Hospital IS',
    context: 'KodeKoding, Jember',
    client: 'RSGM UNEJ (via KodeKoding)',
    role: 'Front End Developer',
    period: 'Apr – Oct 2025',
    year: '2025',
    team: 'Front end with back-end developers and hospital stakeholders',
    // TODO(indra): the stack is not stated in the CV yet.
    stack: null,
    summary:
      'A web-based hospital management information system for RSGM UNEJ, covering patient records, scheduling and reporting.',
    // TODO(indra): add measured results (users, load time, etc.) if you have them.
    results: [
      { value: '3', label: 'core modules delivered: patient records, scheduling, reports' },
    ],
    screens: [
      { id: 'rsgm-records', caption: 'Patient records (sample data)' },
      { id: 'rsgm-schedule', caption: 'Appointment scheduling' },
      { id: 'rsgm-reports', caption: 'Reporting module' },
    ],
    tint: 'mint',
  },
  {
    slug: 'singapore-fintech-loan',
    title: 'Singapore Fintech Loan Platform',
    name: 'Singapore Fintech Loan Platform',
    context: 'SocioDigitals, Surabaya (internship)',
    client: 'A Singapore fintech company (via SocioDigitals)',
    role: 'Lead Software Engineer, front-end focus',
    period: 'Aug – Dec 2024',
    year: '2024',
    // TODO(indra): add the team size if you want it shown.
    team: 'SocioDigitals internship team',
    stack: ['WordPress', 'Elementor', 'Tailwind CSS'],
    summary:
      'The front end of a web-based loan platform for a Singapore fintech company: a responsive landing page and a redesigned loan application form.',
    // TODO(indra): add measured results (conversion, completion rate, etc.) if you have them.
    results: [
      { value: '1', label: 'responsive landing page shipped (WordPress + Elementor)' },
      { value: '1', label: 'loan form redesigned in Tailwind CSS' },
    ],
    screens: [
      { id: 'socio-landing', caption: 'Responsive landing page' },
      { id: 'socio-form', caption: 'Redesigned loan application form' },
      { id: 'socio-calculator', caption: 'Loan calculator' },
    ],
    tint: 'peach',
  },
  {
    slug: 'blood-disorder-expert-system',
    title: 'Blood Disorder Early Detection',
    name: 'Blood Disorder Early Detection',
    context: 'Politeknik Negeri Jember (thesis)',
    client: 'Undergraduate thesis, Politeknik Negeri Jember',
    role: 'Developer and researcher',
    period: '2025',
    year: '2025',
    team: 'Solo project (thesis)',
    // TODO(indra): add the web stack; only the methods are stated in the CV.
    stack: ['Forward Chaining', 'Certainty Factor'],
    summary:
      'An expert system for the early detection of blood disorders, combining forward chaining with certainty factors.',
    // TODO(indra): add the test accuracy of the system if you have it.
    results: [
      { value: '2', label: 'inference methods combined: forward chaining + certainty factor' },
    ],
    screens: [
      { id: 'blood-symptoms', caption: 'Symptom checklist' },
      { id: 'blood-result', caption: 'Diagnosis with certainty factor' },
      { id: 'blood-rules', caption: 'Knowledge base rules' },
    ],
    tint: 'lavender',
  },
];

export const projectBySlug = Object.fromEntries(projects.map((p) => [p.slug, p])) as Record<
  ProjectSlug,
  Project
>;

export interface StoryCard {
  screen: ScreenId;
  project: ProjectSlug;
  label: string;
}

/**
 * The 12 cards in the story stage, in card-index order.
 * Cards 0–5 form the hero fan (one best screen per project + two more MuatMuat).
 * Cards 6–11 join at the stack; the wheel stops on 6 → 7 → 8 → 9 (one per project).
 */
export const storyCards: StoryCard[] = [
  {
    screen: 'socio-landing',
    project: 'singapore-fintech-loan',
    label: 'Loan platform landing page',
  },
  { screen: 'mm-tracking', project: 'muatmuat', label: 'Shipment tracking dashboard' },
  { screen: 'rsgm-records', project: 'rsgm-unej', label: 'Patient records' },
  { screen: 'mm-booking', project: 'muatmuat', label: 'Booking form with validation' },
  { screen: 'blood-result', project: 'blood-disorder-expert-system', label: 'Diagnosis result' },
  { screen: 'mm-multilingual', project: 'muatmuat', label: 'Multilingual order summary' },
  { screen: 'mm-catalog', project: 'muatmuat', label: 'Cargo marketplace catalog' },
  { screen: 'rsgm-schedule', project: 'rsgm-unej', label: 'Appointment scheduling' },
  { screen: 'socio-form', project: 'singapore-fintech-loan', label: 'Loan application form' },
  { screen: 'blood-symptoms', project: 'blood-disorder-expert-system', label: 'Symptom checklist' },
  { screen: 'rsgm-reports', project: 'rsgm-unej', label: 'Reports module' },
  { screen: 'socio-calculator', project: 'singapore-fintech-loan', label: 'Loan calculator' },
];

export function captionMeta(p: Project) {
  const stack = p.stack ? p.stack.join(', ') : null;
  return [p.role, p.year, stack].filter(Boolean).join(' · ');
}
