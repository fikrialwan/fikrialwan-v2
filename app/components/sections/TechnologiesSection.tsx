import { SectionHeading } from '../ui/SectionHeading';

interface SkillCategory {
  title: string;
  skills: string[];
}

const skillCategories: SkillCategory[] = [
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

export function TechnologiesSection() {
  return (
    <section aria-labelledby="skills">
      <SectionHeading id="skills" title="Skills" kana="スキル" />
      <dl className="border-t-[3.2px] border-ink">
        {skillCategories.map((category) => (
          <div
            key={category.title}
            className="grid gap-x-10 gap-y-1 md:grid-cols-[210px_1fr] py-4 md:py-5 border-b-[1.5px] border-line"
          >
            <dt className="font-black">{category.title}</dt>
            <dd className="leading-relaxed max-w-[68ch]">{category.skills.join(', ')}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
