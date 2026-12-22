'use client';

import { useRef, type CSSProperties, type ReactNode } from 'react';
import { gsap, reducedMotion, ScrollTrigger, useGSAP } from './gsap';

type Props = {
  children: ReactNode;
  /** Seconds for one full loop. */
  duration?: number;
  reverse?: boolean;
  /** Speed up / flip with scroll velocity. */
  scrollReactive?: boolean;
  className?: string;
  style?: CSSProperties;
  label?: string;
};

/** Infinite GSAP ticker. Duplicates are hidden from assistive tech. */
export default function Marquee({
  children,
  duration = 30,
  reverse = false,
  scrollReactive = true,
  className,
  style,
  label,
}: Props) {
  const root = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!track.current || reducedMotion()) return;
      const tween = gsap.fromTo(
        track.current,
        { xPercent: reverse ? -50 : 0 },
        { xPercent: reverse ? 0 : -50, duration, ease: 'none', repeat: -1 }
      );

      let st: ScrollTrigger | undefined;
      if (scrollReactive) {
        st = ScrollTrigger.create({
          trigger: root.current,
          start: 'top bottom',
          end: 'bottom top',
          onUpdate: (self) => {
            const boost = gsap.utils.clamp(1, 6, Math.abs(self.getVelocity()) / 250);
            gsap.to(tween, { timeScale: boost, duration: 0.25, overwrite: true });
            gsap.to(tween, { timeScale: 1, duration: 1.4, delay: 0.25 });
          },
        });
      }

      const el = root.current;
      const pause = () => gsap.to(tween, { timeScale: 0.15, duration: 0.6 });
      const play = () => gsap.to(tween, { timeScale: 1, duration: 0.6 });
      el?.addEventListener('pointerenter', pause);
      el?.addEventListener('pointerleave', play);
      return () => {
        st?.kill();
        el?.removeEventListener('pointerenter', pause);
        el?.removeEventListener('pointerleave', play);
      };
    },
    { scope: root }
  );

  return (
    <div
      ref={root}
      className={className}
      style={{ overflow: 'hidden', whiteSpace: 'nowrap', ...style }}
      role={label ? 'marquee' : undefined}
      aria-label={label}
    >
      <div ref={track} style={{ display: 'inline-flex', width: 'max-content', willChange: 'transform' }}>
        <div style={{ display: 'inline-flex', flexShrink: 0 }}>{children}</div>
        <div style={{ display: 'inline-flex', flexShrink: 0 }} aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  );
}
