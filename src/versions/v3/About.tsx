'use client';

import { useRef } from 'react';
import styled from 'styled-components';
import { images } from '@/content/images';
import { about } from '@/content/pages';
import { gsap, useGSAP } from '@/motion/gsap';
import LottieIcon from '@/motion/LottieIcon';
import Parallax from '@/motion/Parallax';
import Reveal from '@/motion/Reveal';
import ScrubText from '@/motion/ScrubText';
import { Photo } from '../shared';
import PageHero from './PageHero';
import { check, Display, Eyebrow, Hi, Lead, mono, Panel, Section, t, tech, Wrap } from './ui';

const img = images.v3;

export default function About() {
  return (
    <>
      <PageHero
        crumb="About"
        eyebrow={about.eyebrow}
        lines={['A true', <em key="e">partnership.</em>]}
        body={about.body}
        img={img.aboutHero}
        caption="FIG. 01 — Where the supply chain begins"
        specs={[
          { k: 'Headquarters', v: 'Dubai' },
          { k: 'Regional', v: 'US · EU' },
          { k: 'Network', v: 'India' },
          { k: 'Categories', v: '03' },
        ]}
      />
      <Story />
      <Timeline />
      <Values />
      <Mission />
    </>
  );
}

function Story() {
  return (
    <Section aria-labelledby="v3-story" $tone="graphite">
      <Wrap>
        <StoryGrid>
          <Panel className="pic">
            <Parallax speed={6} style={{ position: 'absolute', inset: 0 }}>
              <Photo img={img.aboutStory} sizes="(max-width: 900px) 92vw, 45vw" />
            </Parallax>
            <span className="tag">FIG. 02</span>
          </Panel>
          <div className="copy">
            <Eyebrow>{about.story.title}</Eyebrow>
            <Display id="v3-story" style={{ fontSize: 'clamp(2.6rem, 5vw, 5rem)' }}>
              From manufacturer <Hi>floor</Hi> to patient.
            </Display>
            {about.story.paragraphs.map((p) => (
              <Lead key={p}>{p}</Lead>
            ))}
            <ul className="chips">
              {about.story.pills.map((p, i) => (
                <li key={p}>
                  <span>0{i + 1}</span>
                  {p}
                </li>
              ))}
            </ul>
          </div>
        </StoryGrid>
      </Wrap>
    </Section>
  );
}

function Timeline() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      const track = el.querySelector<HTMLElement>('[data-track]');
      if (!track) return;
      const mm = gsap.matchMedia();
      mm.add('(min-width: 900px) and (prefers-reduced-motion: no-preference)', () => {
        const dist = () => Math.max(0, track.scrollWidth - window.innerWidth);
        gsap.to(track, {
          x: () => -dist(),
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top top',
            end: () => `+=${dist()}`,
            pin: true,
            scrub: 0.6,
            invalidateOnRefresh: true,
          },
        });
        gsap.fromTo(
          el.querySelector('[data-bar]'),
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: { trigger: el, start: 'top top', end: () => `+=${dist()}`, scrub: true },
          }
        );
      });
      return () => mm.revert();
    },
    { scope: root }
  );

  return (
    <Rail ref={root} aria-labelledby="v3-timeline">
      <div className="head">
        <Wrap className="row">
          <Eyebrow>Milestones</Eyebrow>
          <h2 id="v3-timeline">
            Four hubs, <Hi>one route.</Hi>
          </h2>
          <div className="bar" aria-hidden="true">
            <span data-bar />
          </div>
        </Wrap>
      </div>
      <ol data-track className="track">
        {about.timeline.map((m, i) => (
          <li key={m.year}>
            <span className="i">
              {String(i + 1).padStart(2, '0')} / {String(about.timeline.length).padStart(2, '0')}
            </span>
            <h3>{m.year}</h3>
            <p>{m.text}</p>
            <div className="flag" aria-hidden="true" />
          </li>
        ))}
      </ol>
    </Rail>
  );
}

function Values() {
  return (
    <Section aria-labelledby="v3-values">
      <Wrap>
        <Eyebrow>Principles</Eyebrow>
        <Display id="v3-values" style={{ margin: '1.25rem 0 clamp(2.5rem, 5vw, 4rem)' }}>
          What we <Hi>stand on.</Hi>
        </Display>
        <Cells forwardedAs="ul" y={40}>
          {about.values.map((v, i) => (
            <Panel as="li" key={v.title} data-lottie-hover>
              <span className="i">0{i + 1}</span>
              <LottieIcon name={v.icon} tone="titanium" size={64} />
              <h3>{v.title}</h3>
              <p>{v.body}</p>
            </Panel>
          ))}
        </Cells>
      </Wrap>
    </Section>
  );
}

function Mission() {
  return (
    <Section aria-labelledby="v3-mission" $tone="graphite">
      <Wrap>
        <MissionBox>
          <Eyebrow>{about.trust.eyebrow}</Eyebrow>
          <ScrubText as="h2" id="v3-mission" className="title" dim={0.15}>
            {about.mission.title}
          </ScrubText>
          <div className="row">
            <Lead>{about.mission.body}</Lead>
            <Lead>{about.trust.body}</Lead>
          </div>
          <div className="flag" aria-hidden="true" />
        </MissionBox>
      </Wrap>
    </Section>
  );
}

const StoryGrid = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: clamp(2rem, 5vw, 4.5rem);
  align-items: center;

  .pic {
    width: 100%;
    aspect-ratio: 4 / 5;
    overflow: hidden;
  }

  .tag {
    position: absolute;
    left: 1rem;
    bottom: 1rem;
    ${mono};
    padding: 0.4rem 0.7rem;
    background: rgba(11, 12, 14, 0.7);
  }

  .copy {
    display: grid;
    gap: 1.25rem;
  }

  .chips {
    list-style: none;
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    border-top: 1px solid ${t.line};
    margin-top: 0.5rem;
  }

  .chips li {
    display: flex;
    gap: 0.75rem;
    padding: 0.9rem 0;
    border-bottom: 1px solid ${t.line};
    ${tech};
    font-weight: 600;
    font-size: 1.3rem;

    span {
      ${mono};
      color: ${t.orange};
      padding-top: 0.3rem;
    }
  }

  @media (max-width: 860px) {
    grid-template-columns: minmax(0, 1fr);

    .pic {
      aspect-ratio: 4 / 3;
    }
  }
`;

const Rail = styled.section`
  border-top: 1px solid ${t.line};
  background: ${t.carbon};
  overflow: hidden;

  .head {
    padding-top: calc(60px + clamp(2rem, 5vw, 4rem));
  }

  .row {
    display: grid;
    gap: 1rem;
  }

  h2 {
    ${tech};
    font-weight: 700;
    font-size: clamp(2.6rem, 6vw, 6rem);
    line-height: 0.9;
  }

  .bar {
    height: 2px;
    background: ${t.line};
    margin-top: 1rem;

    span {
      display: block;
      height: 100%;
      background: ${t.orange};
      transform-origin: 0 50%;
    }
  }

  .track {
    list-style: none;
    display: flex;
    gap: 1rem;
    width: max-content;
    padding: clamp(2rem, 4vw, 3rem) clamp(1rem, 2.5vw, 2rem) clamp(3rem, 6vw, 5rem);
  }

  .track li {
    position: relative;
    display: grid;
    grid-template-rows: auto 1fr auto auto;
    gap: 1rem;
    width: min(42vw, 36rem);
    min-height: 52vh;
    padding: 2rem;
    border: 1px solid ${t.line};
    background: ${t.graphite};
  }

  .i {
    ${mono};
    color: ${t.orange};
  }

  h3 {
    ${tech};
    font-weight: 800;
    font-size: clamp(3.4rem, 7vw, 7rem);
    line-height: 0.85;
    align-self: end;
  }

  .track p {
    color: ${t.muted};
    max-width: 26rem;
  }

  .flag {
    height: 16px;
    ${check(8, 'rgba(200, 204, 209, 0.2)')};
  }

  @media (max-width: 899px) {
    .track {
      width: auto;
      flex-direction: column;
    }

    .track li {
      width: 100%;
      min-height: 0;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .track {
      width: auto;
      flex-wrap: wrap;
    }

    .track li {
      flex: 1 1 18rem;
    }
  }
`;

const Cells = styled(Reveal)`
  list-style: none;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1rem;

  li {
    display: grid;
    align-content: start;
    gap: 1rem;
    padding: 2rem 1.75rem;
    background: ${t.graphite};
    transition: background 0.4s;

    &:hover {
      background: ${t.steel};
    }
  }

  .i {
    ${mono};
    color: ${t.orange};
  }

  h3 {
    ${tech};
    font-weight: 700;
    font-size: 2rem;
  }

  p {
    color: ${t.muted};
  }

  @media (max-width: 860px) {
    grid-template-columns: minmax(0, 1fr);
  }
`;

const MissionBox = styled.div`
  display: grid;
  gap: 2rem;

  .title {
    ${tech};
    font-weight: 600;
    font-size: clamp(2.4rem, 6vw, 6.4rem);
    line-height: 0.92;
    max-width: 70rem;
  }

  .row {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 2rem;
    padding-top: 2rem;
    border-top: 1px solid ${t.line};
  }

  .flag {
    height: 28px;
    ${check(14, 'rgba(255, 106, 26, 0.5)')};
  }

  @media (max-width: 760px) {
    .row {
      grid-template-columns: minmax(0, 1fr);
    }
  }
`;
