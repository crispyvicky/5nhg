'use client';

import { useEffect, useRef, useState } from 'react';
import { finePointer, gsap, reducedMotion } from './gsap';

type Props = {
  variant: 'ring' | 'glow' | 'block';
  color?: string;
};

/**
 * Decorative pointer follower. Only mounts for fine pointers without
 * reduced-motion; native cursor stays visible so nothing is lost.
 */
export default function Cursor({ variant, color = '#F5821F' }: Props) {
  const dot = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    setEnabled(finePointer() && !reducedMotion());
  }, []);

  useEffect(() => {
    const el = dot.current;
    if (!enabled || !el) return;
    const speed = variant === 'glow' ? 0.9 : 0.35;
    const xTo = gsap.quickTo(el, 'x', { duration: speed, ease: 'power3.out' });
    const yTo = gsap.quickTo(el, 'y', { duration: speed, ease: 'power3.out' });
    gsap.set(el, { opacity: 0 });
    let seen = false;
    const move = (e: PointerEvent) => {
      if (!seen) {
        seen = true;
        gsap.set(el, { x: e.clientX, y: e.clientY });
        gsap.to(el, { opacity: 1, duration: 0.3 });
      }
      xTo(e.clientX);
      yTo(e.clientY);
      const interactive = (e.target as HTMLElement | null)?.closest('a, button, [data-cursor]');
      el.dataset.active = interactive ? 'true' : 'false';
    };
    const hide = () => gsap.to(el, { opacity: 0, duration: 0.3 });
    const show = () => gsap.to(el, { opacity: 1, duration: 0.3 });
    window.addEventListener('pointermove', move);
    document.addEventListener('pointerleave', hide);
    document.addEventListener('pointerenter', show);
    return () => {
      window.removeEventListener('pointermove', move);
      document.removeEventListener('pointerleave', hide);
      document.removeEventListener('pointerenter', show);
    };
  }, [enabled, variant]);

  if (!enabled) return null;

  const base: React.CSSProperties = {
    position: 'fixed',
    top: 0,
    left: 0,
    pointerEvents: 'none',
    zIndex: 9998,
    translate: '-50% -50%',
  };

  if (variant === 'glow') {
    return (
      <div
        ref={dot}
        aria-hidden="true"
        style={{
          ...base,
          zIndex: 0,
          width: 640,
          height: 640,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${color}33 0%, ${color}0d 35%, transparent 65%)`,
          mixBlendMode: 'screen',
        }}
      />
    );
  }

  return (
    <div ref={dot} aria-hidden="true" data-cursor-variant={variant} style={base}>
      <style>{`
        [data-cursor-variant='ring'] { width: 14px; height: 14px; border-radius: 50%; background: ${color}; mix-blend-mode: difference; transition: width .35s cubic-bezier(.22,1,.36,1), height .35s cubic-bezier(.22,1,.36,1); }
        [data-cursor-variant='ring'][data-active='true'] { width: 64px; height: 64px; }
        [data-cursor-variant='block'] { width: 18px; height: 18px; background: ${color}; transition: transform .3s, width .3s, height .3s; }
        [data-cursor-variant='block'][data-active='true'] { width: 44px; height: 44px; transform: rotate(45deg); }
      `}</style>
    </div>
  );
}
