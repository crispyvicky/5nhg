'use client';

import { useRef, type ReactNode } from 'react';
import styled from 'styled-components';
import type { Img } from '@/content/images';
import { gsap, reducedMotion, useGSAP } from '@/motion/gsap';
import { Photo } from '../shared';
import Molecule from './Molecule';
import { Blob, grotesk, Label, Lead, t, Wrap } from './ui';

type Props = {
  label: string;
  lines: ReactNode[];
  body: string;
  img?: Img;
  children?: ReactNode;
};

export default function PageHero({ label, lines, body, img, children }: Props) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el || reducedMotion()) return;
      gsap.from(el.querySelectorAll('[data-l] > span'), { yPercent: 110, rotate: 3, stagger: 0.09, duration: 1.2, ease: 'expo.out', delay: 0.1 });
      gsap.from(el.querySelectorAll('[data-f]'), { opacity: 0, y: 20, stagger: 0.08, duration: 1, delay: 0.45 });
      const arch = el.querySelector('[data-arch]');
      if (arch) {
        gsap.from(arch, { clipPath: 'inset(100% 0% 0% 0% round 999px 999px 32px 32px)', duration: 1.4, ease: 'expo.inOut', delay: 0.2 });
        gsap.to(arch.querySelector('img'), {
          yPercent: 8,
          ease: 'none',
          scrollTrigger: { trigger: el, start: 'top top', end: 'bottom top', scrub: true },
        });
      }
    },
    { scope: root }
  );

  return (
    <Hero ref={root} data-has-img={Boolean(img)}>
      <Blob $c={t.lilac} $size="38vw" style={{ top: '-12vw', right: '-8vw', opacity: 0.55 }} aria-hidden="true" />
      <Blob $c={t.mint} $size="26vw" style={{ bottom: '-10vw', left: '-6vw', opacity: 0.6 }} aria-hidden="true" />
      <Wrap className="grid">
        <div className="copy">
          <Label data-f>{label}</Label>
          <h1 className="title">
            {lines.map((l, i) => (
              <span key={i} data-l className="line">
                <span>{l}</span>
              </span>
            ))}
          </h1>
          <Lead data-f>{body}</Lead>
          {children ? <div data-f>{children}</div> : null}
        </div>
        {img ? (
          <div className="art">
            <div data-arch className="arch">
              <Photo img={img} priority sizes="(max-width: 900px) 80vw, 36vw" />
            </div>
            <Molecule className="mol" immediate />
          </div>
        ) : null}
      </Wrap>
    </Hero>
  );
}

const Hero = styled.header`
  position: relative;
  overflow: hidden;
  padding-top: clamp(8rem, 14vw, 11rem);
  padding-bottom: clamp(4rem, 8vw, 7rem);

  .grid {
    position: relative;
    z-index: 1;
    display: grid;
    grid-template-columns: minmax(0, 1.3fr) minmax(0, 0.7fr);
    gap: 3rem;
    align-items: end;
  }

  &[data-has-img='false'] .grid {
    grid-template-columns: minmax(0, 1fr);
  }

  .copy {
    display: grid;
    gap: 1.5rem;
  }

  .title {
    ${grotesk};
    font-size: clamp(3.6rem, 10vw, 10.5rem);
    line-height: 0.88;
  }

  .line {
    display: block;
    overflow: clip;
    padding-bottom: 0.06em;

    > span {
      display: block;
      transform-origin: 0 100%;
    }
  }

  .art {
    position: relative;
  }

  .arch {
    position: relative;
    aspect-ratio: 3 / 4;
    border-radius: 999px 999px 32px 32px;
    overflow: hidden;
    background: ${t.lilacSoft};

    img {
      scale: 1.12;
    }
  }

  .mol {
    position: absolute;
    left: -16%;
    bottom: -6%;
    width: 42%;
  }

  @media (max-width: 860px) {
    .grid {
      grid-template-columns: minmax(0, 1fr);
    }

    .art {
      width: min(78%, 22rem);
      justify-self: end;
    }
  }
`;
