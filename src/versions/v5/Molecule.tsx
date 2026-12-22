'use client';

import { useRef, type CSSProperties } from 'react';
import { finePointer, gsap, reducedMotion, useGSAP } from '@/motion/gsap';
import { t } from './ui';

const ATOMS = [
  { x: 200, y: 200, r: 62, c: t.lilac },
  { x: 78, y: 112, r: 30, c: t.mint },
  { x: 330, y: 96, r: 36, c: t.orange },
  { x: 344, y: 300, r: 28, c: t.mint },
  { x: 96, y: 318, r: 40, c: t.lilac },
  { x: 214, y: 360, r: 18, c: t.ink },
  { x: 40, y: 222, r: 16, c: t.orange },
];

const BONDS: [number, number][] = [
  [0, 1],
  [0, 2],
  [0, 3],
  [0, 4],
  [4, 5],
  [1, 6],
  [3, 5],
];

const EYES = [
  { x: 176, y: 192 },
  { x: 226, y: 192 },
];

type Props = {
  className?: string;
  style?: CSSProperties;
  /** Give the core atom a pair of eyes that follow the pointer. */
  eyes?: boolean;
  /** Draw on load instead of when scrolled into view. */
  immediate?: boolean;
  /** Bond and outline colour; switch to a light tone on dark grounds. */
  stroke?: string;
};

/** Decorative molecule: bonds draw in, atoms pop, then it floats. */
export default function Molecule({ className, style, eyes = false, immediate = false, stroke = t.ink }: Props) {
  const ref = useRef<SVGSVGElement>(null);

  useGSAP(
    () => {
      const svg = ref.current;
      if (!svg) return;
      const bonds = svg.querySelectorAll('[data-bond]');
      const atoms = svg.querySelectorAll('[data-atom]');
      const calm = reducedMotion();

      if (!calm) {
        gsap
          .timeline({
            delay: immediate ? 0.4 : 0,
            scrollTrigger: immediate ? undefined : { trigger: svg, start: 'top 80%', once: true },
          })
          .from(atoms, {
            scale: 0,
            transformOrigin: '50% 50%',
            duration: 0.9,
            ease: 'back.out(2.2)',
            stagger: { each: 0.07, from: 'start' },
          })
          .from(bonds, { drawSVG: '50% 50%', duration: 0.9, ease: 'power3.inOut', stagger: 0.06 }, 0.15);

        gsap.to(svg.querySelector('[data-spin]'), {
          rotate: 8,
          svgOrigin: '200 200',
          duration: 6,
          ease: 'sine.inOut',
          yoyo: true,
          repeat: -1,
        });
      }

      if (!eyes) return;
      const pupils = Array.from(svg.querySelectorAll<SVGCircleElement>('[data-pupil]'));
      const lids = svg.querySelectorAll('[data-lid]');

      if (!calm) {
        gsap.to(lids, {
          scaleY: 0.08,
          transformOrigin: '50% 50%',
          duration: 0.09,
          yoyo: true,
          repeat: 1,
          repeatDelay: 0.04,
          ease: 'power1.inOut',
          delay: 2,
          onComplete: function blink(this: gsap.core.Tween) {
            this.delay(2 + Math.random() * 3).restart(true);
          },
        });
      }

      if (!finePointer() || calm) return;
      const move = (e: PointerEvent) => {
        const box = svg.getBoundingClientRect();
        const scale = box.width / 400;
        pupils.forEach((p, i) => {
          const ex = box.left + EYES[i].x * scale;
          const ey = box.top + EYES[i].y * scale;
          const a = Math.atan2(e.clientY - ey, e.clientX - ex);
          const d = Math.min(9, Math.hypot(e.clientX - ex, e.clientY - ey) / 30);
          gsap.to(p, { x: Math.cos(a) * d, y: Math.sin(a) * d, duration: 0.4, ease: 'power3.out' });
        });
      };
      window.addEventListener('pointermove', move);
      return () => window.removeEventListener('pointermove', move);
    },
    { scope: ref }
  );

  return (
    <svg ref={ref} viewBox="0 0 400 400" className={className} style={style} aria-hidden="true" focusable="false">
      <g data-spin>
        {BONDS.map(([a, b], i) => (
          <line
            key={i}
            data-bond
            x1={ATOMS[a].x}
            y1={ATOMS[a].y}
            x2={ATOMS[b].x}
            y2={ATOMS[b].y}
            stroke={stroke}
            strokeWidth={6}
            strokeLinecap="round"
          />
        ))}
        {ATOMS.map((at, i) => (
          <circle
            key={i}
            data-atom
            cx={at.x}
            cy={at.y}
            r={at.r}
            fill={at.c === t.ink ? stroke : at.c}
            stroke={stroke}
            strokeWidth={4}
          />
        ))}
        {eyes ? (
          <g data-atom>
            {EYES.map((e, i) => (
              <g key={i} data-lid>
                <ellipse cx={e.x} cy={e.y} rx={19} ry={22} fill={t.paper} stroke={t.ink} strokeWidth={4} />
                <circle data-pupil cx={e.x} cy={e.y + 2} r={9} fill={t.ink} />
              </g>
            ))}
            <path d="M184 236q16 14 32 0" fill="none" stroke={t.ink} strokeWidth={4} strokeLinecap="round" />
          </g>
        ) : null}
      </g>
    </svg>
  );
}
