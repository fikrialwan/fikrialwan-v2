import { impact, tick } from '../../lib/fx';

interface ButtonProps {
  variant?: 'primary' | 'secondary';
  href: string;
  children: React.ReactNode;
  external?: boolean;
  icon?: React.ReactNode;
}

// How long the effect gets on screen before the link is followed.
const HOLD_MS = { primary: 520, secondary: 260 };

export function Button({ variant = 'primary', href, children, external = false, icon }: ButtonProps) {
  function handleClick(e: React.MouseEvent<HTMLAnchorElement>) {
    const el = e.currentTarget;
    if (variant === 'primary') impact(el);
    else tick(el);

    // Leaving at once (new tab, mail app) would hide the effect, so follow the link a beat later.
    // Modified clicks and reduced motion keep the browser's own behaviour.
    const plainClick = e.button === 0 && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey;
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!plainClick || calm || href.startsWith('#')) return;

    e.preventDefault();
    window.setTimeout(() => {
      if (external) window.open(href, '_blank', 'noopener,noreferrer');
      else window.location.href = href;
    }, HOLD_MS[variant]);
  }

  return (
    <a
      href={href}
      rel={external ? 'noopener noreferrer' : undefined}
      target={external ? '_blank' : undefined}
      className={`sk-btn ${variant === 'primary' ? 'sk-btn-primary' : ''}`}
      onClick={handleClick}
    >
      {icon}
      {children}
    </a>
  );
}
