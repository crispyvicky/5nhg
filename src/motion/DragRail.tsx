'use client';

import { createElement, useEffect, useRef, type CSSProperties, type ReactNode } from 'react';
import { gsap, reducedMotion } from './gsap';

type Props = {
  as?: 'ul' | 'ol' | 'div';
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  label: string;
  /** Receives 0..1 scroll progress, e.g. for a progress bar. */
  onProgress?: (p: number) => void;
};

/**
 * Native horizontal scroller (touch, trackpad, keyboard all work) with
 * mouse drag-to-throw and inertia layered on top.
 */
export default function DragRail({ as = 'ul', children, className, style, label, onProgress }: Props) {
  const ref = useRef<HTMLElement>(null);
  const progress = useRef(onProgress);
  progress.current = onProgress;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let down = false;
    let moved = false;
    let startX = 0;
    let startLeft = 0;
    let lastX = 0;
    let lastT = 0;
    let v = 0;

    const report = () => {
      const max = el.scrollWidth - el.clientWidth;
      progress.current?.(max > 0 ? el.scrollLeft / max : 0);
    };
    const onDown = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' || e.button !== 0) return;
      down = true;
      moved = false;
      startX = lastX = e.clientX;
      startLeft = el.scrollLeft;
      lastT = performance.now();
      v = 0;
      gsap.killTweensOf(el);
    };
    const onMove = (e: PointerEvent) => {
      if (!down) return;
      const dx = e.clientX - startX;
      if (Math.abs(dx) > 4) {
        moved = true;
        el.dataset.dragging = 'true';
      }
      el.scrollLeft = startLeft - dx;
      const now = performance.now();
      v = (e.clientX - lastX) / Math.max(1, now - lastT);
      lastX = e.clientX;
      lastT = now;
    };
    const onUp = () => {
      if (!down) return;
      down = false;
      delete el.dataset.dragging;
      if (!reducedMotion() && Math.abs(v) > 0.05) {
        gsap.to(el, { scrollLeft: el.scrollLeft - v * 420, duration: 1.1, ease: 'expo.out' });
      }
    };
    const onClick = (e: MouseEvent) => {
      if (moved) {
        e.preventDefault();
        e.stopPropagation();
        moved = false;
      }
    };

    el.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    el.addEventListener('click', onClick, true);
    el.addEventListener('scroll', report, { passive: true });
    report();
    return () => {
      el.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      el.removeEventListener('click', onClick, true);
      el.removeEventListener('scroll', report);
    };
  }, []);

  return createElement(
    as,
    {
      ref,
      className,
      'aria-label': label,
      tabIndex: 0,
      'data-lenis-prevent-horizontal': '',
      style: {
        display: 'flex',
        overflowX: 'auto',
        overscrollBehaviorX: 'contain',
        scrollbarWidth: 'none',
        cursor: 'grab',
        userSelect: 'none',
        ...style,
      },
    },
    children
  );
}
