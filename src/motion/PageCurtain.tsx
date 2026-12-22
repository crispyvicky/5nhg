'use client';

import { useRef } from 'react';
import { usePathname } from 'next/navigation';
import LogoMark from '@/components/Brand/LogoMark';
import { getLenis } from './SmoothScroll';
import { gsap, reducedMotion, ScrollTrigger, useIsoLayoutEffect } from './gsap';

type Props = {
  color: string;
  /** 'wipe' slides up, 'blocks' cuts in hard steps, 'iris' scales from the centre. */
  style?: 'wipe' | 'blocks' | 'iris';
};

/** Entrance transition played on every in-version route change. */
export default function PageCurtain({ color, style = 'wipe' }: Props) {
  const pathname = usePathname();
  const ref = useRef<HTMLDivElement>(null);
  const first = useRef(true);

  useIsoLayoutEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    getLenis()?.scrollTo(0, { immediate: true, force: true });
    window.scrollTo(0, 0);
    const el = ref.current;
    if (!el || reducedMotion()) {
      ScrollTrigger.refresh();
      return;
    }

    const mark = el.querySelector('svg');
    const tl = gsap.timeline({ onComplete: () => ScrollTrigger.refresh() });
    tl.set(el, { display: 'grid', clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 });
    tl.fromTo(mark, { scale: 0.6, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.35, ease: 'expo.out' });
    if (style === 'blocks') {
      tl.to(el, { clipPath: 'inset(0% 0% 50% 0%)', duration: 0.12, ease: 'steps(1)' }, '+=0.05')
        .to(el, { clipPath: 'inset(0% 0% 100% 0%)', duration: 0.12, ease: 'steps(1)' });
    } else if (style === 'iris') {
      tl.to(el, { opacity: 0, duration: 0.7, ease: 'power2.inOut' }, '+=0.05');
    } else {
      tl.to(el, { clipPath: 'inset(0% 0% 100% 0%)', duration: 0.9, ease: 'expo.inOut' }, '+=0.05');
    }
    tl.set(el, { display: 'none' });
    return () => {
      tl.kill();
    };
  }, [pathname, style]);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9990,
        display: 'none',
        placeItems: 'center',
        background: color,
        pointerEvents: 'none',
      }}
    >
      <LogoMark size={56} />
    </div>
  );
}
