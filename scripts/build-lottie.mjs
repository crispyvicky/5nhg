// Generates brand-tinted Lottie icons into public/lottie/<name>-<tone>.json
// Run with: npm run lottie:build
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const OUT = join(dirname(fileURLToPath(import.meta.url)), '..', 'public', 'lottie');
const OP = 96;

const tones = {
  light: { ink: '#FFFFFF', acc: '#F5821F' },
  navy: { ink: '#132849', acc: '#F05A22' },
  ink: { ink: '#111111', acc: '#F05A22' },
  espresso: { ink: '#211915', acc: '#F05A22' },
  cobalt: { ink: '#2433FF', acc: '#F05A22' },
  titanium: { ink: '#C8CCD1', acc: '#FF6A1A' },
  lilac: { ink: '#C8B6FF', acc: '#F5821F' },
};

const rgba = (hex) => {
  const n = parseInt(hex.slice(1), 16);
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255, 1];
};
const st = (k) => ({ a: 0, k });
const EASE_OUT = { i: { x: [0.22], y: [1] }, o: { x: [0.6], y: [0] } };
const anim = (keys) => ({
  a: 1,
  k: keys.map(([t, s], idx) =>
    idx < keys.length - 1 ? { t, s: [].concat(s), ...EASE_OUT } : { t, s: [].concat(s) }
  ),
});

const tr = (o = {}) => ({
  ty: 'tr',
  p: o.p ?? st([0, 0]),
  a: o.a ?? st([0, 0]),
  s: o.s ?? st([100, 100]),
  r: o.r ?? st(0),
  o: o.o ?? st(100),
  sk: st(0),
  sa: st(0),
  nm: 'Transform',
});
const stroke = (c, w = 5) => ({ ty: 'st', c: st(rgba(c)), o: st(100), w: st(w), lc: 2, lj: 2, ml: 4, nm: 'Stroke' });
const fill = (c) => ({ ty: 'fl', c: st(rgba(c)), o: st(100), r: 1, nm: 'Fill' });
const trim = (from, to) => ({ ty: 'tm', s: st(0), e: anim([[from, 0], [to, 100]]), o: st(0), m: 1, nm: 'Trim' });
const ellipse = (x, y, w, h = w) => ({ ty: 'el', p: st([x, y]), s: st([w, h]), d: 1, nm: 'Ellipse' });
const rect = (x, y, w, h, r = 0) => ({ ty: 'rc', p: st([x, y]), s: st([w, h]), r: st(r), d: 1, nm: 'Rect' });
const path = (v, closed = false, tan = {}) => ({
  ty: 'sh',
  ks: st({
    v,
    i: v.map((_, k) => tan[k]?.[0] ?? [0, 0]),
    o: v.map((_, k) => tan[k]?.[1] ?? [0, 0]),
    c: closed,
  }),
  d: 1,
  nm: 'Path',
});
// Lottie applies modifiers (trim) to shapes above them and styles render
// everything above them, so order is always: shapes -> trims -> styles.
const rank = (item) => (item.ty === 'tm' ? 1 : item.ty === 'st' || item.ty === 'fl' ? 2 : 0);
const group = (items, t) => {
  const it = items.map((item, idx) => [item, idx]).sort((a, b) => rank(a[0]) - rank(b[0]) || a[1] - b[1]).map(([item]) => item);
  return { ty: 'gr', it: [...it, tr(t)], nm: 'Group', np: items.length };
};
const pop = (x, y, at) => ({
  a: st([x, y]),
  p: st([x, y]),
  s: anim([[at, [0, 0]], [at + 16, [118, 118]], [at + 26, [100, 100]]]),
});
const drop = (at, dy = -22) => ({
  p: anim([[at, [0, dy]], [at + 22, [0, 0]]]),
  o: anim([[at, 0], [at + 10, 100]]),
});
const layer = (ind, shapes) => ({
  ddd: 0,
  ind,
  ty: 4,
  nm: `L${ind}`,
  sr: 1,
  ks: { o: st(100), r: st(0), p: st([60, 60, 0]), a: st([60, 60, 0]), s: st([100, 100, 100]) },
  ao: 0,
  shapes,
  ip: 0,
  op: OP,
  st: 0,
  bm: 0,
});
const comp = (nm, groups) => ({
  v: '5.7.4',
  fr: 60,
  ip: 0,
  op: OP,
  w: 120,
  h: 120,
  nm,
  ddd: 0,
  assets: [],
  layers: groups.map((g, i) => layer(i + 1, [g])),
});

const ray = (cx, cy, deg, r1, r2) => {
  const a = (deg * Math.PI) / 180;
  return [
    [cx + Math.cos(a) * r1, cy + Math.sin(a) * r1],
    [cx + Math.cos(a) * r2, cy + Math.sin(a) * r2],
  ];
};

const icons = {
  molecule: ({ ink, acc }) => [
    group([ellipse(34, 42, 18), fill(acc)], pop(34, 42, 18)),
    group([ellipse(86, 38, 18), fill(acc)], pop(86, 38, 26)),
    group([ellipse(62, 84, 20), fill(ink)], pop(62, 84, 34)),
    group([path([[34, 42], [86, 38], [62, 84], [34, 42]]), stroke(ink, 5), trim(0, 40)]),
  ],
  flask: ({ ink, acc }) => [
    group([ellipse(54, 68, 7), fill(acc)], drop(56, 14)),
    group([ellipse(66, 60, 6), fill(acc)], drop(62, 14)),
    group([path([[46, 20], [74, 20]]), stroke(ink, 5), trim(0, 14)]),
    group([path([[52, 22], [52, 50], [28, 92], [92, 92], [68, 50], [68, 22]]), stroke(ink, 5), trim(4, 46)]),
    group([path([[38, 74], [82, 74], [92, 92], [28, 92]], true), fill(acc)], {
      a: st([60, 92]),
      p: st([60, 92]),
      s: anim([[34, [100, 0]], [62, [100, 100]]]),
    }),
  ],
  globe: ({ ink, acc }) => [
    group([ellipse(60, 60, 68), stroke(ink, 5), trim(0, 40)]),
    group([path([[26, 60], [94, 60]]), stroke(ink, 4), trim(20, 48)]),
    group([
      { ty: 'el', p: st([60, 60]), s: anim([[24, [2, 68]], [60, [40, 68]]]), d: 1, nm: 'Meridian' },
      stroke(acc, 5),
    ]),
  ],
  shield: ({ ink, acc }) => [
    group([path([[44, 60], [56, 72], [78, 48]]), stroke(acc, 6), trim(34, 60)]),
    group([
      path(
        [[60, 18], [92, 30], [92, 58], [60, 100], [28, 58], [28, 30]],
        true,
        { 2: [[0, 0], [0, 22]], 3: [[20, -10], [-20, -10]], 4: [[0, 22], [0, 0]] }
      ),
      stroke(ink, 5),
      trim(0, 44),
    ]),
  ],
  route: ({ ink, acc }) => [
    group([ellipse(96, 34, 20), fill(acc)], pop(96, 34, 44)),
    group([ellipse(24, 86, 14), fill(ink)], pop(24, 86, 0)),
    group([
      path([[24, 86], [60, 60], [96, 34]], false, { 0: [[0, 0], [30, 0]], 1: [[-12, 18], [12, -18]], 2: [[-30, 0], [0, 0]] }),
      stroke(ink, 5),
      trim(6, 48),
    ]),
  ],
  pellets: ({ ink, acc }) => [
    group([ellipse(34, 96, 10), fill(acc)], drop(40)),
    group([ellipse(50, 102, 9), fill(acc)], drop(48)),
    group([ellipse(88, 98, 10), fill(acc)], drop(56)),
    group(
      [rect(60, 52, 76, 34, 17), stroke(ink, 5), trim(0, 42), path([[60, 35], [60, 69]]), stroke(ink, 4)],
      { a: st([60, 52]), p: st([60, 52]), r: st(-35) }
    ),
  ],
  mail: ({ ink, acc }) => [
    group([path([[24, 42], [60, 68], [96, 42]]), stroke(acc, 5), trim(30, 58)]),
    group([rect(60, 62, 72, 52, 8), stroke(ink, 5), trim(0, 40)]),
  ],
  people: ({ ink, acc }) => [
    group([ellipse(80, 48, 20), stroke(acc, 5), trim(24, 50)]),
    group([path([[64, 94], [98, 94]], false, { 0: [[0, 0], [0, -22]], 1: [[0, -22], [0, 0]] }), stroke(acc, 5), trim(34, 60)]),
    group([ellipse(44, 42, 24), stroke(ink, 5), trim(0, 30)]),
    group([path([[22, 94], [66, 94]], false, { 0: [[0, 0], [0, -28]], 1: [[0, -28], [0, 0]] }), stroke(ink, 5), trim(10, 42)]),
  ],
  bulb: ({ ink, acc }) => [
    ...[-150, -120, -90, -60, -30].map((deg, k) =>
      group([path(ray(60, 50, deg, 32, 41)), stroke(acc, 5)], {
        o: anim([[38 + k * 4, 0], [50 + k * 4, 100]]),
      })
    ),
    group([path([[50, 84], [70, 84]]), stroke(ink, 5), trim(26, 40)]),
    group([path([[53, 94], [67, 94]]), stroke(ink, 5), trim(32, 46)]),
    group([
      path(
        [[50, 78], [60, 26], [70, 78]],
        false,
        { 0: [[0, 0], [-22, -14]], 1: [[-24, 0], [24, 0]], 2: [[22, -14], [0, 0]] }
      ),
      stroke(ink, 5),
      trim(0, 34),
    ]),
  ],
  research: ({ ink, acc }) => [
    group([path([[86, 86], [100, 100]]), stroke(acc, 6), trim(50, 64)]),
    group([ellipse(76, 76, 26), stroke(acc, 5), trim(36, 56)]),
    group([path([[34, 40], [60, 40]]), stroke(ink, 4), trim(16, 30)]),
    group([path([[34, 52], [56, 52]]), stroke(ink, 4), trim(22, 36)]),
    group([path([[34, 64], [48, 64]]), stroke(ink, 4), trim(28, 42)]),
    group([rect(48, 58, 50, 72, 7), stroke(ink, 5), trim(0, 36)]),
  ],
};

mkdirSync(OUT, { recursive: true });
let count = 0;
for (const [name, build] of Object.entries(icons)) {
  for (const [tone, colors] of Object.entries(tones)) {
    writeFileSync(join(OUT, `${name}-${tone}.json`), JSON.stringify(comp(name, build(colors))));
    count += 1;
  }
}
console.log(`Wrote ${count} Lottie files to ${OUT}`);
