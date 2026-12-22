'use client';

import { createElement, useRef, type CSSProperties, type ReactNode } from 'react';
import { gsap, reducedMotion, useGSAP } from './gsap';

type Props = {
  as?: 'div' | 'section' | 'ul' | 'ol' | 'article' | 'header' | 'footer' | 'figure' | 'dl';
  children: ReactNode;
  /** Selector for items to stagger; defaults to direct children. */
  selector?: string;
  y?: number;
  x?: number;
  scale?: number;
  blur?: boolean;
  stagger?: number;
  delay?: number;
  duration?: number;
  start?: string;
  className?: string;
  id?: string;
  style?: CSSProperties;
};

/** Staggered fade/rise of children as the container scrolls into view. */
export default function Reveal({
  as = 'div',
  children,
  selector,
  y = 48,
  x = 0,
  scale = 1,
  blur = false,
  stagger = 0.1,
  delay = 0,
  duration = 1.2,
  start = 'top 85%',
  className,
  id,
  style,
}: Props) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el || reducedMotion()) return;
      const targets = selector ? el.querySelectorAll(selector) : el.children;
      if (!targets.length) return;
      gsap.from(targets, {
        y,
        x,
        scale,
        opacity: 0,
        filter: blur ? 'blur(12px)' : undefined,
        duration,
        delay,
        stagger,
        ease: 'expo.out',
        clearProps: 'filter',
        scrollTrigger: { trigger: el, start, once: true },
      });
    },
    { scope: ref }
  );

  return createElement(as, { ref, className, id, style }, children);
}
