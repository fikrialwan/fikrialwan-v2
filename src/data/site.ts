// All the content on the page lives here, so editing the CV never means touching markup.

export const site = {
  url: 'https://fikrialwan.com',
  name: 'Fikri Alwan Ramadhan',
  role: 'Product Engineer',
  location: 'Jakarta, Indonesia',
  title: 'Fikri Alwan Ramadhan | Product Engineer in Jakarta, Indonesia',
  description:
    'Fikri Alwan Ramadhan is a Product Engineer in Jakarta, Indonesia with 5 years in web and mobile development. He builds with Go, React, Next.js, and Flutter.',
};

export const contact = {
  email: 'fikrialwanr@gmail.com',
  phone: '089516269950',
  // Same number in international format (0 → 62)
  whatsapp: 'https://wa.me/6289516269950',
  linkedin: 'https://www.linkedin.com/in/fikri-alwan/',
  github: 'https://github.com/fikrialwan',
  resume: '/Fikri-Alwan-Ramadhan-Resume.pdf',
};

/** Navbar links; each id is the id of a section heading. */
export const nav = [
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export interface Experience {
  company: string;
  role: string;
  period: string;
  location: string;
  description?: string;
  bullets: string[];
  tech: string[];
  isCurrent?: boolean;
}

export const experiences: Experience[] = [
  {
    company: 'SUN Energy',
    role: 'Product Engineer',
    period: 'Jun 2026 – Present',
    location: 'Jakarta, Indonesia',
    description:
      'SUN Energy builds and operates solar plants and EV fleets for commercial and industrial customers. I work on its internal platforms ONE SUN (solar, finance, commercial) and Flash (EV fleet), on contract under PT Shell Infotech.',
    bullets: [
      'Gathered requirements from Finance, Asset Management, Sales, and Engineering users, built the features in Go and React / Next.js, and demoed each release to them.',
      'Brought inverter data from Huawei FusionSolar and Sungrow for 349 solar plants into one monitoring dashboard, where Asset Management sees which plants lose energy to soiling, shading, or inverter derating and which need a maintenance ticket.',
      "Built the Finance module that compares each plant's actual revenue with its plan and tracks the recovery plan for every shortfall, so Finance sees which plants are behind target and what is being done about it.",
      "Added checks to the commercial financial model that compare a new project's assumed energy yield with nearby operating plants, plus a budget simulator that shows the effect of up to three spending options on project IRR.",
      'Built a read-only MCP server with 64 tools so staff can ask Claude about solar, finance, and project data instead of opening each module.',
      'On Flash, built route-cycle reports for electric mining trucks from Geotab and SANY GPS data, so operations can see where each haul cycle loses time.',
      "Set up the team's Claude Code workflow and the CI/CD pipeline with nightly end-to-end tests, so regressions show up the next morning instead of during a user demo.",
    ],
    tech: ['Go', 'React', 'Next.js', 'MCP', 'Claude Code', 'CI/CD'],
    isCurrent: true,
  },
  {
    company: 'Advance Intelligence Group',
    role: 'Frontend Engineer',
    period: 'Dec 2025 – Jun 2026',
    location: 'Jakarta, Indonesia',
    description:
      'Parent company of the Atome financial app. I worked on the Atomepay mobile app and its back-office web platforms.',
    bullets: [
      'Built five Atomepay mobile features in Flutter: Transfer, PPOB, QRIS Payment, Cash Withdrawal, E-Statement.',
      'Built back-office pages for Top-up, PPOB, QRIS, Cash Withdrawal, and Suspicious Transactions.',
      'Started unit and widget testing in the project and reached over 90% coverage on the critical flows.',
      'Added biometric login, secure transaction flows, and accessibility IDs for automated testing.',
    ],
    tech: ['Flutter', 'Dart', 'Fintech', 'Biometric', 'Testing'],
  },
  {
    company: 'Astra International',
    role: 'Frontend Developer',
    period: 'Nov 2022 – Nov 2025',
    location: 'Jakarta, Indonesia',
    description:
      "Worked on Astra International's Sales Operations applications, on contract under PT Shell Infotech.",
    bullets: [
      'Led a team of three to integrate Emarsys into customer-facing systems for personalized, event-driven marketing campaigns.',
      'Designed the front-end architecture for new projects with Next.js and React.',
      'Delivered more than 6 web platforms to production and over 20 enhancements to existing systems.',
      "Added Sentry and Datadog for monitoring and issue tracking, and wrote Dockerfiles for the DevSecOps team's deployment pipelines.",
      'Integrated REST APIs with TanStack Query and built shared UI with Tailwind CSS, SCSS, and Ant Design.',
      'Ran internal workshops on Next.js and Emarsys integration.',
    ],
    tech: ['Next.js', 'React', 'Emarsys', 'TanStack Query', 'Sentry', 'Datadog', 'Docker'],
  },
  {
    company: 'PT. Netta Code Indonesia',
    role: 'Mobile Developer',
    period: 'Sep 2021 – Oct 2022',
    location: 'Pontianak, Indonesia',
    bullets: [
      'Built Flutter apps from Figma designs, connected them to REST APIs with BLoC, published them to Google Play, and maintained them after release.',
    ],
    tech: ['Flutter', 'BLoC', 'REST APIs'],
  },
  {
    company: 'Bersihberes',
    role: 'Mobile Developer',
    period: 'Jun 2020 – Jan 2021',
    location: 'Pontianak, Indonesia',
    bullets: [
      'Built the Flutter app for a home-maintenance services platform from Figma designs, connected it to REST APIs with BLoC, and published it to Google Play.',
    ],
    tech: ['Flutter', 'BLoC', 'Google Play'],
  },
];

export interface Project {
  name: string;
  description: string;
  tech: string[];
  /** Left out when the site is no longer online */
  site?: { url: string; host: string };
  repo?: string;
}

export const projects: Project[] = [
  {
    name: 'BandungDev',
    description: 'Worked on event architecture, certificate pages, and the content editor.',
    tech: ['Remix', 'Prisma', 'Tailwind CSS'],
    site: { url: 'https://bandungdev.com/', host: 'bandungdev.com' },
    repo: 'https://github.com/bandungdevcom/bandungdev.com',
  },
  {
    name: 'GDG Bandung',
    description: 'Built the CMS, URL shortener, and analytics dashboard.',
    tech: ['React Router v7', 'BetterAuth', 'Drizzle ORM'],
    site: { url: 'https://gdgbandung.com/', host: 'gdgbandung.com' },
    repo: 'https://github.com/gdg-bandung/gdgbandung.com',
  },
  {
    name: 'Google I/O Extended Bandung 2025',
    description: 'Built the event site with Astro.',
    tech: ['Astro'],
  },
  {
    name: 'DevFest Bandung 2025',
    description: 'Worked on layout, content, and performance of the Astro site.',
    tech: ['Astro'],
    site: { url: 'https://devfest.gdgbandung.com/', host: 'devfest.gdgbandung.com' },
    repo: 'https://github.com/gdg-bandung/devfest',
  },
];

export interface SkillCategory {
  title: string;
  skills: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    title: 'Languages',
    skills: ['TypeScript', 'JavaScript', 'Go', 'Dart', 'HTML', 'CSS'],
  },
  {
    title: 'Frameworks',
    skills: ['React', 'Next.js', 'React Router / Remix', 'Astro', 'AngularJS', 'Flutter', 'Echo', 'Gin'],
  },
  {
    title: 'State & Data',
    skills: ['TanStack Query', 'Redux Toolkit', 'MobX', 'BLoC', 'Jotai', 'PostgreSQL', 'Drizzle ORM', 'REST', 'GraphQL'],
  },
  {
    title: 'AI & Integrations',
    skills: [
      'MCP servers',
      'Claude Code',
      'Google Sheets and Drive APIs',
      'Zoho CRM',
      'Teamwork',
      'Huawei FusionSolar',
      'Sungrow',
      'Geotab',
      'Emarsys',
    ],
  },
  {
    title: 'Tools',
    skills: ['Docker', 'GitHub Actions', 'nginx', 'Turborepo', 'Git', 'Sentry', 'Datadog', 'Firebase', 'Vercel', 'MSAL'],
  },
  {
    title: 'UI & Testing',
    skills: [
      'Tailwind CSS',
      'shadcn/ui',
      'Ant Design',
      'Vitest',
      'Jest',
      'React Testing Library',
      'Gherkin (BDD)',
      'End-to-end testing',
    ],
  },
];

export const education = [
  {
    title: 'S.Kom., Computer Software Engineering',
    place: 'Tanjungpura University',
    period: '2016 – 2022',
  },
  {
    title: 'Bootcamp, Frontend Web Design and Development',
    place: 'Catamyst x Codepolitan',
    period: 'Aug 2022 – Oct 2022',
  },
];
