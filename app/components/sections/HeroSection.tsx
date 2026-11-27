import { Button } from '../ui/Button';

const contactInfo = {
  email: 'fikrialwanr@gmail.com',
  phone: '089516269950',
  // Same number in international format (0 → 62)
  whatsapp: 'https://wa.me/6289516269950',
  location: 'Jakarta, Indonesia',
  linkedin: 'https://www.linkedin.com/in/fikri-alwan/',
  github: 'https://github.com/fikrialwan',
  resume: '/Fikri-Alwan-Ramadhan-Resume.pdf',
};

export function HeroSection() {
  return (
    <section aria-labelledby="hero-name">
      {/* Mobile: name, portrait, bubble, actions. Desktop: portrait on the right, speaking the bubble. */}
      <div className="grid gap-x-12 gap-y-8 md:grid-cols-[1.3fr_1fr] md:grid-rows-[auto_auto_1fr] md:items-start">
        <div>
          <p className="font-bold mb-4">Product Engineer in {contactInfo.location}</p>
          <h1
            id="hero-name"
            className="sk-display text-[clamp(40px,11.5vw,84px)] md:text-[clamp(52px,7.4vw,84px)] leading-none!"
            style={{ textShadow: '4px 5px 0 var(--color-soft)' }}
          >
            Fikri
            <br />
            Alwan
            <br />
            Ramadhan
          </h1>
        </div>

        <div className="relative mx-auto w-full max-w-[360px] md:max-w-none md:col-start-2 md:row-start-1 md:row-span-3 md:mt-2">
          <div className="sk-card sk-speedlines overflow-hidden rotate-2 aspect-[4/5]">
            <img
              src="/profile.webp"
              srcSet="/profile-640.webp 640w, /profile.webp 900w"
              sizes="(min-width: 768px) 440px, min(360px, 92vw)"
              fetchPriority="high"
              alt="Portrait of Fikri Alwan Ramadhan"
              width={400}
              height={500}
              className="w-full h-full object-cover"
            />
          </div>
          <span
            className="sk-sfx absolute -top-6 -right-2 md:-right-6 text-5xl md:text-6xl rotate-12"
            aria-hidden="true"
            lang="ja"
          >
            ドン!
          </span>
        </div>

        <div className="sk-bubble md:mr-2">
          <p className="text-base md:text-[17px] leading-relaxed">
            I've spent 5 years building for web and mobile. At SUN Energy I sit with users from Finance, Asset
            Management, Sales, and Engineering, collect what they need, build it in Go and React, and demo it back to
            them. Before that I built a fintech app in Flutter at Atome, and web apps behind Astra International's
            sales operations.
          </p>
        </div>

        <div>
          <div className="flex flex-wrap gap-4 mb-6">
            <Button href={contactInfo.linkedin} external>
              Connect on LinkedIn
            </Button>
            <Button href={contactInfo.github} variant="secondary" external>
              View GitHub
            </Button>
            <Button href={contactInfo.resume} variant="secondary" external>
              Read resume
            </Button>
          </div>
          <p className="text-mute text-sm font-bold flex flex-wrap gap-x-5 gap-y-1">
            <a className="hover:text-ink" href={`mailto:${contactInfo.email}`}>
              {contactInfo.email}
            </a>
            <a
              className="hover:text-ink"
              href={contactInfo.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Chat on WhatsApp, ${contactInfo.phone}`}
            >
              {contactInfo.phone}
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
