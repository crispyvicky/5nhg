'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import Lenis from 'lenis';
import { gsap, reducedMotion, ScrollTrigger } from './gsap';

type Listener = (lenis: Lenis) => void;

let instance: Lenis | null = null;
const listeners = new Set<Listener>();

export const getLenis = () => instance;

/** Subscribe to every Lenis scroll frame (velocity, progress, direction). */
export function useLenis(callback: Listener) {
  const ref = useRef(callback);
  ref.current = callback;
  useEffect(() => {
    const fn: Listener = (l) => ref.current(l);
    listeners.add(fn);
    return () => {
      listeners.delete(fn);
    };
  }, []);
}

const easings = {
  expo: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  quart: (t: number) => 1 - Math.pow(1 - t, 4),
};

export type SmoothScrollProps = {
  /** Interpolation per frame; ignored when `duration` is set. */
  lerp?: number;
  /** Fixed-duration wheel animation (seconds) with the chosen easing. */
  duration?: number;
  easing?: keyof typeof easings;
  wheelMultiplier?: number;
  /** Header height for in-page anchor jumps. */
  anchorOffset?: number;
};

export default function SmoothScroll({
  lerp = 0.09,
  duration,
  easing = 'expo',
  wheelMultiplier = 1,
  anchorOffset = 88,
}: SmoothScrollProps) {
  const pathname = usePathname();

  useEffect(() => {
    if (reducedMotion()) return;

    const lenis = new Lenis({
      autoRaf: false,
      smoothWheel: true,
      syncTouch: false,
      wheelMultiplier,
      touchMultiplier: 1,
      allowNestedScroll: true,
      anchors: { offset: -anchorOffset },
      ...(duration ? { duration, easing: easings[easing] } : { lerp }),
    });
    instance = lenis;

    const onScroll = (l: Lenis) => {
      ScrollTrigger.update();
      listeners.forEach((fn) => fn(l));
    };
    lenis.on('scroll', onScroll);

    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      gsap.ticker.lagSmoothing(500, 33);
      lenis.destroy();
      instance = null;
    };
  }, [lerp, duration, easing, wheelMultiplier, anchorOffset]);

  useEffect(() => {
    if (!window.location.hash) instance?.scrollTo(0, { immediate: true, force: true });
    const id = window.setTimeout(() => ScrollTrigger.refresh(), 120);
    return () => window.clearTimeout(id);
  }, [pathname]);

  return null;
}
