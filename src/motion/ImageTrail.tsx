'use client';

import Image from 'next/image';
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import type { Img } from '@/content/images';
import { finePointer, gsap, reducedMotion } from './gsap';

type Props = {
  images: Img[];
  /** Pixels of pointer travel between spawned images. */
  threshold?: number;
  width?: number;
  height?: number;
  className?: string;
  style?: CSSProperties;
};

/**
 * Decorative pointer trail: images pop in along the cursor path inside the
 * parent and fall away. Fine pointers only; render inside a positioned parent.
 */
export default function ImageTrail({ images, threshold = 90, width = 200, height = 250, className, style }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => setEnabled(finePointer() && !reducedMotion()), []);

  useEffect(() => {
    const el = root.current;
    const host = el?.parentElement;
    if (!enabled || !el || !host) return;
    const items = Array.from(el.children) as HTMLElement[];
    let idx = 0;
    let z = 1;
    let last = { x: 0, y: 0 };
    const move = (e: PointerEvent) => {
      const r = host.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      if (Math.hypot(x - last.x, y - last.y) < threshold) return;
      const dx = x - last.x;
      last = { x, y };
      const item = items[idx % items.length];
      idx += 1;
      gsap.killTweensOf(item);
      gsap.set(item, { x: x - width / 2, y: y - height / 2, zIndex: (z += 1), opacity: 1, scale: 0.6, rotate: gsap.utils.clamp(-14, 14, dx * 0.15) });
      gsap
        .timeline()
        .to(item, { scale: 1, duration: 0.45, ease: 'expo.out' })
        .to(item, { y: `+=${height * 0.45}`, scale: 0.7, opacity: 0, duration: 0.9, ease: 'power3.in' }, 0.45);
    };
    host.addEventListener('pointermove', move);
    return () => host.removeEventListener('pointermove', move);
  }, [enabled, threshold, width, height]);

  if (!enabled) return null;

  return (
    <div
      ref={root}
      aria-hidden="true"
      className={className}
      style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none', ...style }}
    >
      {images.map((img, i) => (
        <div
          key={i}
          style={{ position: 'absolute', top: 0, left: 0, width, height, opacity: 0, borderRadius: 14, overflow: 'hidden' }}
        >
          <Image src={img.src} alt="" fill sizes={`${width}px`} style={{ objectFit: 'cover' }} />
        </div>
      ))}
    </div>
  );
}
