'use client';

import { useRef, type ReactNode } from 'react';
import styled from 'styled-components';
import type { Img } from '@/content/images';
import { gsap, reducedMotion, useGSAP } from '@/motion/gsap';
import MaskLines from '@/motion/MaskLines';
import Reveal from '@/motion/Reveal';
import { Photo } from '../shared';
import { cond, Label, Lead, t, Wrap } from './ui';

type Props = {
  index: string;
  eyebrow: string;
  lines: ReactNode[];
  body: string;
  img?: Img;
};

/** Inner-page opener: condensed title, then an image that opens out to full bleed. */
export default function PageHero({ index, eyebrow, lines, body, img }: Props) {
  const plate = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = plate.current;
      if (!el || reducedMotion()) return;
      const pic = el.querySelector('[data-pic]');
      gsap
        .timeline({ scrollTrigger: { trigger: el, start: 'top 85%', end: 'bottom 40%', scrub: true } })
        .fromTo(
          el,
          { clipPath: 'inset(0% 9% 0% 9% round 28px)' },
          { clipPath: 'inset(0% 0% 0% 0% round 0px)', ease: 'none' }
        )
        .fromTo(pic, { scale: 1.25 }, { scale: 1, ease: 'none' }, 0);
    },
    { scope: plate }
  );

  return (
    <Hero>
      <Wrap>
        <div className="top">
          <Label>
            ({index}) — {eyebrow}
          </Label>
          <Reveal y={24} delay={0.5}>
            <Lead>{body}</Lead>
          </Reveal>
        </div>
        <MaskLines className="title" lines={lines} />
      </Wrap>
      {img ? (
        <div className="plate" ref={plate}>
          <div data-pic className="pic">
            <Photo img={img} priority sizes="100vw" />
          </div>
        </div>
      ) : null}
    </Hero>
  );
}

const Hero = styled.header`
  padding-top: clamp(7.5rem, 14vw, 11rem);

  .top {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: flex-end;
    gap: 1.5rem 3rem;
    padding-bottom: 2rem;
    border-bottom: 1px solid ${t.line};
    margin-bottom: 1.5rem;
  }

  .title {
    ${cond};
    font-weight: 700;
    font-size: clamp(3.6rem, 12.5vw, 13.5rem);
    line-height: 0.84;
    letter-spacing: -0.01em;
  }

  .title em {
    color: ${t.accentInk};
  }

  .plate {
    position: relative;
    margin-top: clamp(2.5rem, 5vw, 4.5rem);
    height: clamp(22rem, 78vh, 54rem);
    overflow: hidden;
    clip-path: inset(0% 9% 0% 9% round 28px);
  }

  .pic {
    position: absolute;
    inset: 0;
  }

  @media (prefers-reduced-motion: reduce) {
    .plate {
      clip-path: none;
    }
  }
`;
