import { SectionHeading } from '../ui/SectionHeading';
import { pop } from '../../lib/fx';

interface Project {
  name: string;
  description: string;
  tech: string[];
  /** Left out when the site is no longer online */
  site?: { url: string; host: string };
  repo?: string;
}

const projects: Project[] = [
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

const linkClass = 'font-black text-sm underline decoration-acc decoration-[3px] underline-offset-4 hover:bg-soft';

function ProjectPanel({ project }: { project: Project }) {
  return (
    <article className="sk-panel p-6 md:p-8 flex flex-col">
      <h3 className="sk-display text-xl md:text-2xl mb-3">{project.name}</h3>
      <p className="leading-relaxed mb-2 max-w-[44ch]">{project.description}</p>
      <p className="text-mute text-sm mb-6">{project.tech.join(', ')}</p>
      <p className="mt-auto flex flex-wrap gap-x-5 gap-y-2">
        {project.site && (
          <a
            className={linkClass}
            href={project.site.url}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => pop(e.currentTarget)}
          >
            {project.site.host}
          </a>
        )}
        {project.repo && (
          <a
            className={linkClass}
            href={project.repo}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => pop(e.currentTarget)}
          >
            Source on GitHub
          </a>
        )}
        {!project.site && !project.repo && <span className="text-mute text-sm">Event site now offline</span>}
      </p>
    </article>
  );
}

export function ProjectsSection() {
  return (
    <section aria-labelledby="projects">
      <SectionHeading id="projects" title="Projects and open source" kana="作品" />
      <div className="sk-panels md:grid-cols-2">
        {projects.map((project) => (
          <ProjectPanel key={project.name} project={project} />
        ))}
      </div>
    </section>
  );
}
