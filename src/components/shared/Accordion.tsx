'use client';

import { useId, useRef, useState } from 'react';
import { gsap, reducedMotion } from '@/motion/gsap';

type Item = { q: string; a: string };

type Props = {
  items: Item[];
  className?: string;
  headingLevel?: 'h3' | 'h4';
  /** Rendered before each question, e.g. an index number. */
  renderIndex?: (i: number) => React.ReactNode;
};

/**
 * Accessible disclosure list (WAI-ARIA accordion pattern). Unstyled: versions
 * target `[data-item]`, `[data-trigger]`, `[data-icon]` and `[data-panel]`.
 */
export default function Accordion({ items, className, headingLevel = 'h3', renderIndex }: Props) {
  const uid = useId().replace(/:/g, '');
  const [open, setOpen] = useState<number | null>(0);
  const initial = useRef<number | null>(0);
  const panels = useRef<(HTMLDivElement | null)[]>([]);
  const Heading = headingLevel;

  const toggle = (i: number) => {
    const next = open === i ? null : i;
    const calm = reducedMotion();
    if (open !== null && panels.current[open]) {
      const el = panels.current[open]!;
      gsap.to(el, {
        height: 0,
        duration: calm ? 0 : 0.5,
        ease: 'expo.out',
        overwrite: true,
        onComplete: () => gsap.set(el, { visibility: 'hidden' }),
      });
    }
    if (next !== null && panels.current[next]) {
      const el = panels.current[next]!;
      gsap.set(el, { visibility: 'visible' });
      gsap.fromTo(el, { height: 0 }, { height: 'auto', duration: calm ? 0 : 0.7, ease: 'expo.out', overwrite: true });
    }
    setOpen(next);
  };

  return (
    <div className={className}>
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={item.q} data-item data-open={isOpen ? 'true' : 'false'}>
            <Heading>
              <button
                type="button"
                id={`${uid}-t${i}`}
                aria-expanded={isOpen}
                aria-controls={`${uid}-p${i}`}
                data-trigger
                onClick={() => toggle(i)}
              >
                {renderIndex ? renderIndex(i) : null}
                <span data-question>{item.q}</span>
                <span data-icon aria-hidden="true" />
              </button>
            </Heading>
            <div
              id={`${uid}-p${i}`}
              role="region"
              aria-labelledby={`${uid}-t${i}`}
              data-panel
              ref={(n) => {
                panels.current[i] = n;
              }}
              style={{
                height: initial.current === i ? 'auto' : 0,
                visibility: initial.current === i ? 'visible' : 'hidden',
                overflow: 'hidden',
              }}
            >
              <p>{item.a}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
