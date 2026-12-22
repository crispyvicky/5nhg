'use client';

import Link from 'next/link';
import { useRef } from 'react';
import styled, { createGlobalStyle, css } from 'styled-components';
import { gsap, reducedMotion, useGSAP } from '@/motion/gsap';

export const t = {
  bg: '#E8E6E1',
  paper: '#F4F2EE',
  ink: '#111111',
  muted: '#4A4A48',
  accent: '#F05A22',
  border: '3px solid #111111',
  thin: '1.5px solid #111111',
  ease: 'cubic-bezier(0.7, 0, 0.2, 1)',
};

export const V4Global = createGlobalStyle`
  html body {
    background: #E8E6E1;
    color: #111;
    --focus-ring: #111;
  }

  ::selection {
    background: #F05A22;
    color: #111;
  }

  :focus-visible {
    outline: 3px solid #111;
    outline-offset: 3px;
    box-shadow: 0 0 0 6px #F05A22;
    border-radius: 0;
  }
`;

export const grotesk = css`
  font-family: var(--font-display), sans-serif;
  font-weight: 900;
  font-stretch: 125%;
  text-transform: uppercase;
  letter-spacing: -0.035em;
  line-height: 0.84;
  overflow-wrap: anywhere;
`;

export const italic = css`
  font-family: var(--font-serif), serif;
  font-style: italic;
  font-weight: 400;
  text-transform: none;
  letter-spacing: -0.02em;
`;

export const Wrap = styled.div`
  width: min(100% - clamp(1.5rem, 4vw, 3rem), 110rem);
  margin-inline: auto;
`;

export const Tag = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  font-family: var(--font-mono), monospace;
  font-size: 0.75rem;
  font-weight: 500;
  letter-spacing: 0.08em;
  text-transform: uppercase;
`;

/** Orange highlighter block behind italic emphasis. */
export const Hi = styled.em`
  ${italic};
  display: inline-block;
  padding: 0 0.12em 0.06em;
  background: ${t.accent};
  line-height: 0.9;
`;

const press = css`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
  min-height: 56px;
  padding: 0 1.6rem;
  border: ${t.border};
  font-family: var(--font-display), sans-serif;
  font-weight: 800;
  font-stretch: 115%;
  text-transform: uppercase;
  font-size: 0.9rem;
  box-shadow: 6px 6px 0 #111;
  transition: transform 0.15s steps(2), box-shadow 0.15s steps(2);

  &:hover {
    transform: translate(6px, 6px);
    box-shadow: 0 0 0 #111;
  }
`;

export const Block = styled(Link)`
  ${press};
  background: ${t.accent};
  color: #111;
`;

export const BlockDark = styled(Link)`
  ${press};
  background: #111;
  color: ${t.bg};
  box-shadow: 6px 6px 0 ${t.accent};

  &:hover {
    box-shadow: 0 0 0 ${t.accent};
  }
`;

export const Box = styled.div`
  border: ${t.border};
  background: ${t.paper};
`;

export const Pic = styled.div`
  position: relative;
  overflow: hidden;
  border: ${t.border};
  background: #cfccc5;
`;

/** Rotating decorative asterisk. */
export function Star({ size = 48, className }: { size?: number; className?: string }) {
  const ref = useRef<SVGSVGElement>(null);
  useGSAP(
    () => {
      if (reducedMotion()) return;
      gsap.to(ref.current, { rotate: 360, duration: 12, ease: 'none', repeat: -1 });
    },
    { scope: ref }
  );
  return (
    <svg ref={ref} viewBox="0 0 100 100" width={size} height={size} aria-hidden="true" className={className}>
      {[0, 45, 90, 135].map((r) => (
        <rect key={r} x="44" y="4" width="12" height="92" fill="currentColor" transform={`rotate(${r} 50 50)`} />
      ))}
    </svg>
  );
}

/** "(1/4)" style section counter + label. */
export function Count({ n, of, label }: { n: number; of: number; label: string }) {
  return (
    <Tag>
      <span aria-hidden="true">
        ({n}/{of})
      </span>
      {label}
    </Tag>
  );
}

export const Prose = styled.div`
  font-size: 1.15rem;
  line-height: 1.7;

  > * + * {
    margin-top: 1.25em;
  }

  h2,
  h3 {
    ${grotesk};
    line-height: 0.95;
    margin-top: 1.8em;
  }

  h2 {
    font-size: 2.4rem;
  }

  h3 {
    font-size: 1.7rem;
  }

  a {
    text-decoration: underline;
    text-decoration-thickness: 2px;
    text-decoration-color: ${t.accent};
    text-underline-offset: 3px;
    font-weight: 600;
  }

  ul,
  ol {
    padding-left: 1.3em;
  }

  img {
    border: ${t.border};
    height: auto;
  }

  blockquote {
    ${italic};
    font-size: 1.8rem;
    line-height: 1.2;
    padding: 1.25rem 1.5rem;
    background: ${t.accent};
    border: ${t.border};
  }
`;
