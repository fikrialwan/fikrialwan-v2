import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { land } from '../../lib/fx';

const nav = [
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

// How long the marker takes to slide to a link.
const SLIDE_MS = 380;

/** Index of the section the reader is in: the last heading that has passed under the navbar. -1 above them all. */
function currentIndex() {
  let current = -1;
  nav.forEach((item, i) => {
    const el = document.getElementById(item.id);
    if (el && el.getBoundingClientRect().top <= 140) current = i;
  });
  return current;
}

export function Navbar() {
  const [active, setActive] = useState(-1);
  const [marker, setMarker] = useState<{ left: number; width: number } | null>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const linkRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  // While a click is scrolling the page, leave the marker where the reader put it.
  const quietUntil = useRef(0);
  const clickRun = useRef(0);

  // Follow the reader as they scroll.
  useEffect(() => {
    let queued = false;
    const sync = () => {
      queued = false;
      if (performance.now() >= quietUntil.current) setActive(currentIndex());
    };
    const onScroll = () => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(sync);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    sync();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Put the marker under the active link, and keep that link in view when the row scrolls sideways.
  useLayoutEffect(() => {
    const place = () => {
      const link = linkRefs.current[active];
      if (!link) return setMarker(null);
      setMarker({ left: link.offsetLeft, width: link.offsetWidth });
      const list = listRef.current;
      if (list && list.scrollWidth > list.clientWidth) {
        list.scrollTo({ left: link.offsetLeft - (list.clientWidth - link.offsetWidth) / 2, behavior: 'smooth' });
      }
    };
    place();
    window.addEventListener('resize', place);
    return () => window.removeEventListener('resize', place);
  }, [active]);

  function handleClick(index: number) {
    const direction = index >= active ? 1 : -1;
    const run = ++clickRun.current;
    quietUntil.current = performance.now() + 1500;
    setActive(index);

    // The effects are drawn at a spot on the page, and the navbar rides along while the page
    // scrolls to the section. So wait for the marker to arrive and the page to come to rest,
    // then land them on the link. A newer click cancels an older wait.
    const started = performance.now();
    let lastY = window.scrollY;
    let stillSince = started;
    const wait = () => {
      if (run !== clickRun.current) return;
      const now = performance.now();
      if (window.scrollY !== lastY) {
        lastY = window.scrollY;
        stillSince = now;
      }
      const slid = now - started >= SLIDE_MS;
      const atRest = now - stillSince >= 120;
      if ((slid && atRest) || now - started > 4000) {
        const link = linkRefs.current[index];
        if (link) land(link, direction);
        quietUntil.current = now + 150;
        return;
      }
      requestAnimationFrame(wait);
    };
    requestAnimationFrame(wait);
  }

  return (
    <nav
      aria-label="Sections"
      className="sk-card sticky top-3 z-40 flex items-center gap-3 px-4 py-2 mb-10 md:mb-14 rounded-full!"
    >
      <a href="#top" className="sk-display text-lg no-underline shrink-0">
        Fikri
      </a>
      {/* One row on every screen: the links scroll sideways on narrow ones */}
      <ul
        ref={listRef}
        className="relative flex gap-2 ml-auto overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        <li
          aria-hidden="true"
          className="sk-nav-marker"
          style={marker ? { left: marker.left, width: marker.width, opacity: 1 } : { opacity: 0 }}
        />
        {nav.map((item, i) => (
          <li key={item.id} className="shrink-0">
            <a
              ref={(el) => {
                linkRefs.current[i] = el;
              }}
              className="sk-pill sk-nav-link"
              href={`#${item.id}`}
              aria-current={i === active ? 'location' : undefined}
              onClick={() => handleClick(i)}
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
