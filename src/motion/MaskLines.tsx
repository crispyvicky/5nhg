'use client';

import { createElement, useRef, type ReactNode } from 'react';
import { gsap, reducedMotion, useGSAP } from './gsap';

type Props = {
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'div';
  /** Each entry renders as one masked line. */
  lines: ReactNode[];
  delay?: number;
  stagger?: number;
  trigger?: 'load' | 'scroll';
  className?: string;
  id?: string;
};

/**
 * Hand-authored line reveal for display titles. Unlike SplitText this keeps
 * each line's markup intact, so gradient-clipped emphasis keeps working.
 */
export default function MaskLines({ as = 'h1', lines, delay = 0.2, stagger = 0.12, trigger = 'load', className, id }: Props) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      gsap.set(el, { visibility: 'visible' });
      if (reducedMotion()) return;
      gsap.from(el.querySelectorAll('[data-line-inner]'), {
        yPercent: 110,
        rotate: 3,
        duration: 1.4,
        delay,
        stagger,
        ease: 'expo.out',
        scrollTrigger: trigger === 'scroll' ? { trigger: el, start: 'top 85%', once: true } : undefined,
      });
    },
    { scope: ref }
  );

  return createElement(
    as,
    { ref, className, id, 'data-split-reveal': '' },
    lines.map((line, i) => (
      <span key={i} style={{ display: 'block', overflow: 'clip', paddingBottom: '0.08em', marginBottom: '-0.08em' }}>
        <span data-line-inner style={{ display: 'inline-block', transformOrigin: '0 100%' }}>
          {line}
        </span>
      </span>
    ))
  );
}
