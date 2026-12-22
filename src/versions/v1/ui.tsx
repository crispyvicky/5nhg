'use client';

import Link from 'next/link';
import styled, { createGlobalStyle, css } from 'styled-components';

/* Atelier — warm travertine, espresso ink, condensed Archivo, one orange. */
export const t = {
  bg: '#E9E3D8',
  paper: '#F3EFE7',
  sand: '#DCD3C4',
  ink: '#211915',
  muted: '#6A5D52',
  line: 'rgba(33, 25, 21, 0.18)',
  accent: '#F05A22',
  accentInk: '#A9380D',
  ease: 'cubic-bezier(0.22, 1, 0.36, 1)',
};

export const V1Global = createGlobalStyle`
  html body {
    background: ${t.bg};
    color: ${t.ink};
    --focus-ring: #A9380D;
  }

  ::selection {
    background: ${t.ink};
    color: ${t.paper};
  }
`;

/** Condensed display face: Archivo squeezed to its narrowest width. */
export const cond = css`
  font-family: var(--font-condensed), 'Arial Narrow', sans-serif;
  font-stretch: 62%;
  font-variation-settings: 'wdth' 62;
  text-transform: uppercase;
`;

export const Wrap = styled.div`
  width: min(100% - clamp(2rem, 6vw, 5rem), 96rem);
  margin-inline: auto;
`;

export const Section = styled.section<{ $tone?: 'paper' | 'ink' | 'sand' }>`
  position: relative;
  padding-block: clamp(5rem, 11vw, 10rem);
  ${(p) =>
    p.$tone === 'paper'
      ? css`
          background: ${t.paper};
        `
      : p.$tone === 'sand'
      ? css`
          background: ${t.sand};
        `
      : p.$tone === 'ink'
      ? css`
          background: ${t.ink};
          color: ${t.paper};
        `
      : ''}
`;

/** Index label, e.g. "(02) — Portfolio". */
export const Label = styled.p`
  display: inline-flex;
  align-items: center;
  gap: 0.75rem;
  font-family: var(--font-mono), monospace;
  font-size: 0.78rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;

  &::before {
    content: '';
    width: 0.55rem;
    height: 0.55rem;
    border-radius: 50%;
    background: ${t.accent};
  }
`;

export const Display = styled.h2`
  ${cond};
  font-weight: 700;
  font-size: clamp(3.4rem, 10vw, 10rem);
  line-height: 0.86;
  letter-spacing: -0.01em;
`;

export const Serif = styled.em`
  font-family: var(--font-serif), Georgia, serif;
  font-style: italic;
  font-weight: 400;
  text-transform: none;
  letter-spacing: -0.02em;
  font-stretch: 100%;
  font-variation-settings: normal;
`;

export const Lead = styled.p`
  font-size: clamp(1.05rem, 1.35vw, 1.25rem);
  line-height: 1.6;
  color: ${t.muted};
  max-width: 34rem;
`;

const pill = css`
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 0.9rem;
  min-height: 54px;
  padding: 0 0.5rem 0 1.5rem;
  border-radius: 999px;
  font-weight: 600;
  overflow: hidden;
  isolation: isolate;
  transition: color 0.5s ${t.ease};

  &::before {
    content: '';
    position: absolute;
    inset: 0;
    z-index: -1;
    border-radius: inherit;
    transform: translateY(101%);
    transition: transform 0.6s ${t.ease};
  }

  .dot {
    display: grid;
    place-items: center;
    width: 40px;
    height: 40px;
    border-radius: 50%;
    transition: transform 0.6s ${t.ease};
  }

  &:hover::before {
    transform: translateY(0);
  }

  &:hover .dot {
    transform: rotate(-45deg);
  }
`;

export const Btn = styled(Link)`
  ${pill};
  background: ${t.accent};
  color: ${t.ink};

  &::before {
    background: ${t.ink};
  }

  .dot {
    background: ${t.ink};
    color: ${t.paper};
  }

  &:hover {
    color: ${t.paper};
  }

  &:hover .dot {
    background: ${t.accent};
    color: ${t.ink};
  }
`;

export const Ghost = styled(Link)`
  ${pill};
  box-shadow: inset 0 0 0 1px currentColor;

  &::before {
    background: currentColor;
  }

  .dot {
    box-shadow: inset 0 0 0 1px currentColor;
  }

  &:hover {
    color: ${t.bg};
  }

  &:hover .dot {
    background: ${t.accent};
    color: ${t.ink};
    box-shadow: none;
  }
`;

export const Frame = styled.div`
  position: relative;
  overflow: hidden;
  border-radius: clamp(14px, 2vw, 28px);
  background: ${t.sand};
  isolation: isolate;
`;

export const Prose = styled.div`
  font-size: 1.15rem;
  line-height: 1.75;
  color: #3a2e27;

  > * + * {
    margin-top: 1.25em;
  }

  h2,
  h3 {
    ${cond};
    font-weight: 700;
    line-height: 0.95;
    margin-top: 2em;
    color: ${t.ink};
  }

  h2 {
    font-size: 2.6rem;
  }

  h3 {
    font-size: 1.9rem;
  }

  a {
    color: ${t.accentInk};
    text-decoration: underline;
    text-underline-offset: 3px;
  }

  ul,
  ol {
    padding-left: 1.3em;
  }

  img {
    border-radius: 18px;
    height: auto;
  }

  blockquote {
    font-family: var(--font-serif), Georgia, serif;
    font-style: italic;
    font-size: 1.6rem;
    line-height: 1.3;
    padding-left: 1.25rem;
    border-left: 2px solid ${t.accent};
    color: ${t.ink};
  }
`;

export const Arrow = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
    <path d="M1 7h11M7.5 2.5 12 7l-4.5 4.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
  </svg>
);
