import { SectionHeading } from '../ui/SectionHeading';
import { Tag } from '../ui/Tag';

interface Experience {
  company: string;
  role: string;
  period: string;
  location: string;
  description?: string;
  bullets: string[];
  tech: string[];
  isCurrent?: boolean;
}

const experiences: Experience[] = [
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

function ExperienceRow({ experience }: { experience: Experience }) {
  return (
    <li className="grid gap-x-10 gap-y-3 md:grid-cols-[210px_1fr] border-t-[3.2px] border-ink pt-6 md:pt-7">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 md:block">
        <p className="font-black">{experience.period}</p>
        <p className="text-mute text-sm md:mt-1">{experience.location}</p>
        {experience.isCurrent && (
          <p className="md:mt-3">
            <Tag variant="filled">Current role</Tag>
          </p>
        )}
      </div>

      <article className="max-w-[68ch]">
        <h3 className="sk-display text-xl md:text-2xl">{experience.role}</h3>
        <p className="font-black mt-1 mb-3">{experience.company}</p>

        {experience.description && <p className="text-mute leading-relaxed mb-4">{experience.description}</p>}

        <ul className="space-y-2.5 mb-5">
          {experience.bullets.map((bullet) => (
            <li key={bullet} className="relative pl-5 leading-relaxed">
              <span aria-hidden="true" className="absolute left-0 top-[0.62em] w-2 h-2 rotate-45 bg-acc" />
              {bullet}
            </li>
          ))}
        </ul>

        <div className="flex gap-2 flex-wrap">
          {experience.tech.map((tech) => (
            <Tag key={tech}>{tech}</Tag>
          ))}
        </div>
      </article>
    </li>
  );
}

export function ExperienceSection() {
  return (
    <section aria-labelledby="experience">
      <SectionHeading id="experience" title="Work experience" kana="経歴" />
      <ol className="space-y-9 md:space-y-12">
        {experiences.map((exp) => (
          <ExperienceRow key={exp.company} experience={exp} />
        ))}
      </ol>
    </section>
  );
}
