'use client';

import Link from 'next/link';
import styled, { createGlobalStyle, css } from 'styled-components';

/* Alpha — carbon, brushed titanium, one orange signal. Product-launch precision. */
export const t = {
  carbon: '#0B0C0E',
  graphite: '#141619',
  steel: '#1E2126',
  titanium: '#C8CCD1',
  white: '#F4F5F7',
  muted: '#9096A0',
  orange: '#FF6A1A',
  line: 'rgba(200, 204, 209, 0.16)',
  lineStrong: 'rgba(200, 204, 209, 0.32)',
  ease: 'cubic-bezier(0.16, 1, 0.3, 1)',
};

export const V3Global = createGlobalStyle`
  html body {
    background: ${t.carbon};
    color: ${t.white};
    --focus-ring: ${t.orange};
  }

  ::selection {
    background: ${t.orange};
    color: ${t.carbon};
  }
`;

/** Condensed technical display: Saira squeezed on its width axis. */
export const tech = css`
  font-family: var(--font-tech), 'Arial Narrow', sans-serif;
  font-stretch: 70%;
  font-variation-settings: 'wdth' 70;
  text-transform: uppercase;
  letter-spacing: 0.01em;
`;

export const mono = css`
  font-family: var(--font-mono), ui-monospace, monospace;
  font-size: 0.75rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
`;

/** Racing check, used as a small signature detail. */
export const check = (size = 10, color = t.titanium) => css`
  background-image: repeating-conic-gradient(${color} 0 25%, transparent 0 50%);
  background-size: ${size * 2}px ${size * 2}px;
`;

export const Wrap = styled.div`
  width: min(100% - clamp(2rem, 5vw, 4rem), 96rem);
  margin-inline: auto;
`;

export const Section = styled.section<{ $tone?: 'carbon' | 'graphite' | 'white' }>`
  position: relative;
  padding-block: clamp(5rem, 10vw, 9rem);
  background: ${(p) => (p.$tone === 'graphite' ? t.graphite : p.$tone === 'white' ? t.white : t.carbon)};
  color: ${(p) => (p.$tone === 'white' ? t.carbon : t.white)};
  border-top: 1px solid ${t.line};
`;

export const Eyebrow = styled.p`
  ${mono};
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  color: ${t.titanium};

  &::before {
    content: '';
    width: 18px;
    height: 2px;
    background: ${t.orange};
  }
`;

export const Display = styled.h2`
  ${tech};
  font-weight: 700;
  font-size: clamp(2.8rem, 7.5vw, 7.5rem);
  line-height: 0.9;
`;

export const Hi = styled.span`
  color: ${t.orange};
`;

export const Lead = styled.p`
  font-size: clamp(1.02rem, 1.3vw, 1.2rem);
  line-height: 1.6;
  color: ${t.muted};
  max-width: 34rem;
`;

/** Box with hairline border and "+" crosshair corners. */
export const Panel = styled.div`
  position: relative;
  border: 1px solid ${t.line};

  &::before,
  &::after {
    content: '+';
    position: absolute;
    ${mono};
    font-size: 14px;
    line-height: 1;
    color: ${t.titanium};
    pointer-events: none;
  }

  &::before {
    top: -8px;
    left: -5px;
  }

  &::after {
    bottom: -8px;
    right: -5px;
  }
`;

const btn = css`
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.6rem;
  min-height: 48px;
  padding: 0 1.4rem;
  ${mono};
  font-size: 0.8rem;
  font-weight: 600;
  overflow: hidden;
  isolation: isolate;
  transition: color 0.4s ${t.ease};

  &::before {
    content: '';
    position: absolute;
    inset: 0;
    z-index: -1;
    transform: scaleX(0);
    transform-origin: right;
    transition: transform 0.5s ${t.ease};
  }

  &:hover::before {
    transform: scaleX(1);
    transform-origin: left;
  }
`;

export const Btn = styled(Link)`
  ${btn};
  background: ${t.orange};
  color: ${t.carbon};

  &::before {
    background: ${t.white};
  }
`;

export const Line = styled(Link)`
  ${btn};
  color: ${t.white};
  box-shadow: inset 0 0 0 1px ${t.lineStrong};

  &::before {
    background: ${t.white};
  }

  &:hover {
    color: ${t.carbon};
  }
`;

export const Arrow = () => (
  <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
    <path d="M1 6h9.5M6.5 2 10.5 6l-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" />
  </svg>
);

export const Frame = styled.div`
  position: relative;
  overflow: hidden;
  background: ${t.graphite};
  isolation: isolate;
`;

export const Prose = styled.div`
  font-size: 1.12rem;
  line-height: 1.75;
  color: #c9ccd2;

  > * + * {
    margin-top: 1.25em;
  }

  h2,
  h3 {
    ${tech};
    font-weight: 700;
    line-height: 1;
    margin-top: 2em;
    color: ${t.white};
  }

  h2 {
    font-size: 2.4rem;
  }

  h3 {
    font-size: 1.8rem;
  }

  a {
    color: ${t.orange};
    text-decoration: underline;
    text-underline-offset: 3px;
  }

  ul,
  ol {
    padding-left: 1.3em;
  }

  img {
    height: auto;
    border: 1px solid ${t.line};
  }

  blockquote {
    padding: 1rem 1.25rem;
    border-left: 3px solid ${t.orange};
    background: ${t.graphite};
    color: ${t.white};
    font-size: 1.25rem;
  }
`;
