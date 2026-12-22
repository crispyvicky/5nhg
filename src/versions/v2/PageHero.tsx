'use client';

import { useRef, type ReactNode } from 'react';
import styled from 'styled-components';
import type { Img } from '@/content/images';
import { gsap, reducedMotion, useGSAP } from '@/motion/gsap';
import Parallax from '@/motion/Parallax';
import { Photo } from '../shared';
import { Frame, Kicker, Lead, poster, t, Wrap } from './ui';

type Props = {
  index: number;
  eyebrow: string;
  lines: ReactNode[];
  body: string;
  /** Image that slides open inside the second title line. */
  pill?: Img;
  img?: Img;
};

/** Poster title whose second line opens an image pill (Ochi-style), then a rounded plate. */
export default function PageHero({ index, eyebrow, lines, body, pill, img }: Props) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el || reducedMotion()) return;
      const tl = gsap.timeline({ delay: 0.2 });
      tl.from(el.querySelectorAll('[data-line] > span'), { yPercent: 110, stagger: 0.08, duration: 1.1, ease: 'expo.out' });
      tl.from(el.querySelector('[data-pill]'), { width: 0, duration: 1.2, ease: 'expo.inOut' }, 0.35);
      tl.from(el.querySelectorAll('[data-fade]'), { opacity: 0, y: 16, stagger: 0.08 }, 0.6);
    },
    { scope: root }
  );

  return (
    <Hero ref={root}>
      <Wrap>
        <div className="row" data-fade>
          <Kicker>{eyebrow}</Kicker>
          <span className="count">{String(index).padStart(2, '0')} / 05</span>
        </div>
        <h1 className="title">
          {lines.map((line, i) => (
            <span key={i} className="line" data-line>
              <span>
                {i === 1 && pill ? (
                  <span className="pill" data-pill aria-hidden="true">
                    <Photo img={pill} sizes="320px" priority decorative />
                  </span>
                ) : null}
                {line}
              </span>
            </span>
          ))}
        </h1>
        <div className="foot" data-fade>
          <Lead>{body}</Lead>
          <span className="scroll" aria-hidden="true">
            Scroll ↓
          </span>
        </div>
        {img ? (
          <Frame className="plate">
            <Parallax speed={8} style={{ position: 'absolute', inset: 0 }}>
              <Photo img={img} priority sizes="96vw" />
            </Parallax>
          </Frame>
        ) : null}
      </Wrap>
    </Hero>
  );
}

const Hero = styled.header`
  padding-top: clamp(7rem, 12vw, 9.5rem);
  padding-bottom: clamp(3rem, 6vw, 5rem);

  .row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding-bottom: 1.25rem;
    border-bottom: 1px solid ${t.line};
  }

  .count {
    font-weight: 600;
    font-size: 0.85rem;
    font-variant-numeric: tabular-nums;
  }

  .title {
    ${poster};
    font-size: clamp(3.4rem, 12vw, 12.5rem);
    margin-top: 1.5rem;
  }

  .line {
    display: block;
    overflow: clip;
    padding-top: 0.04em;

    > span {
      display: block;
    }
  }

  .title em {
    color: ${t.cobalt};
    font-size: 0.86em;
  }

  .pill {
    position: relative;
    display: inline-block;
    vertical-align: 0.06em;
    width: 1.9em;
    height: 0.72em;
    margin-right: 0.12em;
    border-radius: 0.14em;
    overflow: hidden;
  }

  .foot {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: flex-end;
    gap: 1.5rem;
    margin-top: 2rem;
  }

  .scroll {
    font-weight: 600;
    font-size: 0.85rem;
    text-transform: uppercase;
    letter-spacing: 0.06em;
  }

  .plate {
    margin-top: clamp(2.5rem, 5vw, 4rem);
    width: 100%;
    aspect-ratio: 16 / 8;
    min-height: 18rem;
  }
`;
