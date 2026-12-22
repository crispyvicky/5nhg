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
import { Display, Frame, It, Kicker, Pill, PillInner, poster, Section, t, Wrap } from './ui';

const img = images.v2;

export default function Capabilities() {
  const { href } = useVersionLinks('v2');
  return (
    <>
      <PageHero
        index={2}
        eyebrow={capabilities.eyebrow}
        lines={['Quality,', 'coordination', <It key="i">&amp; innovation</It>]}
        body={capabilities.body}
        pill={img.capabilitiesSide}
        img={img.capabilitiesHero}
      />

      <Section $tone="cream" $lift aria-labelledby="v2-caps">
        <Wrap>
          <Display id="v2-caps" style={{ fontSize: 'clamp(3rem, 8vw, 8rem)', marginBottom: '3rem' }}>
            What we <It>do best</It>
          </Display>
          <Grid forwardedAs="ul" y={60} stagger={0.1}>
            {capabilities.list.map((c, i) => (
              <li key={c.title} data-lottie-hover>
                <div className="top">
                  <span className="count">
                    {i + 1}/{capabilities.list.length}
                  </span>
                  <LottieIcon name={c.icon} tone="cobalt" size={64} />
                </div>
                <h3>{c.title}</h3>
                <p>{c.body}</p>
              </li>
            ))}
          </Grid>
        </Wrap>
      </Section>

      <Section $tone="paper" $lift aria-labelledby="v2-value">
        <Wrap>
          <Value>
            <Frame className="pic">
              <Parallax speed={6} style={{ position: 'absolute', inset: 0 }}>
                <Photo img={img.homeQuality} sizes="(max-width: 860px) 92vw, 45vw" />
              </Parallax>
            </Frame>
            <div className="copy">
              <Kicker>Long-term value</Kicker>
              <h2 id="v2-value">{capabilities.value.title}</h2>
              {capabilities.value.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </Value>
        </Wrap>
      </Section>

      <Section $tone="cobalt" $lift aria-labelledby="v2-resp" style={{ paddingBottom: 'clamp(6rem, 12vw, 11rem)' }}>
        <Wrap>
          <Resp>
            <Kicker className="k">Responsibility</Kicker>
            <h2 id="v2-resp">{capabilities.responsibility.title}</h2>
            <ScrubText className="scrub" dim={0.3}>
              {capabilities.responsibility.body}
            </ScrubText>
            <Pill href={href('contact')} $on="orange">
              <PillInner>Work with us</PillInner>
            </Pill>
          </Resp>
        </Wrap>
      </Section>
    </>
  );
}

const Grid = styled(Reveal)`
  list-style: none;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1rem;

  li {
    display: grid;
    gap: 1rem;
    align-content: start;
    min-height: 20rem;
    padding: 2rem;
    border-radius: 28px;
    background: ${t.paper};
    transition: background 0.45s ${t.out}, color 0.45s;

    &:hover {
      background: ${t.ink};
      color: ${t.paper};
    }
  }

  .top {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .count {
    font-weight: 600;
    font-size: 0.85rem;
  }

  h3 {
    ${poster};
    font-size: clamp(2.6rem, 4.6vw, 4.6rem);
    margin-top: auto;
  }

  p {
    opacity: 0.8;
    max-width: 30rem;
  }

  @media (max-width: 760px) {
    grid-template-columns: minmax(0, 1fr);

    li {
      min-height: 0;
    }
  }
`;

const Value = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: clamp(2rem, 5vw, 4rem);
  align-items: center;

  .pic {
    width: 100%;
    aspect-ratio: 4 / 5;
  }

  .copy {
    display: grid;
    gap: 1.5rem;
  }

  h2 {
    ${poster};
    font-size: clamp(3rem, 6.5vw, 6.5rem);
  }

  .copy > p {
    font-size: 1.15rem;
    color: ${t.muted};
  }

  @media (max-width: 860px) {
    grid-template-columns: minmax(0, 1fr);
  }
`;

const Resp = styled.div`
  display: grid;
  gap: 2rem;
  justify-items: start;

  .k::before {
    background: ${t.orange};
  }

  h2 {
    ${poster};
    font-size: clamp(3rem, 8vw, 8rem);
    max-width: 18ch;
  }

  .scrub {
    font-size: clamp(1.5rem, 3vw, 2.6rem);
    line-height: 1.15;
    letter-spacing: -0.03em;
    font-weight: 500;
    max-width: 60rem;
  }
`;
