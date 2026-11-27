interface TagProps {
  children: React.ReactNode;
  variant?: 'default' | 'filled';
}

export function Tag({ children, variant = 'default' }: TagProps) {
  return (
    <span className={`sk-chip ${variant === 'filled' ? 'bg-pri!' : ''}`}>
      {children}
    </span>
  );
}
