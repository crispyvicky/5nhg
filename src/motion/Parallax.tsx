'use client';

import { useRef, type CSSProperties, type ReactNode } from 'react';
import { gsap, reducedMotion, useGSAP } from './gsap';

type Props = {
  children: ReactNode;
  /** Percentage of travel in each direction. */
  speed?: number;
  /** Zoom out from this scale while scrolling through. */
  zoom?: number;
  className?: string;
  style?: CSSProperties;
};

/**
 * Clips its child and drifts it vertically while the frame crosses the
 * viewport. The child should fill the frame (e.g. next/image with `fill`).
 */
export default function Parallax({ children, speed = 10, zoom = 1.18, className, style }: Props) {
  const frame = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!frame.current || !inner.current || reducedMotion()) return;
      gsap.fromTo(
        inner.current,
        { yPercent: -speed, scale: zoom },
        {
          yPercent: speed,
          scale: 1.04,
          ease: 'none',
          scrollTrigger: { trigger: frame.current, start: 'top bottom', end: 'bottom top', scrub: true },
        }
      );
    },
    { scope: frame }
  );

  return (
    <div ref={frame} className={className} style={{ position: 'relative', overflow: 'hidden', ...style }}>
      <div ref={inner} style={{ position: 'absolute', inset: 0, willChange: 'transform' }}>
        {children}
      </div>
    </div>
  );
}
