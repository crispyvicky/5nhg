'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useRef } from 'react';
import styled from 'styled-components';
import { finePointer, gsap, reducedMotion, useGSAP } from '@/motion/gsap';
import { versions, type VersionId } from './meta';

/**
 * Floating dock to jump between the designs while keeping the current
 * sub-page. Number keys switch versions when focus is not in a form field.
 */
export default function VersionSwitcher({ current }: { current: VersionId }) {
  const pathname = usePathname();
  const router = useRouter();
  const dock = useRef<HTMLElement>(null);
  const sub = pathname.replace(/^\/v[1-9]/, '');

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) return;
      const t = e.target as HTMLElement | null;
      if (t && (t.closest('input, textarea, select, [contenteditable="true"]') || t.isContentEditable)) return;
      const n = Number(e.key);
      if (n >= 1 && n <= versions.length) {
        const id = `v${n}`;
        if (id !== current) router.push(`/${id}${sub}`);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [current, router, sub]);

  useGSAP(
    () => {
      const el = dock.current;
      if (!el) return;
      gsap.from(el, { y: 90, opacity: 0, duration: 1.2, delay: 1.2, ease: 'expo.out' });
      if (reducedMotion() || !finePointer()) return;
      const items = Array.from(el.querySelectorAll<HTMLElement>('[data-dock-item]'));
      const setters = items.map((i) => gsap.quickTo(i, 'scale', { duration: 0.35, ease: 'power3.out' }));
      const move = (e: PointerEvent) => {
        items.forEach((item, idx) => {
          const r = item.getBoundingClientRect();
          const d = Math.abs(e.clientX - (r.left + r.width / 2));
          setters[idx](1 + Math.max(0, 1 - d / 120) * 0.38);
        });
      };
      const leave = () => setters.forEach((s) => s(1));
      el.addEventListener('pointermove', move);
      el.addEventListener('pointerleave', leave);
      return () => {
        el.removeEventListener('pointermove', move);
        el.removeEventListener('pointerleave', leave);
      };
    },
    { scope: dock }
  );

  return (
    <Dock ref={dock} aria-label="Website design versions">
      <Label aria-hidden="true">Design</Label>
      <ul>
        {versions.map((v) => {
          const active = v.id === current;
          return (
            <li key={v.id}>
              <Item
                href={`/${v.id}${sub}`}
                data-dock-item
                aria-current={active ? 'page' : undefined}
                aria-label={`Version ${v.number.replace(/^0/, '')}: ${v.name}${active ? ' (current)' : ''}`}
                aria-keyshortcuts={v.number.replace(/^0/, '')}
                style={{ '--sw-bg': v.bg, '--sw-fg': v.fg, '--sw-ac': v.accent } as React.CSSProperties}
                $active={active}
              >
                <span aria-hidden="true">{v.number.replace(/^0/, '')}</span>
                <Tip aria-hidden="true">{v.name}</Tip>
              </Item>
            </li>
          );
        })}
        <li>
          <All href="/" data-dock-item aria-label="Compare all versions">
            <svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true">
              <rect x="2" y="2" width="7" height="7" rx="2" fill="currentColor" />
              <rect x="11" y="2" width="7" height="7" rx="2" fill="currentColor" opacity=".55" />
              <rect x="2" y="11" width="7" height="7" rx="2" fill="currentColor" opacity=".55" />
              <rect x="11" y="11" width="7" height="7" rx="2" fill="currentColor" />
            </svg>
            <Tip aria-hidden="true">All versions</Tip>
          </All>
        </li>
      </ul>
    </Dock>
  );
}

const Dock = styled.nav`
  position: fixed;
  left: 50%;
  bottom: max(14px, env(safe-area-inset-bottom));
  translate: -50% 0;
  z-index: 9000;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 7px 8px 7px 16px;
  border-radius: 999px;
  background: rgba(10, 13, 22, 0.72);
  border: 1px solid rgba(255, 255, 255, 0.14);
  box-shadow: 0 18px 50px rgba(0, 0, 0, 0.35), inset 0 1px 0 rgba(255, 255, 255, 0.08);
  backdrop-filter: blur(18px) saturate(160%);
  -webkit-backdrop-filter: blur(18px) saturate(160%);
  color: #fff;
  font-family: var(--font-sans), system-ui, sans-serif;

  ul {
    display: flex;
    align-items: flex-end;
    gap: 6px;
    list-style: none;
  }

  @media (max-width: 520px) {
    padding: 6px;
    gap: 0;
  }
`;

const Label = styled.span`
  font-family: var(--font-mono), monospace;
  font-size: 0.66rem;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: rgba(255, 255, 255, 0.72);

  @media (max-width: 520px) {
    display: none;
  }
`;

const Tip = styled.span`
  position: absolute;
  bottom: calc(100% + 12px);
  left: 50%;
  translate: -50% 4px;
  padding: 6px 10px;
  border-radius: 8px;
  background: #fff;
  color: #0b1830;
  font-size: 0.72rem;
  font-weight: 600;
  white-space: nowrap;
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.2s, translate 0.25s cubic-bezier(0.22, 1, 0.36, 1);
`;

const Item = styled(Link)<{ $active: boolean }>`
  position: relative;
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  transform-origin: 50% 100%;
  background: linear-gradient(135deg, var(--sw-bg) 0 58%, var(--sw-ac) 58% 100%);
  color: var(--sw-fg);
  font-weight: 700;
  font-size: 0.85rem;
  box-shadow: 0 0 0 ${(p) => (p.$active ? '2px #F5821F' : '1px rgba(255,255,255,.25)')},
    0 6px 16px rgba(0, 0, 0, 0.3);

  span:first-child {
    text-shadow: 0 0 6px var(--sw-bg);
  }

  &:hover ${Tip}, &:focus-visible ${Tip} {
    opacity: 1;
    translate: -50% 0;
  }

  &:focus-visible {
    outline: 3px solid #f5821f;
    outline-offset: 3px;
    border-radius: 50%;
  }

  @media (max-width: 520px) {
    width: 44px;
    height: 44px;
    margin: 0 1px;
  }
`;

const All = styled(Link)`
  position: relative;
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  transform-origin: 50% 100%;
  color: #fff;
  background: rgba(255, 255, 255, 0.1);

  &:hover ${Tip}, &:focus-visible ${Tip} {
    opacity: 1;
    translate: -50% 0;
  }

  @media (max-width: 520px) {
    width: 44px;
    height: 44px;
  }
`;
