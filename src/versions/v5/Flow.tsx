'use client';

import { useRef } from 'react';
import styled from 'styled-components';
import { gsap, reducedMotion, useGSAP } from '@/motion/gsap';
import LogoMark from '@/components/Brand/LogoMark';
import { grotesk, mono, t } from './ui';

const ROWS = [70, 210, 350];
const sources = ['API plants', 'Intermediate labs', 'Pellet lines'];
const targets = ['Formulators', 'Distributors', 'Healthcare brands'];

const left = ROWS.map((y) => `M300 ${y} C 380 ${y}, 380 210, 450 210`);
const right = ROWS.map((y) => `M750 210 C 820 210, 820 ${y}, 900 ${y}`);

/** Manufacturers → NHG → partners, drawn as live connectors. */
export default function Flow() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el || reducedMotion()) return;
      const paths = el.querySelectorAll<SVGPathElement>('[data-path]');
      const dots = Array.from(el.querySelectorAll<SVGCircleElement>('[data-dot]'));
      gsap.set(dots, { opacity: 0 });

      const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 70%', once: true } });
      tl.from(el.querySelectorAll('[data-src]'), { x: -30, opacity: 0, stagger: 0.1, duration: 0.6 })
        .from(el.querySelector('[data-hub]'), { scale: 0.85, opacity: 0, duration: 0.7, ease: 'back.out(1.8)' }, 0.2)
        .from(paths, { drawSVG: '0%', duration: 1, ease: 'power2.inOut', stagger: 0.08 }, 0.3)
        .from(el.querySelectorAll('[data-dst]'), { x: 30, opacity: 0, stagger: 0.1, duration: 0.6 }, 0.9)
        .add(() => {
          dots.forEach((dot, i) => {
            const path = paths[i];
            gsap.set(dot, { opacity: 1 });
            gsap.to(dot, {
              motionPath: { path, align: path, alignOrigin: [0.5, 0.5] },
              duration: 2.2,
              ease: 'power1.inOut',
              repeat: -1,
              delay: (i % 3) * 0.5 + (i >= 3 ? 1.1 : 0),
              repeatDelay: 1,
            });
          });
        });
    },
    { scope: root }
  );

  return (
    <Box ref={root}>
      <svg viewBox="0 0 1200 420" className="lines" aria-hidden="true" focusable="false">
        {[...left, ...right].map((d, i) => (
          <path key={i} data-path d={d} fill="none" stroke={t.ink} strokeWidth={2} strokeDasharray="0" />
        ))}
        {[...left, ...right].map((_, i) => (
          <circle key={i} data-dot r={7} cx={0} cy={0} fill={i < 3 ? t.orange : t.violet} />
        ))}
      </svg>
      <ul className="col src" aria-label="Manufacturing partners">
        {sources.map((s) => (
          <li key={s} data-src>
            <span className="dot" style={{ background: t.lilac }} aria-hidden="true" />
            {s}
          </li>
        ))}
      </ul>
      <div className="hub" data-hub>
        <LogoMark size={44} />
        <p className="name">NHG Pharma</p>
        <p className="sub">Dubai · New Jersey · Vilnius</p>
        <p className="tags">
          <span>Specify</span>
          <span>Match</span>
          <span>Verify</span>
          <span>Deliver</span>
        </p>
      </div>
      <ul className="col dst" aria-label="Healthcare partners">
        {targets.map((s) => (
          <li key={s} data-dst>
            <span className="dot" style={{ background: t.mint }} aria-hidden="true" />
            {s}
          </li>
        ))}
      </ul>
    </Box>
  );
}

const Box = styled.div`
  position: relative;
  display: grid;
  grid-template-columns: 25% 12.5% 25% 12.5% 25%;
  aspect-ratio: 1200 / 420;

  .lines {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    overflow: visible;
  }

  .col {
    position: relative;
    list-style: none;
    display: grid;
    grid-template-rows: repeat(3, 1fr);
    align-items: center;
  }

  .src {
    grid-column: 1;
  }

  .dst {
    grid-column: 5;
  }

  .col li {
    display: flex;
    align-items: center;
    gap: 0.7rem;
    min-height: 64px;
    padding: 0 1.1rem;
    border-radius: 999px;
    background: ${t.paper};
    box-shadow: inset 0 0 0 1.5px ${t.ink};
    font-weight: 600;
  }

  .dot {
    flex: none;
    width: 14px;
    height: 14px;
    border-radius: 50%;
    box-shadow: inset 0 0 0 1.5px ${t.ink};
  }

  .hub {
    position: relative;
    grid-column: 3;
    align-self: center;
    display: grid;
    justify-items: center;
    gap: 0.5rem;
    padding: 1.75rem 1.25rem;
    border-radius: 32px;
    background: ${t.ink};
    color: ${t.cream};
    text-align: center;
  }

  .name {
    ${grotesk};
    font-size: clamp(1.8rem, 2.6vw, 2.6rem);
  }

  .sub {
    ${mono};
    color: ${t.mint};
  }

  .tags {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 0.35rem;
    margin-top: 0.5rem;

    span {
      ${mono};
      font-size: 0.66rem;
      padding: 0.3rem 0.55rem;
      border-radius: 999px;
      background: rgba(246, 243, 238, 0.12);
    }
  }

  @media (max-width: 900px) {
    grid-template-columns: minmax(0, 1fr);
    aspect-ratio: auto;
    gap: 1rem;

    .lines {
      display: none;
    }

    .col {
      grid-template-rows: none;
      gap: 0.5rem;
    }

    .src,
    .dst,
    .hub {
      grid-column: 1;
    }
  }
`;
