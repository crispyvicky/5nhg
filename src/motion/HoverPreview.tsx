'use client';

import Image from 'next/image';
import { createElement, useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import type { Img } from '@/content/images';
import { finePointer, gsap, reducedMotion } from './gsap';

type Props = {
  as?: 'ul' | 'ol' | 'div';
  /** One image per row; rows are children carrying `data-preview={index}`. */
  images: Img[];
  children: ReactNode;
  className?: string;
  /** Floating preview size in px. */
  width?: number;
  height?: number;
  radius?: number;
  style?: CSSProperties;
};

/**
 * List where hovering a row floats its image beside the pointer (Ochi /
 * agency-style). Decorative only: rows must carry their own content.
 */
export default function HoverPreview({
  as = 'ul',
  images,
  children,
  className,
  width = 320,
  height = 220,
  radius = 16,
  style,
}: Props) {
  const root = useRef<HTMLElement>(null);
  const float = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [active, setActive] = useState(-1);

  useEffect(() => setEnabled(finePointer() && !reducedMotion()), []);

  useEffect(() => {
    const el = root.current;
    const box = float.current;
    if (!enabled || !el || !box) return;
    const xTo = gsap.quickTo(box, 'x', { duration: 0.55, ease: 'power3.out' });
    const yTo = gsap.quickTo(box, 'y', { duration: 0.55, ease: 'power3.out' });
    const rTo = gsap.quickTo(box, 'rotate', { duration: 0.8, ease: 'power3.out' });
    let lastX = 0;
    const move = (e: PointerEvent) => {
      xTo(e.clientX - width / 2);
      yTo(e.clientY - height / 2);
      rTo(gsap.utils.clamp(-12, 12, (e.clientX - lastX) * 0.6));
      lastX = e.clientX;
      const row = (e.target as HTMLElement).closest<HTMLElement>('[data-preview]');
      setActive(row ? Number(row.dataset.preview) : -1);
    };
    const leave = () => setActive(-1);
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerleave', leave);
    return () => {
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerleave', leave);
    };
  }, [enabled, width, height]);

  useEffect(() => {
    const box = float.current;
    if (!box) return;
    gsap.to(box, {
      scale: active >= 0 ? 1 : 0.4,
      opacity: active >= 0 ? 1 : 0,
      duration: 0.5,
      ease: 'expo.out',
      overwrite: 'auto',
    });
  }, [active]);

  return (
    <>
      {createElement(as, { ref: root, className, style }, children)}
      {enabled ? (
        <div
          ref={float}
          aria-hidden="true"
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width,
            height,
            borderRadius: radius,
            overflow: 'hidden',
            pointerEvents: 'none',
            zIndex: 60,
            opacity: 0,
            transform: 'scale(0.4)',
          }}
        >
          {images.map((img, i) => (
            <div
              key={i}
              style={{
                position: 'absolute',
                inset: 0,
                clipPath: i === active ? 'inset(0% 0% 0% 0%)' : 'inset(100% 0% 0% 0%)',
                transition: 'clip-path 0.6s cubic-bezier(0.22, 1, 0.36, 1)',
              }}
            >
              <Image src={img.src} alt="" fill sizes={`${width}px`} style={{ objectFit: 'cover' }} />
            </div>
          ))}
        </div>
      ) : null}
    </>
  );
}
