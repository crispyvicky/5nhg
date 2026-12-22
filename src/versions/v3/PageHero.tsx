'use client';

import { useRef, type ReactNode } from 'react';
import styled from 'styled-components';
import type { Img } from '@/content/images';
import { gsap, reducedMotion, useGSAP } from '@/motion/gsap';
import { Photo } from '../shared';
import { Eyebrow, Lead, mono, Panel, t, tech, Wrap } from './ui';

type Props = {
  crumb: string;
  eyebrow: string;
  lines: ReactNode[];
  body: string;
  img?: Img;
  caption?: string;
  specs?: { k: string; v: string }[];
};

/** Launch-page opener: breadcrumb, condensed title, a framed "figure" that zooms out as you scroll. */
export default function PageHero({ crumb, eyebrow, lines, body, img, caption, specs }: Props) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el || reducedMotion()) return;
      gsap.from(el.querySelectorAll('[data-l] > span'), { yPercent: 105, stagger: 0.08, duration: 1.3, delay: 0.15 });
      gsap.from(el.querySelectorAll('[data-f]'), { opacity: 0, y: 14, stagger: 0.06, delay: 0.5 });
      const pic = el.querySelector('[data-pic]');
      if (pic) {
        gsap.fromTo(
          pic,
          { scale: 1.3 },
          {
            scale: 1,
            ease: 'none',
            scrollTrigger: { trigger: pic.parentElement, start: 'top bottom', end: 'bottom 30%', scrub: true },
          }
        );
      }
    },
    { scope: root }
  );

  return (
    <Hero ref={root}>
      <Wrap>
        <p className="crumb" data-f>
          NHG Pharma <span aria-hidden="true">/</span> {crumb}
        </p>
        <div className="grid">
          <div>
            <Eyebrow data-f>{eyebrow}</Eyebrow>
            <h1 className="title">
              {lines.map((l, i) => (
                <span key={i} data-l className="line">
                  <span>{l}</span>
                </span>
              ))}
            </h1>
          </div>
          <div className="side" data-f>
            <Lead>{body}</Lead>
            {specs ? (
              <dl className="specs">
                {specs.map((s) => (
                  <div key={s.k}>
                    <dt>{s.k}</dt>
                    <dd>{s.v}</dd>
                  </div>
                ))}
              </dl>
            ) : null}
          </div>
        </div>
        {img ? (
          <Panel as="figure" className="fig">
            <div className="clip">
              <div data-pic className="pic">
                <Photo img={img} priority sizes="96vw" />
              </div>
            </div>
            {caption ? <figcaption>{caption}</figcaption> : null}
          </Panel>
        ) : null}
      </Wrap>
    </Hero>
  );
}

const Hero = styled.header`
  padding-top: calc(60px + clamp(3rem, 7vw, 5.5rem));
  padding-bottom: clamp(3rem, 7vw, 6rem);

  .crumb {
    ${mono};
    color: ${t.muted};
    margin-bottom: clamp(2rem, 5vw, 4rem);

    span {
      color: ${t.orange};
      margin-inline: 0.4rem;
    }
  }

  .grid {
    display: grid;
    grid-template-columns: minmax(0, 1.5fr) minmax(0, 1fr);
    gap: 2rem 4rem;
    align-items: end;
  }

  .title {
    ${tech};
    font-weight: 800;
    font-size: clamp(3.2rem, 9.5vw, 10rem);
    line-height: 0.86;
    margin-top: 1.25rem;
  }

  .title em {
    font-style: normal;
    color: ${t.orange};
  }

  .line {
    display: block;
    overflow: clip;

    > span {
      display: block;
    }
  }

  .side {
    display: grid;
    gap: 1.5rem;
  }

  .specs {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    border-top: 1px solid ${t.line};

    div {
      padding: 0.9rem 0;
      border-bottom: 1px solid ${t.line};
    }

    dt {
      ${mono};
      color: ${t.muted};
      font-size: 0.68rem;
    }

    dd {
      ${tech};
      font-weight: 600;
      font-size: 1.5rem;
    }
  }

  .fig {
    margin-top: clamp(3rem, 6vw, 5rem);
  }

  .clip {
    position: relative;
    width: 100%;
    aspect-ratio: 21 / 9;
    min-height: 16rem;
    overflow: hidden;
  }

  .pic {
    position: absolute;
    inset: 0;
  }

  figcaption {
    ${mono};
    padding: 0.85rem 1rem;
    border-top: 1px solid ${t.line};
    color: ${t.muted};
  }

  @media (max-width: 860px) {
    .grid {
      grid-template-columns: minmax(0, 1fr);
    }
  }
`;
