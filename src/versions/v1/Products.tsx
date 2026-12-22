'use client';

import styled from 'styled-components';
import { images } from '@/content/images';
import { products } from '@/content/pages';
import LottieIcon from '@/motion/LottieIcon';
import Parallax from '@/motion/Parallax';
import Reveal from '@/motion/Reveal';
import { Photo, useVersionLinks } from '../shared';
import PageHero from './PageHero';
import { Arrow, Btn, cond, Display, Frame, Label, Lead, Section, Serif, t, Wrap } from './ui';

const img = images.v1;
const pics = { apis: img.apis, intermediates: img.intermediates, pellets: img.pellets };

export default function Products() {
  const { href } = useVersionLinks('v1');
  return (
    <>
      <PageHero
        index="01"
        eyebrow={products.eyebrow}
        lines={['APIs, intermediates', <Serif key="s">&amp; pellets.</Serif>]}
        body={products.body}
        img={img.productsHero}
      />

      {products.list.map((p, i) => (
        <Item key={p.id} id={p.id} aria-labelledby={`v1-${p.id}`} $tone={i % 2 ? 'paper' : undefined} $flip={i % 2 === 1}>
          <Wrap className="grid">
            <div className="media">
              <Frame className="pic">
                <Parallax speed={7} style={{ position: 'absolute', inset: 0 }}>
                  <Photo img={pics[p.id]} sizes="(max-width: 900px) 92vw, 46vw" />
                </Parallax>
              </Frame>
              <span className="big" aria-hidden="true">
                0{i + 1}
              </span>
            </div>
            <div className="copy" data-lottie-hover>
              <div className="tagrow">
                <Label>{p.tag}</Label>
                <LottieIcon name={p.icon} tone="espresso" size={60} />
              </div>
              <h2 id={`v1-${p.id}`}>{p.title}</h2>
              <Lead>{p.body}</Lead>
              <Reveal as="ul" className="items" y={20} stagger={0.05}>
                {p.items.map((it, k) => (
                  <li key={it}>
                    <span>{String(k + 1).padStart(2, '0')}</span>
                    {it}
                  </li>
                ))}
              </Reveal>
              <Btn href={href('contact')}>
                Request {p.tag}
                <span className="dot">
                  <Arrow />
                </span>
              </Btn>
            </div>
          </Wrap>
        </Item>
      ))}

      <Section $tone="ink" aria-labelledby="v1-steps">
        <Wrap>
          <Steps>
            <Label>(04) — Process</Label>
            <Display id="v1-steps">
              Four steps, <Serif>no surprises.</Serif>
            </Display>
            <Reveal as="ol" className="row" y={60} stagger={0.12}>
              {products.process.map((s) => (
                <li key={s.step}>
                  <span className="n">{s.step}</span>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </li>
              ))}
            </Reveal>
          </Steps>
        </Wrap>
      </Section>
    </>
  );
}

const Item = styled(Section)<{ $flip: boolean }>`
  scroll-margin-top: 80px;

  .grid {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    gap: clamp(2rem, 6vw, 6rem);
    align-items: center;
  }

  .media {
    position: relative;
    order: ${(p) => (p.$flip ? 2 : 0)};
  }

  .pic {
    width: 100%;
    aspect-ratio: 4 / 5;
  }

  .big {
    position: absolute;
    ${(p) => (p.$flip ? 'left' : 'right')}: -0.06em;
    bottom: -0.12em;
    ${cond};
    font-weight: 800;
    font-size: clamp(6rem, 14vw, 14rem);
    line-height: 0.8;
    color: ${t.accent};
    pointer-events: none;
  }

  .copy {
    display: grid;
    gap: 1.5rem;
    justify-items: start;
  }

  .tagrow {
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: 100%;
  }

  h2 {
    ${cond};
    font-weight: 700;
    font-size: clamp(3rem, 6.4vw, 6.2rem);
    line-height: 0.88;
  }

  .items {
    list-style: none;
    width: 100%;
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    column-gap: 2rem;
    border-top: 1px solid ${t.ink};
  }

  .items li {
    display: flex;
    gap: 0.9rem;
    align-items: baseline;
    padding: 0.9rem 0;
    border-bottom: 1px solid ${t.line};
    font-weight: 500;

    span {
      font-family: var(--font-mono), monospace;
      font-size: 0.75rem;
      color: ${t.accentInk};
    }
  }

  @media (max-width: 860px) {
    .grid {
      grid-template-columns: minmax(0, 1fr);
    }

    .media {
      order: 0;
    }

    .big {
      right: 0.1em;
      left: auto;
    }
  }

  @media (max-width: 520px) {
    .items {
      grid-template-columns: minmax(0, 1fr);
    }
  }
`;

const Steps = styled.div`
  display: grid;
  gap: 1.5rem;

  ${Display} em {
    color: ${t.accent};
  }

  .row {
    list-style: none;
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    margin-top: clamp(2.5rem, 5vw, 4rem);
    border-top: 1px solid rgba(243, 239, 231, 0.25);
  }

  li {
    display: grid;
    gap: 0.75rem;
    align-content: start;
    padding: 2rem clamp(1rem, 2vw, 2rem) 0 0;
  }

  li + li {
    padding-left: clamp(1rem, 2vw, 2rem);
    border-left: 1px solid rgba(243, 239, 231, 0.25);
  }

  .n {
    ${cond};
    font-weight: 800;
    font-size: clamp(4rem, 7vw, 6.5rem);
    line-height: 0.85;
    color: ${t.accent};
  }

  h3 {
    ${cond};
    font-weight: 700;
    font-size: 2rem;
  }

  p {
    color: rgba(243, 239, 231, 0.72);
  }

  @media (max-width: 860px) {
    .row {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    li:nth-child(3) {
      padding-left: 0;
      border-left: 0;
    }
  }

  @media (max-width: 520px) {
    .row {
      grid-template-columns: minmax(0, 1fr);
    }

    li + li {
      padding-left: 0;
      border-left: 0;
      border-top: 1px solid rgba(243, 239, 231, 0.25);
      margin-top: 2rem;
    }
  }
`;
