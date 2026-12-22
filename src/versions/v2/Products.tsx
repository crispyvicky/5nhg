'use client';

import styled from 'styled-components';
import { images } from '@/content/images';
import { products } from '@/content/pages';
import LottieIcon from '@/motion/LottieIcon';
import Parallax from '@/motion/Parallax';
import Reveal from '@/motion/Reveal';
import { Photo, useVersionLinks } from '../shared';
import PageHero from './PageHero';
import { Display, Frame, It, Kicker, Lead, Pill, PillInner, poster, Section, t, Tag, Wrap } from './ui';

const img = images.v2;
const pics = { apis: img.apis, intermediates: img.intermediates, pellets: img.pellets };
const tones = ['paper', 'cream', 'paper'] as const;

export default function Products() {
  const { href } = useVersionLinks('v2');
  return (
    <>
      <PageHero
        index={1}
        eyebrow={products.eyebrow}
        lines={['APIs,', 'intermediates', <It key="i">&amp; pellets</It>]}
        body={products.body}
        pill={img.pellets}
        img={img.productsHero}
      />

      {products.list.map((p, i) => (
        <Item key={p.id} id={p.id} $tone={tones[i]} $lift aria-labelledby={`v2-${p.id}`}>
          <Wrap>
            <div className="head">
              <span className="count">
                {i + 1}/{products.list.length}
              </span>
              <Tag>{p.tag}</Tag>
            </div>
            <h2 id={`v2-${p.id}`}>{p.title}</h2>
            <div className="grid">
              <Frame className="pic">
                <Parallax speed={7} style={{ position: 'absolute', inset: 0 }}>
                  <Photo img={pics[p.id]} sizes="(max-width: 860px) 92vw, 55vw" />
                </Parallax>
              </Frame>
              <div className="copy" data-lottie-hover>
                <LottieIcon name={p.icon} tone="cobalt" size={72} />
                <Lead>{p.body}</Lead>
                <Reveal as="ul" className="items" y={20} stagger={0.05}>
                  {p.items.map((it) => (
                    <li key={it}>{it}</li>
                  ))}
                </Reveal>
                <Pill href={href('contact')} $on="cobalt">
                  <PillInner>Request {p.tag}</PillInner>
                </Pill>
              </div>
            </div>
          </Wrap>
        </Item>
      ))}

      <Section $tone="ink" $lift aria-labelledby="v2-process" style={{ paddingBottom: 'clamp(6rem, 12vw, 11rem)' }}>
        <Wrap>
          <Kicker>Process</Kicker>
          <Display id="v2-process" style={{ margin: '1.5rem 0 3rem', fontSize: 'clamp(3rem, 9vw, 9rem)' }}>
            Four steps, <It style={{ color: t.orange }}>zero guesswork</It>
          </Display>
          <Steps forwardedAs="ol" y={60} stagger={0.1}>
            {products.process.map((s) => (
              <li key={s.step}>
                <span className="n">{s.step}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </Steps>
        </Wrap>
      </Section>
    </>
  );
}

const Item = styled(Section)`
  scroll-margin-top: 70px;

  .head {
    display: flex;
    align-items: center;
    gap: 1rem;
  }

  .count {
    font-weight: 600;
    font-size: 0.85rem;
  }

  h2 {
    ${poster};
    font-size: clamp(3rem, 9vw, 9.5rem);
    margin: 1.25rem 0 clamp(2rem, 4vw, 3rem);
  }

  .grid {
    display: grid;
    grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr);
    gap: clamp(1.5rem, 4vw, 3.5rem);
    align-items: start;
  }

  .pic {
    width: 100%;
    aspect-ratio: 4 / 3;
  }

  .copy {
    display: grid;
    gap: 1.5rem;
    justify-items: start;
  }

  .items {
    list-style: none;
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
  }

  .items li {
    padding: 0.6rem 1rem;
    border-radius: 999px;
    background: ${t.ink};
    color: ${t.paper};
    font-weight: 500;
    font-size: 0.95rem;
    transition: background 0.3s;

    &:hover {
      background: ${t.cobalt};
    }
  }

  @media (max-width: 860px) {
    .grid {
      grid-template-columns: minmax(0, 1fr);
    }
  }
`;

const Steps = styled(Reveal)`
  list-style: none;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 1rem;

  li {
    display: grid;
    gap: 0.75rem;
    align-content: start;
    padding: 1.75rem;
    border-radius: 26px;
    background: rgba(244, 241, 234, 0.06);
    box-shadow: inset 0 0 0 1px rgba(244, 241, 234, 0.18);
    transition: background 0.4s, color 0.4s;

    &:hover {
      background: ${t.orange};
      color: ${t.ink};
    }
  }

  .n {
    display: grid;
    place-items: center;
    width: 64px;
    height: 64px;
    border-radius: 50%;
    background: ${t.cobalt};
    color: #fff;
    ${poster};
    font-size: 1.8rem;
    line-height: 1;
  }

  h3 {
    ${poster};
    font-size: 2.4rem;
  }

  p {
    opacity: 0.85;
  }

  @media (max-width: 960px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: 540px) {
    grid-template-columns: minmax(0, 1fr);
  }
`;
