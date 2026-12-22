'use client';

import styled from 'styled-components';
import { images } from '@/content/images';
import { about } from '@/content/pages';
import Reveal from '@/motion/Reveal';
import { GroupCards, NodeMap, PageHero, Split } from './Sections';
import { Chip, Eyebrow, glass, H2, Head, head, Lead, mono, Section, t, Wrap } from './ui';

const img = images.v6;

export default function About() {
  return (
    <>
      <PageHero eyebrow={about.eyebrow} title={about.title} body={about.body} img={img.aboutHero} />

      <Section $tone="white" aria-labelledby="v6-story">
        <Wrap>
          <Split img={img.aboutStory} flip>
            <Eyebrow>{about.story.title}</Eyebrow>
            <H2 id="v6-story">One call for the full product chain.</H2>
            {about.story.paragraphs.map((p) => (
              <Lead key={p.slice(0, 24)}>{p}</Lead>
            ))}
            <ul className="pills" style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', listStyle: 'none' }}>
              {about.story.pills.map((p) => (
                <li key={p}>
                  <Chip>{p}</Chip>
                </li>
              ))}
            </ul>
          </Split>
        </Wrap>
      </Section>

      <Section aria-labelledby="v6-values">
        <Wrap>
          <Head>
            <div>
              <Eyebrow>{about.trust.eyebrow}</Eyebrow>
              <H2 id="v6-values">{about.trust.title}</H2>
            </div>
            <Lead>{about.trust.body}</Lead>
          </Head>
          <Values forwardedAs="ul" y={30}>
            {about.values.map((v, i) => (
              <li key={v.title}>
                <span className="n">{String(i + 1).padStart(2, '0')}</span>
                <h3>{v.title}</h3>
                <p>{v.body}</p>
              </li>
            ))}
          </Values>
          <Mission>
            <h3>{about.mission.title}</h3>
            <p>{about.mission.body}</p>
          </Mission>
        </Wrap>
      </Section>

      <Section $tone="white" aria-labelledby="v6-timeline">
        <Wrap>
          <Head>
            <div>
              <Eyebrow>Milestones</Eyebrow>
              <H2 id="v6-timeline">From origin to three hubs.</H2>
            </div>
          </Head>
          <Steps forwardedAs="ol" y={24}>
            {about.timeline.map((s) => (
              <li key={s.year}>
                <span className="y">{s.year}</span>
                <p>{s.text}</p>
              </li>
            ))}
          </Steps>
        </Wrap>
      </Section>

      <NodeMap id="network" />
      <GroupCards />
    </>
  );
}

const Values = styled(Reveal)`
  list-style: none;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1rem;

  li {
    ${glass};
    display: grid;
    align-content: start;
    gap: 0.8rem;
    padding: clamp(1.5rem, 3vw, 2rem);
    border-radius: 24px;
  }

  .n {
    font-family: var(--font-mono), monospace;
    font-size: 0.8rem;
    color: ${t.orangeInk};
  }

  h3 {
    ${head};
    font-size: 1.6rem;
  }

  p {
    color: ${t.slate};
    line-height: 1.6;
  }

  @media (max-width: 860px) {
    grid-template-columns: minmax(0, 1fr);
  }
`;

const Mission = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: 1.5rem 3rem;
  margin-top: 1rem;
  padding: clamp(1.75rem, 4vw, 3rem);
  border-radius: 24px;
  background: ${t.obsidian};
  color: ${t.alabaster};

  h3 {
    ${head};
    font-size: clamp(1.8rem, 3.4vw, 2.8rem);
  }

  p {
    color: ${t.mist};
    line-height: 1.65;
    align-self: end;
  }

  @media (max-width: 860px) {
    grid-template-columns: minmax(0, 1fr);
  }
`;

const Steps = styled(Reveal)`
  list-style: none;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  border-top: 1px solid ${t.lineStrong};

  li {
    display: grid;
    gap: 0.75rem;
    align-content: start;
    padding: 1.5rem 1.5rem 0 0;
    position: relative;

    &::before {
      content: '';
      position: absolute;
      top: -4px;
      left: 0;
      width: 7px;
      height: 7px;
      border-radius: 50%;
      background: ${t.orange};
    }
  }

  .y {
    ${mono};
    color: ${t.obsidian};
  }

  p {
    color: ${t.slate};
    line-height: 1.6;
  }

  @media (max-width: 860px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    row-gap: 1.5rem;
  }

  @media (max-width: 480px) {
    grid-template-columns: minmax(0, 1fr);
  }
`;
