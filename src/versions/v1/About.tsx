'use client';

import styled from 'styled-components';
import LogoMark from '@/components/Brand/LogoMark';
import { images } from '@/content/images';
import { about } from '@/content/pages';
import CircularText from '@/motion/CircularText';
import HorizontalScroll from '@/motion/HorizontalScroll';
import LottieIcon from '@/motion/LottieIcon';
import Parallax from '@/motion/Parallax';
import Reveal from '@/motion/Reveal';
import ScrubText from '@/motion/ScrubText';
import { Photo } from '../shared';
import PageHero from './PageHero';
import { cond, Display, Frame, Label, Section, Serif, t, Wrap } from './ui';

const img = images.v1;

export default function About() {
  return (
    <>
      <PageHero
        index="03"
        eyebrow={about.eyebrow}
        lines={['A true partnership', <Serif key="s">for global supply.</Serif>]}
        body={about.body}
        img={img.aboutHero}
      />

      <Section aria-labelledby="v1-story">
        <Wrap>
          <Story>
            <Frame className="pic">
              <Parallax speed={7} style={{ position: 'absolute', inset: 0 }}>
                <Photo img={img.aboutStory} sizes="(max-width: 900px) 92vw, 40vw" />
              </Parallax>
            </Frame>
            <div className="copy">
              <Label>(01) — {about.story.title}</Label>
              <Display id="v1-story" style={{ fontSize: 'clamp(3rem, 7vw, 7rem)' }}>
                Manufacturer, seller <Serif>&amp; exporter.</Serif>
              </Display>
              {about.story.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
              <ul className="pills">
                {about.story.pills.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
          </Story>
        </Wrap>
      </Section>

      <Section $tone="ink" aria-labelledby="v1-trust">
        <Wrap>
          <Trust>
            <Label>(02) — {about.trust.eyebrow}</Label>
            <h2 id="v1-trust">
              {about.trust.title.replace('open markets.', '')}
              <Serif>open markets.</Serif>
            </h2>
            <ScrubText className="scrub" dim={0.2}>
              {about.trust.body}
            </ScrubText>
          </Trust>
        </Wrap>
      </Section>

      <Timeline label="Our journey" className="tl" trackClassName="track">
        <div className="intro">
          <Label>(03) — Milestones</Label>
          <h2>
            Four hubs, <Serif>one path.</Serif>
          </h2>
        </div>
        {about.timeline.map((m, i) => (
          <article key={m.year} className="card" tabIndex={0} aria-label={`${m.year}: ${m.text}`}>
            <span className="n">0{i + 1}</span>
            <h3>{m.year}</h3>
            <p>{m.text}</p>
          </article>
        ))}
      </Timeline>

      <Section $tone="paper" aria-labelledby="v1-values">
        <Wrap>
          <Label>(04) — Values</Label>
          <Display id="v1-values" style={{ margin: '1.5rem 0 clamp(3rem, 6vw, 5rem)' }}>
            Principles <Serif>we keep.</Serif>
          </Display>
          <Values forwardedAs="ul" y={50}>
            {about.values.map((v) => (
              <li key={v.title} data-lottie-hover>
                <LottieIcon name={v.icon} tone="espresso" size={80} />
                <h3>{v.title}</h3>
                <p>{v.body}</p>
              </li>
            ))}
          </Values>
        </Wrap>
      </Section>

      <Section aria-labelledby="v1-mission">
        <Wrap>
          <Mission>
            <CircularText text="Mission • people • partners • planet • " size={150}>
              <LogoMark size={44} />
            </CircularText>
            <h2 id="v1-mission">{about.mission.title}</h2>
            <p>{about.mission.body}</p>
          </Mission>
        </Wrap>
      </Section>
    </>
  );
}

const Story = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 0.85fr) minmax(0, 1.15fr);
  gap: clamp(2rem, 6vw, 6rem);
  align-items: center;

  .pic {
    width: 100%;
    aspect-ratio: 3 / 4;
  }

  .copy {
    display: grid;
    gap: 1.5rem;
  }

  ${Display} em {
    color: ${t.accentInk};
  }

  .copy > p {
    color: ${t.muted};
    font-size: 1.1rem;
    max-width: 34rem;
  }

  .pills {
    list-style: none;
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
  }

  .pills li {
    padding: 0.55rem 1rem;
    border-radius: 999px;
    box-shadow: inset 0 0 0 1px ${t.ink};
    font-size: 0.9rem;
    font-weight: 500;
  }

  @media (max-width: 860px) {
    grid-template-columns: minmax(0, 1fr);
  }
`;

const Trust = styled.div`
  display: grid;
  gap: 2rem;

  h2 {
    ${cond};
    font-weight: 700;
    font-size: clamp(3rem, 8vw, 8rem);
    line-height: 0.88;
  }

  h2 em {
    color: ${t.accent};
  }

  .scrub {
    font-size: clamp(1.6rem, 3.4vw, 3rem);
    line-height: 1.15;
    letter-spacing: -0.03em;
    max-width: 62rem;
  }
`;

const Timeline = styled(HorizontalScroll)`
  background: ${t.bg};

  .track {
    align-items: stretch;
    gap: 1.25rem;
    padding: clamp(5rem, 10vw, 8rem) clamp(1rem, 4vw, 3rem);
  }

  .intro {
    width: min(80vw, 30rem);
    display: grid;
    align-content: center;
    gap: 1.5rem;
    padding-right: 2rem;
  }

  .intro h2 {
    ${cond};
    font-weight: 700;
    font-size: clamp(3rem, 7vw, 6.5rem);
    line-height: 0.88;
  }

  .intro em {
    color: ${t.accentInk};
  }

  .card {
    width: min(80vw, 28rem);
    min-height: 26rem;
    display: grid;
    align-content: space-between;
    gap: 2rem;
    padding: 2rem;
    border-radius: 24px;
    background: ${t.paper};
    box-shadow: inset 0 0 0 1px ${t.line};
    transition: background 0.5s ${t.ease}, color 0.5s;

    &:hover,
    &:focus-visible {
      background: ${t.ink};
      color: ${t.paper};
    }
  }

  .card:nth-child(odd) {
    margin-top: 3rem;
  }

  .n {
    font-family: var(--font-mono), monospace;
    font-size: 0.8rem;
    color: ${t.accentInk};
  }

  .card:hover .n,
  .card:focus-visible .n {
    color: ${t.accent};
  }

  .card h3 {
    ${cond};
    font-weight: 700;
    font-size: clamp(3.4rem, 6vw, 5.5rem);
    line-height: 0.85;
  }

  .card p {
    font-size: 1.05rem;
    max-width: 22rem;
  }
`;

const Values = styled(Reveal)`
  list-style: none;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1rem;

  li {
    display: grid;
    gap: 1rem;
    align-content: start;
    padding: 2rem;
    border-radius: 24px;
    background: ${t.bg};
  }

  h3 {
    ${cond};
    font-weight: 700;
    font-size: clamp(2rem, 3vw, 2.8rem);
    line-height: 0.9;
  }

  p {
    color: ${t.muted};
  }

  @media (max-width: 860px) {
    grid-template-columns: minmax(0, 1fr);
  }
`;

const Mission = styled.div`
  display: grid;
  justify-items: center;
  text-align: center;
  gap: 2rem;

  h2 {
    font-family: var(--font-serif), Georgia, serif;
    font-style: italic;
    font-weight: 400;
    font-size: clamp(2.4rem, 5.6vw, 5.4rem);
    line-height: 1.02;
    letter-spacing: -0.025em;
    max-width: 60rem;
  }

  p {
    color: ${t.muted};
    max-width: 38rem;
    font-size: 1.1rem;
  }
`;
