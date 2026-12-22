'use client';

import { createElement, useRef, type ReactNode } from 'react';
import { gsap, reducedMotion, SplitText, useGSAP } from './gsap';

type Props = {
  as?: 'p' | 'h2' | 'h3' | 'blockquote' | 'div';
  children: ReactNode;
  className?: string;
  id?: string;
  /** Opacity of words before they are "lit". */
  dim?: number;
};

/** Words brighten one by one as the paragraph scrolls through the viewport. */
export default function ScrubText({ as = 'p', children, className, id, dim = 0.18 }: Props) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el || reducedMotion()) return;
      const split = SplitText.create(el, {
        type: 'words',
        autoSplit: true,
        onSplit(self) {
          return gsap.fromTo(
            self.words,
            { opacity: dim },
            {
              opacity: 1,
              ease: 'none',
              stagger: 0.1,
              scrollTrigger: { trigger: el, start: 'top 80%', end: 'bottom 45%', scrub: true },
            }
          );
        },
      });
      return () => split.revert();
    },
    { scope: ref }
  );

  return createElement(as, { ref, className, id }, children);
}
