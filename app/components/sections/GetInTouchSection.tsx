import { Button } from '../ui/Button';

const contactLinks = {
  email: 'mailto:fikrialwanr@gmail.com',
  linkedin: 'https://www.linkedin.com/in/fikri-alwan/',
  github: 'https://github.com/fikrialwan',
  resume: '/Fikri-Alwan-Ramadhan-Resume.pdf',
};

export function GetInTouchSection() {
  return (
    <section aria-labelledby="contact">
      <div className="sk-card bg-pri! px-6 py-10 md:px-12 md:py-14">
        <h2
          id="contact"
          className="sk-display text-[clamp(30px,6.4vw,60px)] leading-[1.05]! mb-4"
          style={{ textShadow: '3px 4px 0 var(--color-paper)' }}
        >
          Let's build something together
        </h2>
        <p className="max-w-[52ch] mb-8 font-bold text-ink">
          Open to new projects, ideas, and opportunities.
        </p>
        <div className="flex flex-col sm:flex-row flex-wrap gap-4">
          <Button href={contactLinks.email} variant="secondary">
            Email me
          </Button>
          <Button href={contactLinks.linkedin} variant="secondary" external>
            Connect on LinkedIn
          </Button>
          <Button href={contactLinks.github} variant="secondary" external>
            View GitHub
          </Button>
          <Button href={contactLinks.resume} variant="secondary" external>
            Read resume
          </Button>
        </div>
      </div>
    </section>
  );
}
