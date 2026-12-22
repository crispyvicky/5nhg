'use client';

import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react';
import type { Img } from '@/content/images';
import { versionHref } from '@/content/site';
import { getLenis } from '@/motion/SmoothScroll';
import type { VersionId } from './meta';

/** Cover-fit responsive image with a blur-up placeholder. */
export function Photo({
  img,
  sizes = '100vw',
  priority,
  className,
  style,
  decorative,
}: {
  img: Img;
  sizes?: string;
  priority?: boolean;
  className?: string;
  style?: CSSProperties;
  decorative?: boolean;
}) {
  return (
    <Image
      src={img.src}
      alt={decorative ? '' : img.alt}
      fill
      sizes={sizes}
      priority={priority}
      placeholder="blur"
      quality={90}
      className={className}
      style={{ objectFit: 'cover', ...style }}
    />
  );
}

export function useVersionLinks(version: VersionId) {
  const pathname = usePathname();
  const href = useCallback((path = '') => versionHref(version, path), [version]);
  const isActive = useCallback(
    (path: string) => {
      const target = versionHref(version, path);
      return pathname === target || pathname.startsWith(`${target}/`);
    },
    [pathname, version]
  );
  return { href, isActive, pathname };
}

/**
 * Overlay menu state: closes on route change and Escape, pauses smooth
 * scrolling while open, and returns focus to the toggle when closed.
 */
export function useMenu() {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement | null>(null);
  const pathname = usePathname();

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const lenis = getLenis();
    if (open) {
      lenis?.stop();
      document.documentElement.style.overflow = 'hidden';
      const first = panelRef.current?.querySelector<HTMLElement>('a, button');
      first?.focus();
    } else {
      lenis?.start();
      document.documentElement.style.overflow = '';
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  useEffect(
    () => () => {
      getLenis()?.start();
      document.documentElement.style.overflow = '';
    },
    []
  );

  return { open, setOpen, toggle: () => setOpen((o) => !o), toggleRef, panelRef };
}

/** Live local time for an IANA zone; renders nothing on the server to avoid mismatches. */
export function LocalTime({ tz, className }: { tz: string; className?: string }) {
  const [now, setNow] = useState<string | null>(null);
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: tz });
    const tick = () => setNow(fmt.format(new Date()));
    tick();
    const id = window.setInterval(tick, 30_000);
    return () => window.clearInterval(id);
  }, [tz]);
  return (
    <time className={className} suppressHydrationWarning>
      {now ?? '--:--'}
    </time>
  );
}

/** Cover for posts uploaded through the admin (local /uploads paths). */
export function PostCover({ src, sizes, priority }: { src: string; sizes: string; priority?: boolean }) {
  return <Image src={src} alt="" fill sizes={sizes} priority={priority} style={{ objectFit: 'cover' }} />;
}
