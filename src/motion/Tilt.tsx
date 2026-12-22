'use client';

import { useRef, type CSSProperties, type ReactNode } from 'react';
import { finePointer, gsap, reducedMotion, useGSAP } from './gsap';

type Props = {
  children: ReactNode;
  max?: number;
  className?: string;
  style?: CSSProperties;
  as?: 'div' | 'article' | 'li';
};

/**
 * 3D tilt card that also exposes `--mx` / `--my` (0-100%) so styles can paint
 * a spotlight that follows the pointer.
 */
export default function Tilt({ children, max = 8, className, style, as: Tag = 'div' }: Props) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el || !finePointer()) return;
      const calm = reducedMotion();
      const rx = gsap.quickTo(el, 'rotationX', { duration: 0.6, ease: 'power3.out' });
      const ry = gsap.quickTo(el, 'rotationY', { duration: 0.6, ease: 'power3.out' });
      gsap.set(el, { transformPerspective: 1000 });
      const move = (e: PointerEvent) => {
        const r = el.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        el.style.setProperty('--mx', `${px * 100}%`);
        el.style.setProperty('--my', `${py * 100}%`);
        if (calm) return;
        ry((px - 0.5) * max * 2);
        rx((0.5 - py) * max * 2);
      };
      const leave = () => {
        rx(0);
        ry(0);
      };
      el.addEventListener('pointermove', move);
      el.addEventListener('pointerleave', leave);
      return () => {
        el.removeEventListener('pointermove', move);
        el.removeEventListener('pointerleave', leave);
      };
    },
    { scope: ref }
  );

  const Comp = Tag as 'div';
  return (
    <Comp ref={ref as React.RefObject<HTMLDivElement>} className={className} style={style}>
      {children}
    </Comp>
  );
}
