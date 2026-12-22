'use client';

import { useRef, type ReactNode } from 'react';
import { getLenis } from './SmoothScroll';
import { gsap, reducedMotion, useGSAP } from './gsap';

type Props = {
  children: ReactNode;
  className?: string;
  trackClassName?: string;
  /** Called with 0..1 progress, e.g. to drive a progress bar. */
  onProgress?: (p: number) => void;
  label?: string;
};

/**
 * Pins the section and translates its track horizontally while scrolling.
 * On narrow screens or reduced motion the track becomes a native, swipeable row.
 * Keyboard focus inside the pinned track scrolls the page to reveal the item.
 */
export default function HorizontalScroll({ children, className, trackClassName, onProgress, label }: Props) {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!section.current || !track.current) return;
      const mm = gsap.matchMedia();
      mm.add('(min-width: 900px)', () => {
        if (reducedMotion()) return;
        const el = track.current!;
        const sec = section.current!;
        const distance = () => Math.max(0, el.scrollWidth - window.innerWidth);
        gsap.set(sec, { overflowX: 'hidden' });
        const tween = gsap.to(el, {
          x: () => -distance(),
          ease: 'none',
          scrollTrigger: {
            trigger: sec,
            start: 'top top',
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => onProgress?.(self.progress),
          },
        });

        const onFocus = (e: FocusEvent) => {
          const st = tween.scrollTrigger;
          if (!st) return;
          let node: HTMLElement | null = e.target as HTMLElement;
          while (node && node.parentElement !== el) node = node.parentElement;
          if (!node) return;
          const p = gsap.utils.clamp(0, 1, (node.offsetLeft - window.innerWidth * 0.1) / (distance() || 1));
          const y = st.start + (st.end - st.start) * p;
          sec.scrollLeft = 0;
          const lenis = getLenis();
          if (lenis) lenis.scrollTo(y, { immediate: true });
          else window.scrollTo(0, y);
        };
        el.addEventListener('focusin', onFocus);
        return () => el.removeEventListener('focusin', onFocus);
      });
      return () => mm.revert();
    },
    { scope: section }
  );

  return (
    <section ref={section} className={className} aria-label={label} style={{ overflowX: 'auto', overflowY: 'hidden' }}>
      <div
        ref={track}
        className={trackClassName}
        style={{ display: 'flex', width: 'max-content', willChange: 'transform' }}
      >
        {children}
      </div>
    </section>
  );
}
