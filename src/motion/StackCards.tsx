'use client';

import { createElement, useRef, type CSSProperties, type ReactNode } from 'react';
import { gsap, reducedMotion, useGSAP } from './gsap';

type Props = {
  as?: 'div' | 'ol' | 'ul';
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  /** Scale step applied to each card buried under the next one. */
  depth?: number;
};

/**
 * Scroll-stacked cards. Children must be `position: sticky` (set in the
 * version's CSS); as each next card slides over, the buried one recedes.
 */
export default function StackCards({ as = 'div', children, className, style, depth = 0.05 }: Props) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el || reducedMotion()) return;
      const cards = Array.from(el.children) as HTMLElement[];
      cards.forEach((card, i) => {
        const next = cards[i + 1];
        if (!next) return;
        const remaining = cards.length - 1 - i;
        gsap.to(card, {
          scale: 1 - depth * Math.min(remaining, 3),
          filter: 'brightness(0.82)',
          ease: 'none',
          scrollTrigger: {
            trigger: next,
            start: 'top bottom',
            end: () => `top ${parseFloat(getComputedStyle(next).top) || 0}px`,
            scrub: true,
            invalidateOnRefresh: true,
          },
        });
      });
    },
    { scope: ref }
  );

  return createElement(as, { ref, className, style }, children);
}
