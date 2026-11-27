import { impact, tick } from '../../lib/fx';

interface ButtonProps {
  variant?: 'primary' | 'secondary';
  href: string;
  children: React.ReactNode;
  external?: boolean;
  icon?: React.ReactNode;
}

export function Button({ variant = 'primary', href, children, external = false, icon }: ButtonProps) {
  return (
    <a
      href={href}
      rel={external ? 'noopener noreferrer' : undefined}
      target={external ? '_blank' : undefined}
      className={`sk-btn ${variant === 'primary' ? 'sk-btn-primary' : ''}`}
      onClick={(e) => (variant === 'primary' ? impact(e.currentTarget) : tick(e.currentTarget))}
    >
      {icon}
      {children}
    </a>
  );
}
