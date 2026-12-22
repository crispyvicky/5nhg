'use client';

import Link from 'next/link';
import styled, { createGlobalStyle, css } from 'styled-components';

/*
 * Clinical — 80% alabaster and white, 15% obsidian and slate, 5% solar orange.
 * Orange is a fill, never small text on light: #FF5A1F on white is 3.1:1, so
 * orange buttons carry obsidian text (6.2:1) and orange text uses `orangeInk`.
 */
export const t = {
  alabaster: '#F8FAFC',
  white: '#FFFFFF',
  obsidian: '#0B0F17',
  slate: '#475569',
  mist: '#94A3B8',
  orange: '#FF5A1F',
  orangeInk: '#C2410C',
  tint: 'rgba(255, 90, 31, 0.08)',
  line: 'rgba(11, 15, 23, 0.08)',
  lineStrong: 'rgba(11, 15, 23, 0.16)',
  lineDark: 'rgba(248, 250, 252, 0.12)',
  ease: 'cubic-bezier(0.22, 1, 0.36, 1)',
};

export const V6Global = createGlobalStyle`
  @property --v6-beam {
    syntax: '<angle>';
    initial-value: 0deg;
    inherits: false;
  }

  @keyframes v6beam {
    to {
      --v6-beam: 360deg;
    }
  }

  html body {
    background: ${t.alabaster};
    color: ${t.obsidian};
    font-family: var(--font-inter), system-ui, sans-serif;
    --focus-ring: ${t.orangeInk};
  }

  ::selection {
    background: ${t.orange};
    color: ${t.obsidian};
  }
`;

/** Space Grotesk display with clinical tracking. */
export const head = css`
  font-family: var(--font-space), system-ui, sans-serif;
  font-weight: 500;
  letter-spacing: -0.03em;
  line-height: 1;
`;

/** JetBrains Mono for CAS numbers, codes and labels. */
export const mono = css`
  font-family: var(--font-mono), ui-monospace, monospace;
  font-size: 0.75rem;
  font-weight: 500;
  letter-spacing: 0.04em;
  text-transform: uppercase;
`;

/** Frosted panel with a 1px hairline. */
export const glass = css`
  background: rgba(255, 255, 255, 0.72);
  backdrop-filter: blur(20px) saturate(160%);
  -webkit-backdrop-filter: blur(20px) saturate(160%);
  box-shadow: inset 0 0 0 1px ${t.line}, 0 1px 2px rgba(11, 15, 23, 0.04), 0 24px 60px -40px rgba(11, 15, 23, 0.25);
`;

export const Wrap = styled.div`
  width: min(100% - clamp(2rem, 5vw, 4rem), 90rem);
  margin-inline: auto;
`;

type Tone = 'alabaster' | 'white' | 'obsidian';

export const Section = styled.section<{ $tone?: Tone }>`
  position: relative;
  padding-block: clamp(5rem, 10vw, 8rem);
  background: ${(p) => (p.$tone === 'white' ? t.white : p.$tone === 'obsidian' ? t.obsidian : t.alabaster)};
  color: ${(p) => (p.$tone === 'obsidian' ? t.alabaster : t.obsidian)};
  scroll-margin-top: 5rem;
`;

export const Eyebrow = styled.p<{ $dark?: boolean }>`
  ${mono};
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  color: ${(p) => (p.$dark ? t.mist : t.slate)};

  &::before {
    content: '';
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: ${t.orange};
    box-shadow: 0 0 0 4px ${t.tint};
  }
`;

export const H2 = styled.h2`
  ${head};
  font-size: clamp(2.2rem, 4.6vw, 4.2rem);
  max-width: 18ch;
  text-wrap: balance;
`;

export const Lead = styled.p<{ $dark?: boolean }>`
  font-size: clamp(1.02rem, 1.25vw, 1.15rem);
  line-height: 1.65;
  max-width: 38rem;
  color: ${(p) => (p.$dark ? t.mist : t.slate)};
`;

/** Section heading row: title left, lead right. */
export const Head = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1.1fr) minmax(0, 0.9fr);
  gap: 1.5rem 3rem;
  align-items: end;
  margin-bottom: clamp(2.5rem, 5vw, 4rem);

  > div {
    display: grid;
    gap: 1.25rem;
  }

  @media (max-width: 860px) {
    grid-template-columns: minmax(0, 1fr);
  }
`;

const base = css`
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.6rem;
  min-height: 48px;
  padding: 0 1.35rem;
  border-radius: 999px;
  font-weight: 600;
  font-size: 0.95rem;
  white-space: nowrap;
  isolation: isolate;
  transition: transform 0.4s ${t.ease}, background 0.3s, box-shadow 0.3s;

  svg {
    transition: transform 0.4s ${t.ease};
  }

  &:hover svg {
    transform: translateX(3px);
  }

  &:active {
    transform: scale(0.98);
  }
`;

/** A light runs round the edge; the obsidian label keeps 6.2:1 on the orange fill. */
const beam = css`
  &::after {
    content: '';
    position: absolute;
    inset: 0;
    z-index: 1;
    padding: 1.5px;
    border-radius: inherit;
    background: conic-gradient(from var(--v6-beam), transparent 0 72%, rgba(255, 255, 255, 0.95) 82%, transparent 92%);
    -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
    -webkit-mask-composite: xor;
    mask-composite: exclude;
    animation: v6beam 3.6s linear infinite;
    pointer-events: none;
  }

  @media (prefers-reduced-motion: reduce) {
    &::after {
      animation: none;
      opacity: 0;
    }
  }
`;

export const Btn = styled(Link)`
  ${base};
  ${beam};
  background: ${t.orange};
  color: ${t.obsidian};
  box-shadow: 0 10px 30px -12px rgba(255, 90, 31, 0.7);

  &:hover {
    background: #ff6d38;
  }
`;

export const DarkBtn = styled(Link)`
  ${base};
  ${beam};
  background: ${t.obsidian};
  color: ${t.alabaster};

  &::after {
    background: conic-gradient(from var(--v6-beam), transparent 0 72%, ${t.orange} 82%, transparent 92%);
  }

  &:hover {
    background: #1b2130;
  }
`;

export const Ghost = styled(Link)`
  ${base};
  ${glass};

  &:hover {
    box-shadow: inset 0 0 0 1px ${t.lineStrong}, 0 24px 60px -40px rgba(11, 15, 23, 0.35);
  }
`;

export const Arrow = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
    <path d="M1 7h11M7.5 2.5 12 7l-4.5 4.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
  </svg>
);

/** Small status chip; `$live` adds a pulsing dot. */
export const Chip = styled.span<{ $dark?: boolean }>`
  ${mono};
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  min-height: 30px;
  padding: 0 0.75rem;
  border-radius: 999px;
  background: ${(p) => (p.$dark ? 'rgba(248, 250, 252, 0.06)' : t.white)};
  box-shadow: inset 0 0 0 1px ${(p) => (p.$dark ? t.lineDark : t.line)};
  color: ${(p) => (p.$dark ? t.alabaster : t.obsidian)};
  font-size: 0.7rem;
  white-space: nowrap;
`;

export const Dot = styled.span`
  position: relative;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: ${t.orange};

  &::after {
    content: '';
    position: absolute;
    inset: -4px;
    border-radius: 50%;
    border: 1px solid ${t.orange};
    animation: v6ping 2.4s ease-out infinite;
  }

  @keyframes v6ping {
    from {
      opacity: 0.9;
      transform: scale(0.5);
    }
    to {
      opacity: 0;
      transform: scale(1.9);
    }
  }

  @media (prefers-reduced-motion: reduce) {
    &::after {
      animation: none;
    }
  }
`;

export const Frame = styled.div`
  position: relative;
  overflow: hidden;
  border-radius: 24px;
  background: #e2e8f0;
  box-shadow: inset 0 0 0 1px ${t.line};
  isolation: isolate;

  img {
    transition: transform 1.2s ${t.ease};
  }
`;

export const Prose = styled.div`
  font-size: 1.08rem;
  line-height: 1.75;
  color: #334155;

  > * + * {
    margin-top: 1.25em;
  }

  h2,
  h3 {
    ${head};
    margin-top: 2em;
    color: ${t.obsidian};
  }

  h2 {
    font-size: 2.2rem;
  }

  h3 {
    font-size: 1.6rem;
  }

  a {
    color: ${t.orangeInk};
    text-decoration: underline;
    text-underline-offset: 3px;
  }

  ul,
  ol {
    padding-left: 1.3em;
  }

  img {
    height: auto;
    border-radius: 16px;
  }

  blockquote {
    padding: 1.25rem 1.5rem;
    border-left: 2px solid ${t.orange};
    background: ${t.tint};
    border-radius: 0 16px 16px 0;
  }

  code {
    font-family: var(--font-mono), monospace;
    font-size: 0.9em;
  }
`;

export const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

export const interestFor = (category: string) =>
  category === 'API' ? 'APIs' : category === 'Intermediate' ? 'Intermediates' : 'Pharma Pellets';

export const dossierHref = (contactHref: string, name: string, category: string) =>
  `${contactHref}?molecule=${encodeURIComponent(name)}&interest=${encodeURIComponent(interestFor(category))}`;
