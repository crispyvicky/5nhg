'use client';

import { useRef } from 'react';
import { gsap, reducedMotion, useGSAP } from './gsap';

type Props = {
  value: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
  className?: string;
};

/** Counts up to `value` when scrolled into view; the final value is exposed to screen readers. */
export default function Counter({ value, suffix = '', prefix = '', duration = 2.2, className }: Props) {
  const ref = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el || reducedMotion()) return;
      const state = { n: 0 };
      el.textContent = `${prefix}0${suffix}`;
      gsap.to(state, {
        n: value,
        duration,
        ease: 'expo.out',
        scrollTrigger: { trigger: el, start: 'top 90%', once: true },
        onUpdate: () => {
          el.textContent = `${prefix}${Math.round(state.n)}${suffix}`;
        },
      });
    },
    { scope: ref }
  );

  return (
    <span className={className}>
      <span ref={ref} aria-hidden="true">
        {prefix}
        {value}
        {suffix}
      </span>
      <span className="sr-only">
        {prefix}
        {value}
        {suffix}
      </span>
    </span>
  );
}
