'use client';

import Link from 'next/link';
import styled, { createGlobalStyle, css } from 'styled-components';

/* Studio — paper, electric cobalt, poster type (Anton) and one hot orange. */
export const t = {
  paper: '#F4F1EA',
  cream: '#E9E3D6',
  ink: '#0E0E12',
  muted: '#55545C',
  cobalt: '#2433FF',
  cobaltDeep: '#1820C4',
  orange: '#F05A22',
  line: 'rgba(14, 14, 18, 0.16)',
  ease: 'cubic-bezier(0.65, 0, 0.35, 1)',
  out: 'cubic-bezier(0.22, 1, 0.36, 1)',
};

export const V2Global = createGlobalStyle`
  html body {
    background: ${t.paper};
    color: ${t.ink};
    --focus-ring: ${t.cobalt};
  }

  ::selection {
    background: ${t.cobalt};
    color: #fff;
  }
`;

export const poster = css`
  font-family: var(--font-poster), Impact, 'Arial Narrow', sans-serif;
  font-weight: 400;
  text-transform: uppercase;
  letter-spacing: -0.005em;
  line-height: 0.86;
`;

export const Wrap = styled.div`
  width: min(100% - clamp(2rem, 5vw, 4rem), 100rem);
  margin-inline: auto;
`;

type Tone = 'paper' | 'cream' | 'ink' | 'cobalt' | 'orange';
const tones: Record<Tone, string> = {
  paper: `background: ${t.paper}; color: ${t.ink};`,
  cream: `background: ${t.cream}; color: ${t.ink};`,
  ink: `background: ${t.ink}; color: ${t.paper};`,
  cobalt: `background: ${t.cobalt}; color: #fff;`,
  orange: `background: ${t.orange}; color: ${t.ink};`,
};

/** Sections can tuck under the previous one with rounded shoulders (Ochi-style page continuation). */
export const Section = styled.section<{ $tone?: Tone; $lift?: boolean }>`
  position: relative;
  padding-block: clamp(4.5rem, 10vw, 9rem);
  ${(p) => tones[p.$tone ?? 'paper']};
  ${(p) =>
    p.$lift &&
    css`
      margin-top: -2.5rem;
      border-radius: clamp(1.5rem, 3vw, 2.75rem) clamp(1.5rem, 3vw, 2.75rem) 0 0;
      z-index: 1;
    `}
`;

/** Small outlined pill tag. */
export const Tag = styled.span`
  display: inline-flex;
  align-items: center;
  min-height: 32px;
  padding: 0 0.9rem;
  border-radius: 999px;
  box-shadow: inset 0 0 0 1px currentColor;
  font-size: 0.78rem;
  font-weight: 600;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  white-space: nowrap;
`;

export const Kicker = styled.p`
  display: flex;
  align-items: center;
  gap: 0.6rem;
  font-size: 0.85rem;
  font-weight: 600;
  letter-spacing: 0.04em;
  text-transform: uppercase;

  &::before {
    content: '';
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background: ${t.orange};
  }
`;

export const Display = styled.h2`
  ${poster};
  font-size: clamp(3.4rem, 11vw, 11rem);
`;

export const It = styled.em`
  font-family: var(--font-serif), Georgia, serif;
  font-style: italic;
  font-weight: 400;
  text-transform: none;
  letter-spacing: -0.02em;
`;

export const Lead = styled.p`
  font-size: clamp(1.05rem, 1.35vw, 1.25rem);
  line-height: 1.55;
  max-width: 34rem;
  opacity: 0.8;
`;

const pill = css`
  display: inline-flex;
  align-items: center;
  gap: 0.85rem;
  min-height: 52px;
  padding: 0 0.55rem 0 1.4rem;
  border-radius: 999px;
  font-weight: 600;
  text-transform: uppercase;
  font-size: 0.88rem;
  letter-spacing: 0.03em;
  transition: background 0.4s ${t.ease}, color 0.4s ${t.ease};

  .dot {
    position: relative;
    display: grid;
    place-items: center;
    width: 10px;
    height: 10px;
    margin: 0 0.85rem 0 0.25rem;
    border-radius: 50%;
    transition: width 0.45s ${t.out}, height 0.45s ${t.out}, margin 0.45s ${t.out};

    svg {
      opacity: 0;
      transform: rotate(-45deg) scale(0.4);
      transition: opacity 0.3s, transform 0.45s ${t.out};
    }
  }

  &:hover .dot,
  &:focus-visible .dot {
    width: 38px;
    height: 38px;
    margin: 0;

    svg {
      opacity: 1;
      transform: rotate(-45deg) scale(1);
    }
  }
`;

export const Pill = styled(Link)<{ $on?: 'ink' | 'cobalt' | 'paper' | 'orange' }>`
  ${pill};
  ${(p) =>
    p.$on === 'cobalt'
      ? css`
          background: ${t.cobalt};
          color: #fff;
          .dot {
            background: #fff;
            color: ${t.cobalt};
          }
        `
      : p.$on === 'paper'
      ? css`
          background: ${t.paper};
          color: ${t.ink};
          .dot {
            background: ${t.ink};
            color: ${t.paper};
          }
        `
      : p.$on === 'orange'
      ? css`
          background: ${t.orange};
          color: ${t.ink};
          .dot {
            background: ${t.ink};
            color: ${t.orange};
          }
        `
      : css`
          background: ${t.ink};
          color: ${t.paper};
          .dot {
            background: ${t.orange};
            color: ${t.ink};
          }
        `}
`;

export const Arrow = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
    <path d="M1 7h11M7.5 2.5 12 7l-4.5 4.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
  </svg>
);

export const PillInner = ({ children }: { children: React.ReactNode }) => (
  <>
    {children}
    <span className="dot">
      <Arrow />
    </span>
  </>
);

export const Frame = styled.div`
  position: relative;
  overflow: hidden;
  border-radius: clamp(16px, 2vw, 28px);
  background: ${t.cream};
  isolation: isolate;
`;

export const Prose = styled.div`
  font-size: 1.15rem;
  line-height: 1.75;
  color: #2c2c33;

  > * + * {
    margin-top: 1.25em;
  }

  h2,
  h3 {
    ${poster};
    margin-top: 2em;
    color: ${t.ink};
  }

  h2 {
    font-size: 2.8rem;
  }

  h3 {
    font-size: 2rem;
  }

  a {
    color: ${t.cobalt};
    text-decoration: underline;
    text-underline-offset: 3px;
  }

  ul,
  ol {
    padding-left: 1.3em;
  }

  img {
    border-radius: 20px;
    height: auto;
  }

  blockquote {
    font-family: var(--font-serif), Georgia, serif;
    font-style: italic;
    font-size: 1.7rem;
    line-height: 1.25;
    padding: 1.25rem 1.5rem;
    border-radius: 20px;
    background: ${t.cobalt};
    color: #fff;
  }
`;
