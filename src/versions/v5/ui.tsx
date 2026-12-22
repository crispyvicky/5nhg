'use client';

import Link from 'next/link';
import styled, { createGlobalStyle, css, keyframes } from 'styled-components';

/* Signal — warm cream, lilac and mint surfaces, ink type, one orange signal. Friendly, modern care. */
export const t = {
  cream: '#F6F3EE',
  paper: '#FFFFFF',
  ink: '#0F0F12',
  muted: '#55535C',
  lilac: '#C8B6FF',
  lilacSoft: '#E6DDFF',
  violet: '#5B3FD6',
  mint: '#B8F2D0',
  mintSoft: '#DDF8E8',
  forest: '#0E6B45',
  orange: '#F5821F',
  line: 'rgba(15, 15, 18, 0.12)',
  ease: 'cubic-bezier(0.22, 1, 0.36, 1)',
};

export const V5Global = createGlobalStyle`
  html body {
    background: ${t.cream};
    color: ${t.ink};
    --focus-ring: ${t.violet};
  }

  ::selection {
    background: ${t.lilac};
    color: ${t.ink};
  }
`;

/** Grotesk display at its natural width, kept in sentence case. */
export const grotesk = css`
  font-family: var(--font-grotesk), system-ui, sans-serif;
  font-stretch: 100%;
  font-variation-settings: 'wdth' 100, 'opsz' 96;
  font-weight: 600;
  letter-spacing: -0.025em;
  line-height: 0.95;
`;

/** Small label type; Inter Tight so the page stays on two families. */
export const mono = css`
  font-family: var(--font-sans), system-ui, sans-serif;
  font-size: 0.78rem;
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
`;

export const Wrap = styled.div`
  width: min(100% - clamp(2rem, 5vw, 4rem), 92rem);
  margin-inline: auto;
`;

type Tone = 'cream' | 'paper' | 'ink' | 'lilac' | 'mint';
const bg: Record<Tone, string> = { cream: t.cream, paper: t.paper, ink: t.ink, lilac: t.lilac, mint: t.mint };

/** Page band. `$card` insets it as a rounded panel so the page reads as stacked sheets. */
export const Section = styled.section<{ $tone?: Tone; $card?: boolean }>`
  position: relative;
  padding-block: clamp(5rem, 10vw, 8.5rem);
  background: ${(p) => bg[p.$tone || 'cream']};
  color: ${(p) => (p.$tone === 'ink' ? t.cream : t.ink)};

  ${(p) =>
    p.$card &&
    css`
      margin-inline: clamp(0.5rem, 1.2vw, 1rem);
      border-radius: clamp(28px, 4vw, 48px);
    `}
`;

export const Label = styled.p<{ $on?: 'lilac' | 'mint' | 'paper' | 'ink' }>`
  ${mono};
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  justify-self: start;
  align-self: start;
  padding: 0.5rem 0.9rem;
  border-radius: 999px;
  background: ${(p) => (p.$on === 'mint' ? t.mint : p.$on === 'paper' ? t.paper : p.$on === 'ink' ? t.ink : t.lilac)};
  color: ${(p) => (p.$on === 'ink' ? t.cream : t.ink)};

  &::before {
    content: '';
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: ${t.orange};
  }
`;

export const Display = styled.h2`
  ${grotesk};
  font-size: clamp(2.4rem, 5.6vw, 5.6rem);
`;

/** Highlighter swash behind a word. */
export const Mark = styled.span<{ $c?: 'lilac' | 'mint' | 'orange' }>`
  position: relative;
  z-index: 0;
  white-space: nowrap;
  color: ${t.ink};

  &::before {
    content: '';
    position: absolute;
    z-index: -1;
    left: -0.06em;
    right: -0.06em;
    top: 0.18em;
    bottom: 0.02em;
    border-radius: 0.2em;
    background: ${(p) => (p.$c === 'mint' ? t.mint : p.$c === 'orange' ? t.orange : t.lilac)};
    transform: rotate(-1.5deg);
  }
`;

export const Lead = styled.p`
  font-size: clamp(1.05rem, 1.35vw, 1.25rem);
  line-height: 1.6;
  max-width: 36rem;
  opacity: 0.82;
`;

const pill = css`
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.6rem;
  min-height: 52px;
  padding: 0 1.5rem;
  border-radius: 999px;
  font-weight: 600;
  overflow: hidden;
  isolation: isolate;
  transition: color 0.4s ${t.ease};

  &::before {
    content: '';
    position: absolute;
    z-index: -1;
    left: 50%;
    top: 100%;
    width: 140%;
    aspect-ratio: 1;
    border-radius: 50%;
    transform: translate(-50%, 0) scale(0.2);
    transition: transform 0.6s ${t.ease};
  }

  &:hover::before {
    transform: translate(-50%, -55%) scale(1);
  }

  svg {
    transition: transform 0.4s ${t.ease};
  }

  &:hover svg {
    transform: translateX(3px);
  }
`;

export const Btn = styled(Link)`
  ${pill};
  background: ${t.ink};
  color: ${t.cream};

  &::before {
    background: ${t.lilac};
  }

  &:hover {
    color: ${t.ink};
  }
`;

export const Soft = styled(Link)`
  ${pill};
  box-shadow: inset 0 0 0 1.5px currentColor;

  &::before {
    background: ${t.mint};
  }

  &:hover {
    color: ${t.ink};
  }
`;

export const Arrow = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
    <path d="M1 7h11M7.5 2.5 12 7l-4.5 4.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
);

export const Frame = styled.div`
  position: relative;
  overflow: hidden;
  border-radius: clamp(20px, 2.6vw, 32px);
  background: ${t.lilacSoft};
  isolation: isolate;
`;

const morph = keyframes`
  0%, 100% { border-radius: 58% 42% 55% 45% / 46% 58% 42% 54%; }
  33% { border-radius: 40% 60% 38% 62% / 60% 38% 62% 40%; }
  66% { border-radius: 62% 38% 48% 52% / 38% 55% 45% 62%; }
`;

const drift = keyframes`
  0%, 100% { transform: translate(0, 0) rotate(0deg); }
  50% { transform: translate(4%, -6%) rotate(20deg); }
`;

/** Soft morphing colour blob, purely decorative. */
export const Blob = styled.span<{ $c: string; $size: string }>`
  position: absolute;
  z-index: 0;
  width: ${(p) => p.$size};
  aspect-ratio: 1;
  background: ${(p) => p.$c};
  filter: blur(2px);
  pointer-events: none;
  animation: ${morph} 14s ease-in-out infinite, ${drift} 18s ease-in-out infinite;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
    border-radius: 50%;
  }
`;

export const Prose = styled.div`
  font-size: 1.12rem;
  line-height: 1.75;
  color: #2b2a30;

  > * + * {
    margin-top: 1.25em;
  }

  h2,
  h3 {
    ${grotesk};
    margin-top: 2em;
    color: ${t.ink};
  }

  h2 {
    font-size: 2.6rem;
  }

  h3 {
    font-size: 2rem;
  }

  a {
    color: ${t.violet};
    text-decoration: underline;
    text-underline-offset: 3px;
  }

  ul,
  ol {
    padding-left: 1.3em;
  }

  img {
    height: auto;
    border-radius: 20px;
  }

  blockquote {
    padding: 1.25rem 1.5rem;
    border-radius: 20px;
    background: ${t.lilacSoft};
    font-size: 1.25rem;
  }
`;
