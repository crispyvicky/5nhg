'use client';

import { useId, useRef, type CSSProperties, type ReactNode } from 'react';
import { useLenis } from './SmoothScroll';
import { gsap, reducedMotion, useGSAP } from './gsap';

type Props = {
  text: string;
  size?: number;
  /** Seconds per revolution at rest. */
  duration?: number;
  className?: string;
  style?: CSSProperties;
  /** Rendered in the centre of the ring, e.g. an arrow or the logo mark. */
  children?: ReactNode;
};

/** Decorative rotating ring of text that spins faster with scroll velocity. */
export default function CircularText({ text, size = 160, duration = 18, className, style, children }: Props) {
  const uid = useId().replace(/:/g, '');
  const ring = useRef<SVGSVGElement>(null);
  const tween = useRef<gsap.core.Tween | null>(null);

  useGSAP(() => {
    if (!ring.current || reducedMotion()) return;
    tween.current = gsap.to(ring.current, { rotate: 360, duration, ease: 'none', repeat: -1, transformOrigin: '50% 50%' });
  });

  useLenis((l) => {
    const t = tween.current;
    if (!t) return;
    const boost = gsap.utils.clamp(-6, 6, l.velocity / 8);
    gsap.to(t, { timeScale: 1 + Math.abs(boost), duration: 0.2, overwrite: true });
    gsap.to(t, { timeScale: 1, duration: 1.2, delay: 0.2 });
  });

  const r = 50 - 8;
  return (
    <span
      aria-hidden="true"
      className={className}
      style={{ position: 'relative', display: 'inline-grid', placeItems: 'center', width: size, height: size, ...style }}
    >
      <svg ref={ring} viewBox="0 0 100 100" width={size} height={size} style={{ position: 'absolute', inset: 0, overflow: 'visible' }}>
        <defs>
          <path id={`${uid}c`} d={`M50,50 m-${r},0 a${r},${r} 0 1,1 ${r * 2},0 a${r},${r} 0 1,1 -${r * 2},0`} />
        </defs>
        <text style={{ fontSize: 8.6, letterSpacing: '0.18em', textTransform: 'uppercase', fill: 'currentColor' }}>
          <textPath href={`#${uid}c`} textLength={2 * Math.PI * r - 2} lengthAdjust="spacing">
            {text}
          </textPath>
        </text>
      </svg>
      {children}
    </span>
  );
}
