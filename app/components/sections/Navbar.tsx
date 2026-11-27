const nav = [
  { href: '#experience', label: 'Experience' },
  { href: '#projects', label: 'Projects' },
  { href: '#skills', label: 'Skills' },
  { href: '#education', label: 'Education' },
  { href: '#contact', label: 'Contact' },
];

export function Navbar() {
  return (
    <nav
      aria-label="Sections"
      className="sk-card sticky top-3 z-40 flex items-center gap-3 px-4 py-2 mb-10 md:mb-14 rounded-full!"
    >
      <a href="#top" className="sk-display text-lg no-underline shrink-0">
        Fikri
      </a>
      {/* One row on every screen: the links scroll sideways on narrow ones */}
      <ul className="flex gap-2 ml-auto overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {nav.map((item) => (
          <li key={item.href} className="shrink-0">
            <a className="sk-pill" href={item.href}>
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
