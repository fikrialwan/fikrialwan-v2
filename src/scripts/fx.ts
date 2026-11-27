// Thin wrapper over the vendored Sakuga VFX core (public/sakuga/button.js, MIT).
// Effects only decorate: every helper is a no-op until the script has loaded,
// and the core itself drops effects for prefers-reduced-motion.

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type SakugaFX = any;

// The drawn effects (smoke, crystals, lettering) in the site palette.
const palette = {
  shade: '#b8f2e6',
  line: '#178f84',
  accent: '#ff6b6b',
  ink: '#0f2a2e',
  sfx: ['#0f2a2e', '#ffffff'],
};

function core(): SakugaFX | undefined {
  if (typeof window === 'undefined') return undefined;
  const fx = (window as unknown as { SakugaFX?: SakugaFX }).SakugaFX;
  if (fx) Object.assign(fx.P, palette);
  return fx;
}

/** A tab landing: wedges above, a puff on the side it came from, speed lines behind it. */
export function land(el: HTMLElement, dir: number) {
  const fx = core();
  if (!fx) return;
  const c = fx.at(el);
  fx.ticks(c.x, c.y - c.h / 2 - 12, { dir: -Math.PI / 2, n: 3, r: 4, len: 15, fan: 0.5, life: 0.5 });
  fx.puff(c.x - dir * (c.w / 2 + 12), c.y - 6, { size: 9, n: 4, vx: -dir * 20, vy: -12, life: 0.7 });
  fx.later(90, () => fx.puff(c.x - dir * (c.w / 2 + 20), c.y + 14, { size: 6, n: 3, vx: -dir * 14, life: 0.55 }));
  fx.lines(c.x - (dir * c.w) / 2, c.y, { n: 4, dir: dir > 0 ? Math.PI : 0, len: 34, spread: 10 });
}

/** The big hit: crystals, four smoke puffs and ドン! above the element. */
export function impact(el: HTMLElement) {
  const fx = core();
  if (!fx) return;
  const c = fx.at(el);
  fx.shards(c.x, c.y, { n: 11, speed: 260, size: 9, life: 0.95, arc: 6.28, grav: 300 });
  for (const [dx, dy] of [[-1, -0.5], [1, -1], [-1, 0.9], [1, 1]]) {
    fx.puff(c.x + dx * (c.w / 2 + 6), c.y + dy * 26, {
      size: fx.rnd(12, 16),
      n: 5,
      vx: dx * 46,
      vy: dy * 30 - 6,
      life: fx.rnd(0.75, 1.05),
    });
  }
  fx.sfx('don', c.x + 10, c.y - 78, { size: 150, rot: -0.12, life: 1.05 });
  fx.later(200, () => {
    fx.donut(c.x + 6, c.y - 44, { r: 26, vx: 22, vy: -52, life: 1.2 });
    fx.wob(c.x - c.w / 2 - 8, c.y, { dir: -1 });
    fx.wob(c.x + c.w / 2 + 8, c.y, { dir: 1 });
  });
}

/** The quiet one: three accent wedges at the top-right corner. */
export function tick(el: HTMLElement) {
  const fx = core();
  if (!fx) return;
  const c = fx.at(el, 1, 0);
  fx.ticks(c.x - 8, c.y - 4, { dir: -1.05, n: 3, r: 5, len: 17, fan: 0.36, life: 0.5 });
}

/** A pop with a small word, for cards. */
export function pop(el: HTMLElement) {
  const fx = core();
  if (!fx) return;
  const c = fx.at(el, 1, 0);
  fx.ticks(c.x - 10, c.y - 2, { dir: -1.05, n: 3, r: 5, len: 20, fan: 0.4, life: 0.5 });
  fx.sfx('pon', c.x - 36, c.y - 30, { size: 84, rot: 0.1, life: 0.8 });
  fx.kira(c.x - 4, c.y + 8, { r: 12, life: 0.8 });
}
