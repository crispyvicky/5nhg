'use client';

import styled from 'styled-components';
import { images } from '@/content/images';
import { capabilities } from '@/content/pages';
import LottieIcon from '@/motion/LottieIcon';
import Parallax from '@/motion/Parallax';
import Reveal from '@/motion/Reveal';
import ScrubText from '@/motion/ScrubText';
import { Photo, useVersionLinks } from '../shared';
import PageHero from './PageHero';
import { Arrow, Btn, cond, Display, Frame, Label, Section, Serif, t, Wrap } from './ui';

const img = images.v1;

export default function Capabilities() {
  const { href } = useVersionLinks('v1');
  return (
    <>
      <PageHero
        index="02"
        eyebrow={capabilities.eyebrow}
        lines={['Quality &', <Serif key="s">coordination.</Serif>]}
        body={capabilities.body}
        img={img.capabilitiesHero}
      />

      <Section aria-labelledby="v1-caps">
        <Wrap>
          <List>
            <div className="side">
              <Label>(01) — What we do</Label>
              <Display id="v1-caps" style={{ fontSize: 'clamp(3rem, 6.5vw, 6.5rem)' }}>
                Four ways <Serif>we help.</Serif>
              </Display>
              <Frame className="pic">
                <Parallax speed={6} style={{ position: 'absolute', inset: 0 }}>
                  <Photo img={img.capabilitiesSide} sizes="(max-width: 900px) 92vw, 40vw" />
                </Parallax>
              </Frame>
            </div>
            <Reveal as="ol" className="items" y={50} stagger={0.12}>
              {capabilities.list.map((c, i) => (
                <li key={c.title} data-lottie-hover>
                  <div className="head">
                    <span className="n">0{i + 1}</span>
                    <LottieIcon name={c.icon} tone="espresso" size={56} />
                  </div>
                  <h3>{c.title}</h3>
                  <p>{c.body}</p>
                </li>
              ))}
            </Reveal>
          </List>
        </Wrap>
      </Section>

      <Section $tone="paper" aria-labelledby="v1-value">
        <Wrap>
          <Value>
            <Label>(02) — Long term</Label>
            <Display id="v1-value">
              Creating <Serif>long-term value.</Serif>
            </Display>
            <div className="cols">
              {capabilities.value.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </Value>
        </Wrap>
      </Section>

      <Section $tone="ink" aria-labelledby="v1-resp">
        <Wrap>
          <Resp>
            <Label>(03) — Responsibility</Label>
            <h2 id="v1-resp">{capabilities.responsibility.title}</h2>
            <ScrubText className="scrub" dim={0.22}>
              {capabilities.responsibility.body}
            </ScrubText>
            <Btn href={href('contact')}>
              Work with us
              <span className="dot">
                <Arrow />
              </span>
            </Btn>
          </Resp>
        </Wrap>
      </Section>
    </>
  );
}

const List = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: clamp(2rem, 6vw, 6rem);

  .side {
    position: sticky;
    top: 110px;
    align-self: start;
    display: grid;
    gap: 1.5rem;
  }

  ${Display} em {
    color: ${t.accentInk};
  }

  .pic {
    width: 100%;
    aspect-ratio: 4 / 3;
  }

  .items {
    list-style: none;
    border-top: 1px solid ${t.ink};
  }

  .items li {
    display: grid;
    gap: 1rem;
    padding: 2.5rem 0;
    border-bottom: 1px solid ${t.ink};
  }

  .head {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .n {
    font-family: var(--font-mono), monospace;
    font-size: 0.85rem;
    color: ${t.accentInk};
  }

  h3 {
    ${cond};
    font-weight: 700;
    font-size: clamp(2.6rem, 4.6vw, 4.4rem);
    line-height: 0.88;
  }

  .items p {
    color: ${t.muted};
    font-size: 1.1rem;
    max-width: 30rem;
  }

  @media (max-width: 860px) {
    grid-template-columns: minmax(0, 1fr);

    .side {
      position: relative;
      top: 0;
    }
  }
`;

const Value = styled.div`
  display: grid;
  gap: 1.5rem;

  ${Display} em {
    color: ${t.accentInk};
  }

  .cols {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 2rem 4rem;
    margin-top: 2rem;
    padding-top: 2rem;
    border-top: 1px solid ${t.line};
  }

  .cols p {
    font-size: clamp(1.15rem, 1.6vw, 1.4rem);
    line-height: 1.5;
  }

  .cols p:first-child::first-letter {
    ${cond};
    float: left;
    font-weight: 800;
    font-size: 5.4em;
    line-height: 0.78;
    margin: 0.06em 0.12em 0 0;
    color: ${t.accent};
  }

  @media (max-width: 760px) {
    .cols {
      grid-template-columns: minmax(0, 1fr);
    }
  }
`;

const Resp = styled.div`
  display: grid;
  gap: 2rem;
  justify-items: start;

  h2 {
    ${cond};
    font-weight: 700;
    font-size: clamp(2.8rem, 6.5vw, 6.5rem);
    line-height: 0.9;
    max-width: 18ch;
  }

  .scrub {
    font-size: clamp(1.4rem, 2.8vw, 2.4rem);
    line-height: 1.2;
    letter-spacing: -0.025em;
    max-width: 56rem;
  }
`;
