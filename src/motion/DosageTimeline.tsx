'use client';

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { gsap, reducedMotion, ScrollTrigger, useGSAP } from './gsap';

type Step = { step: string; title: string; text: string };

type Props = {
  steps: Step[];
  className?: string;
  style?: CSSProperties;
  /** Colours of the faint track, the drawn line and the capsule halves. */
  track?: string;
  line?: string;
  capsule?: [string, string];
  headingLevel?: 'h3' | 'h4';
};

const W = 120;

/** Builds a vertical sine path through the full height of the column. */
const buildPath = (h: number) => {
  const amp = 34;
  const turns = Math.max(2, Math.round(h / 260));
  const seg = h / turns;
  let d = `M${W / 2},0`;
  for (let i = 0; i < turns; i += 1) {
    const y0 = i * seg;
    const dir = i % 2 === 0 ? 1 : -1;
    d += ` C${W / 2 + amp * dir},${y0 + seg * 0.33} ${W / 2 + amp * dir},${y0 + seg * 0.66} ${W / 2},${y0 + seg}`;
  }
  return d;
};

/**
 * "From molecule to market" process: a capsule travels down a hand-drawn
 * path (MotionPath + DrawSVG) and each step lights up as it is reached.
 * Structure stays a plain ordered list for assistive tech.
 */
export default function DosageTimeline({
  steps,
  className,
  style,
  track = 'rgba(0,0,0,0.12)',
  line = '#F05A22',
  capsule = ['#F05A22', '#FFFFFF'],
  headingLevel = 'h3',
}: Props) {
  const root = useRef<HTMLDivElement>(null);
  const [h, setH] = useState(0);
  const H = headingLevel;

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setH(el.offsetHeight));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useGSAP(
    () => {
      const el = root.current;
      if (!el || !h) return;
      const items = el.querySelectorAll<HTMLElement>('[data-step]');
      if (reducedMotion()) {
        items.forEach((i) => (i.dataset.on = 'true'));
        return;
      }
      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: { trigger: el, start: 'top 70%', end: 'bottom 60%', scrub: 0.8 },
      });
      tl.fromTo('[data-draw]', { drawSVG: '0%' }, { drawSVG: '100%' }, 0).to(
        '[data-capsule]',
        { motionPath: { path: '[data-route]', align: '[data-route]', alignOrigin: [0.5, 0.5], autoRotate: 90 } },
        0
      );
      items.forEach((item) =>
        ScrollTrigger.create({
          trigger: item,
          start: 'top 62%',
          onEnter: () => (item.dataset.on = 'true'),
          onLeaveBack: () => (item.dataset.on = 'false'),
        })
      );
    },
    { scope: root, dependencies: [h], revertOnUpdate: true }
  );

  const d = h ? buildPath(h) : '';

  return (
    <div ref={root} className={className} style={{ position: 'relative', ...style }}>
      <svg
        aria-hidden="true"
        width={W}
        height={h || 1}
        viewBox={`0 0 ${W} ${h || 1}`}
        style={{ position: 'absolute', top: 0, left: 0, overflow: 'visible', pointerEvents: 'none' }}
      >
        {d ? (
          <>
            <path d={d} fill="none" stroke={track} strokeWidth={2} strokeDasharray="2 8" strokeLinecap="round" />
            <path data-route d={d} fill="none" stroke="none" />
            <path data-draw d={d} fill="none" stroke={line} strokeWidth={2.5} strokeLinecap="round" />
            <g data-capsule>
              <g transform="translate(-11 -24)">
                <rect x="0" y="0" width="22" height="48" rx="11" fill={capsule[1]} stroke={line} strokeWidth="1.5" />
                <path d="M0 24 V11 a11 11 0 0 1 22 0 V24 Z" fill={capsule[0]} />
                <rect x="5" y="6" width="3" height="12" rx="1.5" fill="#fff" opacity="0.55" />
              </g>
            </g>
          </>
        ) : null}
      </svg>
      <ol style={{ listStyle: 'none', paddingLeft: W + 16, display: 'grid' }}>
        {steps.map((s) => (
          <li key={s.step} data-step data-on="false">
            <span data-step-num>{s.step}</span>
            <H>{s.title}</H>
            <p>{s.text}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
