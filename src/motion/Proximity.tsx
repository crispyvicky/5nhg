'use client';

import { createElement, useEffect, useRef, type CSSProperties } from 'react';
import { finePointer, reducedMotion } from './gsap';

type Axis = { tag: string; from: number; to: number };

type Props = {
  as?: 'h1' | 'h2' | 'p' | 'span' | 'div';
  text: string;
  /** Variable-font axes interpolated from rest (`from`) to nearest (`to`). */
  axes: Axis[];
  /** Influence radius in px. */
  radius?: number;
  className?: string;
  style?: CSSProperties;
  id?: string;
};

/**
 * Variable-font "text pressure": letters near the pointer swell along the
 * given axes. Screen readers get the plain string.
 */
export default function Proximity({ as = 'span', text, axes, radius = 260, className, style, id }: Props) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !finePointer() || reducedMotion()) return;
    const chars = Array.from(el.querySelectorAll<HTMLElement>('[data-ch]'));
    const rest = axes.map((a) => `'${a.tag}' ${a.from}`).join(', ');
    let px = -9999;
    let py = -9999;
    let raf = 0;
    let visible = false;

    const paint = () => {
      raf = 0;
      chars.forEach((c) => {
        const r = c.getBoundingClientRect();
        const d = Math.hypot(px - (r.left + r.width / 2), py - (r.top + r.height / 2));
        const k = Math.max(0, 1 - d / radius);
        const ease = k * k * (3 - 2 * k);
        c.style.fontVariationSettings = ease
          ? axes.map((a) => `'${a.tag}' ${(a.from + (a.to - a.from) * ease).toFixed(1)}`).join(', ')
          : rest;
      });
    };
    const move = (e: PointerEvent) => {
      px = e.clientX;
      py = e.clientY;
      if (visible && !raf) raf = requestAnimationFrame(paint);
    };
    const io = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting));
    io.observe(el);
    window.addEventListener('pointermove', move, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener('pointermove', move);
      cancelAnimationFrame(raf);
    };
  }, [axes, radius]);

  return createElement(
    as,
    { ref, className, style, id },
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {Array.from(text).map((ch, i) => (
          <span
            key={i}
            data-ch
            style={{ display: 'inline-block', whiteSpace: 'pre', transition: 'font-variation-settings 0.25s ease-out' }}
          >
            {ch}
          </span>
        ))}
      </span>
    </>
  );
}
