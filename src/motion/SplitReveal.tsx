'use client';

import { createElement, useRef, type CSSProperties, type ReactNode } from 'react';
import { gsap, reducedMotion, SplitText, useGSAP } from './gsap';

type Props = {
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'div' | 'span' | 'blockquote';
  children: ReactNode;
  type?: 'lines' | 'words' | 'chars';
  trigger?: 'scroll' | 'load';
  delay?: number;
  stagger?: number;
  duration?: number;
  className?: string;
  id?: string;
  style?: CSSProperties;
};

/**
 * Masked line / word / char reveal powered by GSAP SplitText. Text stays
 * readable to assistive tech (SplitText adds aria-label and hides fragments).
 */
export default function SplitReveal({
  as = 'div',
  children,
  type = 'lines',
  trigger = 'scroll',
  delay = 0,
  stagger,
  duration = 1.25,
  className,
  id,
  style,
}: Props) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      if (reducedMotion()) {
        gsap.set(el, { visibility: 'visible' });
        return;
      }

      const split = SplitText.create(el, {
        type: type === 'chars' ? 'lines,words,chars' : type === 'words' ? 'lines,words' : 'lines',
        mask: 'lines',
        autoSplit: true,
        onSplit(self) {
          gsap.set(el, { visibility: 'visible' });
          const targets = type === 'chars' ? self.chars : type === 'words' ? self.words : self.lines;
          return gsap.from(targets, {
            yPercent: 115,
            rotate: type === 'lines' ? 2 : 0,
            duration,
            delay,
            stagger: stagger ?? (type === 'chars' ? 0.018 : type === 'words' ? 0.045 : 0.11),
            ease: 'expo.out',
            scrollTrigger: trigger === 'scroll' ? { trigger: el, start: 'top 88%', once: true } : undefined,
          });
        },
      });

      return () => split.revert();
    },
    { scope: ref }
  );

  return createElement(as, { ref, className, id, style, 'data-split-reveal': '' }, children);
}
