'use client';

import { useState } from 'react';
import styled from 'styled-components';
import { images } from '@/content/images';
import { about } from '@/content/pages';
import DragRail from '@/motion/DragRail';
import LottieIcon from '@/motion/LottieIcon';
import Reveal from '@/motion/Reveal';
import ScrubText from '@/motion/ScrubText';
import PageHero from './PageHero';
import { Display, It, Kicker, poster, Section, t, Tag, Wrap } from './ui';

const img = images.v2;

export default function About() {
  const [progress, setProgress] = useState(0);
  return (
    <>
      <PageHero
        index={3}
        eyebrow={about.eyebrow}
        lines={['A true', 'partnership', <It key="i">for global supply</It>]}
        body={about.body}
        pill={img.aboutStory}
        img={img.aboutHero}
      />

      <Section $tone="cream" $lift aria-labelledby="v2-story">
        <Wrap>
          <Story>
            <Kicker>{about.story.title}</Kicker>
            <Display id="v2-story" style={{ fontSize: 'clamp(3rem, 8vw, 8rem)' }}>
              Maker, seller, <It>exporter</It>
            </Display>
            <div className="cols">
              {about.story.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <ul className="tags" aria-label="Where we work">
              {about.story.pills.map((p) => (
                <li key={p}>
                  <Tag>{p}</Tag>
                </li>
              ))}
            </ul>
          </Story>
        </Wrap>
      </Section>

      <Section $tone="cobalt" $lift aria-labelledby="v2-trust">
        <Wrap>
          <Trust>
            <Kicker className="k">{about.trust.eyebrow}</Kicker>
            <h2 id="v2-trust">{about.trust.title}</h2>
            <ScrubText className="scrub" dim={0.3}>
              {about.trust.body}
            </ScrubText>
          </Trust>
        </Wrap>
      </Section>

      <Section $tone="paper" $lift aria-labelledby="v2-journey">
        <Wrap>
          <JourneyHead>
            <Display id="v2-journey" style={{ fontSize: 'clamp(3rem, 8vw, 8rem)' }}>
              The <It>journey</It>
            </Display>
            <p>Drag, swipe or use arrow keys</p>
          </JourneyHead>
        </Wrap>
        <Rail label="Company milestones" onProgress={setProgress}>
          {about.timeline.map((m, i) => (
            <li key={m.year}>
              <span className="count">
                {i + 1}/{about.timeline.length}
              </span>
              <h3>{m.year}</h3>
              <p>{m.text}</p>
            </li>
          ))}
        </Rail>
        <Wrap>
          <Bar aria-hidden="true">
            <span style={{ transform: `scaleX(${0.15 + progress * 0.85})` }} />
          </Bar>
        </Wrap>
      </Section>

      <Section $tone="cream" $lift aria-labelledby="v2-values">
        <Wrap>
          <Display id="v2-values" style={{ fontSize: 'clamp(3rem, 8vw, 8rem)', marginBottom: '3rem' }}>
            Our <It>values</It>
          </Display>
          <Values forwardedAs="ul" y={60}>
            {about.values.map((v, i) => (
              <li key={v.title} data-lottie-hover>
                <span className="count">
                  {i + 1}/{about.values.length}
                </span>
                <LottieIcon name={v.icon} tone="cobalt" size={84} />
                <h3>{v.title}</h3>
                <p>{v.body}</p>
              </li>
            ))}
          </Values>
        </Wrap>
      </Section>

      <Section $tone="orange" $lift aria-labelledby="v2-mission" style={{ paddingBottom: 'clamp(6rem, 12vw, 11rem)' }}>
        <Wrap>
          <Mission>
            <Kicker className="k">Mission</Kicker>
            <h2 id="v2-mission">{about.mission.title}</h2>
            <p>{about.mission.body}</p>
          </Mission>
        </Wrap>
      </Section>
    </>
  );
}

const Story = styled.div`
  display: grid;
  gap: 1.75rem;

  ${Display} em {
    color: ${t.cobalt};
  }

  .cols {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 2rem 3rem;
    font-size: clamp(1.1rem, 1.5vw, 1.35rem);
    line-height: 1.5;
  }

  .tags {
    list-style: none;
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
  }

  @media (max-width: 760px) {
    .cols {
      grid-template-columns: minmax(0, 1fr);
    }
  }
`;

const Trust = styled.div`
  display: grid;
  gap: 2rem;

  .k::before {
    background: ${t.orange};
  }

  h2 {
    ${poster};
    font-size: clamp(3rem, 9vw, 9rem);
  }

  .scrub {
    font-size: clamp(1.6rem, 3.6vw, 3.2rem);
    line-height: 1.12;
    letter-spacing: -0.03em;
    font-weight: 500;
    max-width: 66rem;
  }
`;

const JourneyHead = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: flex-end;
  gap: 1rem;
  margin-bottom: 2.5rem;

  ${Display} em {
    color: ${t.cobalt};
  }

  p {
    font-weight: 600;
    font-size: 0.85rem;
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }
`;

const Rail = styled(DragRail)`
  list-style: none;
  gap: 1rem;
  padding: 0.5rem clamp(1rem, 2.5vw, 2rem) 1rem;
  scroll-padding-inline: clamp(1rem, 2.5vw, 2rem);
  scroll-snap-type: x proximity;

  &::-webkit-scrollbar {
    display: none;
  }

  &[data-dragging] {
    cursor: grabbing;
    scroll-snap-type: none;
  }

  li {
    flex: 0 0 min(82vw, 30rem);
    min-height: 24rem;
    display: grid;
    align-content: space-between;
    gap: 2rem;
    padding: 2rem;
    border-radius: 28px;
    background: ${t.cobalt};
    color: #fff;
    scroll-snap-align: start;
  }

  li:nth-child(even) {
    background: ${t.ink};
  }

  .count {
    font-weight: 600;
    font-size: 0.85rem;
  }

  h3 {
    ${poster};
    font-size: clamp(3.6rem, 7vw, 6.5rem);
    color: ${t.orange};
  }

  p {
    font-size: 1.1rem;
  }
`;

const Bar = styled.div`
  height: 4px;
  margin-top: 1.5rem;
  border-radius: 4px;
  background: ${t.line};
  overflow: hidden;

  span {
    display: block;
    height: 100%;
    background: ${t.cobalt};
    transform-origin: left;
    transition: transform 0.3s;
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
    border-radius: 28px;
    background: ${t.paper};
    transition: transform 0.5s ${t.out};

    &:hover {
      transform: translateY(-8px) rotate(-1deg);
    }
  }

  .count {
    font-weight: 600;
    font-size: 0.85rem;
  }

  h3 {
    ${poster};
    font-size: clamp(2.2rem, 3.4vw, 3.2rem);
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
  gap: 2rem;

  .k::before {
    background: ${t.ink};
  }

  h2 {
    ${poster};
    font-size: clamp(3rem, 8.5vw, 9rem);
    max-width: 16ch;
  }

  p {
    font-size: clamp(1.1rem, 1.6vw, 1.4rem);
    max-width: 40rem;
  }
`;
