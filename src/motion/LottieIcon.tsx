'use client';

import { useEffect, useRef } from 'react';
import type { LottieName } from '@/content/site';
import { reducedMotion } from './gsap';

type Tone = 'light' | 'navy' | 'ink' | 'espresso' | 'cobalt' | 'titanium' | 'lilac';
type Data = { op: number } & Record<string, unknown>;
type Player = typeof import('lottie-web/build/player/lottie_light').default;

const cache = new Map<string, Promise<Data>>();
const load = (file: string) => {
  if (!cache.has(file)) cache.set(file, fetch(file).then((r) => r.json()));
  return cache.get(file)!;
};
let player: Promise<Player> | null = null;
const getPlayer = () => (player ??= import('lottie-web/build/player/lottie_light').then((m) => m.default));

type Props = {
  name: LottieName;
  tone?: Tone;
  size?: number;
  className?: string;
};

/**
 * Decorative brand-tinted Lottie icon. Plays once when scrolled into view and
 * replays when its closest `[data-lottie-hover]` ancestor (or itself) is hovered.
 */
export default function LottieIcon({ name, tone = 'navy', size = 56, className }: Props) {
  const wrap = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    let anim: ReturnType<Player['loadAnimation']> | null = null;
    let alive = true;
    const calm = reducedMotion();
    const host = (el.closest('[data-lottie-hover]') as HTMLElement | null) ?? el;
    const replay = () => {
      if (!calm) anim?.goToAndPlay(0, true);
    };

    const io = new IntersectionObserver(
      async ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const [lottie, data] = await Promise.all([getPlayer(), load(`/lottie/${name}-${tone}.json`)]);
        if (!alive) return;
        anim = lottie.loadAnimation({
          container: el,
          renderer: 'svg',
          loop: false,
          autoplay: false,
          animationData: data,
          rendererSettings: { preserveAspectRatio: 'xMidYMid meet' },
        });
        if (calm) anim.goToAndStop(data.op - 1, true);
        else anim.play();
      },
      { rootMargin: '0px 0px -10% 0px' }
    );
    io.observe(el);
    host.addEventListener('pointerenter', replay);
    host.addEventListener('focusin', replay);

    return () => {
      alive = false;
      io.disconnect();
      host.removeEventListener('pointerenter', replay);
      host.removeEventListener('focusin', replay);
      anim?.destroy();
    };
  }, [name, tone]);

  return (
    <span
      ref={wrap}
      aria-hidden="true"
      className={className}
      style={{ display: 'inline-block', width: size, height: size, flexShrink: 0 }}
    />
  );
}
