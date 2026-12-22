'use client';

import styled from 'styled-components';
import { images } from '@/content/images';
import { about } from '@/content/pages';
import DosageTimeline from '@/motion/DosageTimeline';
import LottieIcon from '@/motion/LottieIcon';
import Parallax from '@/motion/Parallax';
import Reveal from '@/motion/Reveal';
import ScrubText from '@/motion/ScrubText';
import { Photo } from '../shared';
import Molecule from './Molecule';
import PageHero from './PageHero';
import { Display, Frame, grotesk, Label, Lead, Mark, mono, Section, t, Wrap } from './ui';

const img = images.v5;

const milestones = about.timeline.map((m, i) => ({ step: `0${i + 1}`, title: m.year, text: m.text }));

export default function About() {
  return (
    <>
      <PageHero
        label={about.eyebrow}
        lines={['A true', <Mark key="m">partnership.</Mark>]}
        body={about.body}
        img={img.aboutHero}
      />
      <Section $tone="paper" $card aria-labelledby="v5-story">
        <Wrap>
          <Story>
            <Frame className="pic">
              <Parallax speed={6} style={{ position: 'absolute', inset: 0 }}>
                <Photo img={img.aboutStory} sizes="(max-width: 900px) 92vw, 45vw" />
              </Parallax>
            </Frame>
            <div className="copy">
              <Label $on="mint">{about.story.title}</Label>
              <Display id="v5-story" style={{ fontSize: 'clamp(2.6rem, 5vw, 5rem)' }}>
                Made for the people <Mark $c="mint">at the end</Mark> of the chain.
              </Display>
              {about.story.paragraphs.map((p) => (
                <Lead key={p}>{p}</Lead>
              ))}
              <ul className="pills">
                {about.story.pills.map((p, i) => (
                  <li key={p} style={{ background: [t.lilac, t.mint, t.cream, t.orange][i % 4] }}>
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          </Story>
        </Wrap>
      </Section>
      <Section aria-labelledby="v5-journey">
        <Wrap>
          <Journey>
            <div className="intro">
              <Label>Our journey</Label>
              <Display id="v5-journey" style={{ fontSize: 'clamp(2.6rem, 5.5vw, 5.5rem)' }}>
                One route, <Mark>four stops.</Mark>
              </Display>
              <Molecule className="mol" />
            </div>
            <DosageTimeline
              className="tl"
              steps={milestones}
              track="rgba(15,15,18,0.18)"
              line={t.violet}
              capsule={[t.lilac, t.orange]}
            />
          </Journey>
        </Wrap>
      </Section>
      <Section $tone="ink" $card aria-labelledby="v5-values">
        <Wrap>
          <Label $on="mint">Principles</Label>
          <Display id="v5-values" style={{ margin: '1.25rem 0 clamp(2.5rem, 5vw, 4rem)' }}>
            What keeps us <Mark $c="orange">honest.</Mark>
          </Display>
          <Cards forwardedAs="ul" y={50}>
            {about.values.map((v, i) => (
              <li key={v.title} style={{ background: [t.lilac, t.mint, t.paper][i] }} data-lottie-hover>
                <span className="n">0{i + 1}</span>
                <LottieIcon name={v.icon} tone="ink" size={72} />
                <h3>{v.title}</h3>
                <p>{v.body}</p>
              </li>
            ))}
          </Cards>
        </Wrap>
      </Section>
      <Section aria-labelledby="v5-mission">
        <Wrap>
          <Mission>
            <Label $on="mint">{about.trust.eyebrow}</Label>
            <ScrubText as="h2" id="v5-mission" className="title" dim={0.2}>
              {about.mission.title}
            </ScrubText>
            <div className="row">
              <Lead>{about.mission.body}</Lead>
              <Lead>{about.trust.body}</Lead>
            </div>
          </Mission>
        </Wrap>
      </Section>
    </>
  );
}

const Story = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
  gap: clamp(2rem, 5vw, 4.5rem);
  align-items: center;

  .pic {
    width: 100%;
    aspect-ratio: 4 / 5;
    border-radius: 36px 36px 999px 999px;
  }

  .copy {
    display: grid;
    gap: 1.25rem;
  }

  .pills {
    list-style: none;
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
  }

  .pills li {
    padding: 0.65rem 1.1rem;
    border-radius: 999px;
    font-weight: 600;
    box-shadow: inset 0 0 0 1.5px ${t.ink};
  }

  @media (max-width: 860px) {
    grid-template-columns: minmax(0, 1fr);

    .pic {
      aspect-ratio: 4 / 3;
      border-radius: 32px;
    }
  }
`;

const Journey = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: 3rem clamp(2rem, 5vw, 4rem);

  .intro {
    position: sticky;
    top: 120px;
    align-self: start;
    display: grid;
    gap: 1.25rem;
  }

  .mol {
    width: 12rem;
  }

  .tl li {
    min-height: 30vh;
    display: grid;
    align-content: start;
    gap: 0.5rem;
    padding-top: 0.5rem;
    opacity: 0.35;
    transition: opacity 0.5s;

    &[data-on='true'] {
      opacity: 1;
    }
  }

  [data-step-num] {
    ${mono};
    font-weight: 600;
    color: ${t.violet};
  }

  .tl h3 {
    ${grotesk};
    font-size: clamp(2.6rem, 4.6vw, 4.4rem);
  }

  .tl p {
    max-width: 24rem;
    opacity: 0.8;
  }

  @media (max-width: 860px) {
    grid-template-columns: minmax(0, 1fr);

    .intro {
      position: relative;
      top: 0;
    }

    .mol {
      display: none;
    }

    .tl li {
      min-height: 0;
      padding-bottom: 2.5rem;
    }
  }
`;

const Cards = styled(Reveal)`
  list-style: none;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 0.9rem;

  li {
    display: grid;
    align-content: start;
    gap: 1rem;
    min-height: 22rem;
    padding: 1.75rem;
    border-radius: 32px;
    color: ${t.ink};
    transition: transform 0.5s ${t.ease};

    &:hover {
      transform: translateY(-6px) rotate(-1deg);
    }
  }

  .n {
    ${mono};
    font-weight: 600;
  }

  h3 {
    ${grotesk};
    font-size: 2.4rem;
    margin-top: auto;
  }

  @media (max-width: 860px) {
    grid-template-columns: minmax(0, 1fr);

    li {
      min-height: 0;
    }
  }
`;

const Mission = styled.div`
  display: grid;
  gap: 2rem;
  padding: clamp(2rem, 5vw, 4rem);
  border-radius: clamp(28px, 4vw, 48px);
  background: ${t.lilac};

  .title {
    ${grotesk};
    font-size: clamp(2.3rem, 5.4vw, 5.4rem);
    max-width: 16ch;
  }

  .row {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 2rem;
  }

  @media (max-width: 760px) {
    .row {
      grid-template-columns: minmax(0, 1fr);
    }
  }
`;
