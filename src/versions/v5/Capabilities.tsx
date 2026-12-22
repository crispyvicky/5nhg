'use client';

import styled from 'styled-components';
import { images } from '@/content/images';
import { capabilities } from '@/content/pages';
import LottieIcon from '@/motion/LottieIcon';
import Parallax from '@/motion/Parallax';
import Reveal from '@/motion/Reveal';
import ScrubText from '@/motion/ScrubText';
import { Photo } from '../shared';
import Flow from './Flow';
import Molecule from './Molecule';
import PageHero from './PageHero';
import { Display, Frame, grotesk, Label, Lead, Mark, mono, Section, t, Wrap } from './ui';

const img = images.v5;
const tones = [t.lilac, t.mint, t.orange, t.paper];

export default function Capabilities() {
  return (
    <>
      <PageHero
        label={capabilities.eyebrow}
        lines={['Care,', <Mark key="m" $c="mint">coordinated.</Mark>]}
        body={capabilities.body}
        img={img.capabilitiesHero}
      />
      <Section $tone="ink" $card aria-labelledby="v5-caps">
        <Wrap>
          <Label $on="mint">What we do best</Label>
          <Display id="v5-caps" style={{ margin: '1.25rem 0 clamp(2.5rem, 5vw, 4rem)' }}>
            Four strengths, <Mark>one team.</Mark>
          </Display>
          <Grid forwardedAs="ul" y={50}>
            {capabilities.list.map((c, i) => (
              <li key={c.title} style={{ background: tones[i] }} data-lottie-hover>
                <div className="icon">
                  <LottieIcon name={c.icon} tone="ink" size={72} />
                </div>
                <span className="n">0{i + 1}</span>
                <h3>{c.title}</h3>
                <p>{c.body}</p>
              </li>
            ))}
          </Grid>
        </Wrap>
      </Section>
      <Section aria-labelledby="v5-flow">
        <Wrap>
          <div style={{ display: 'grid', gap: '1.25rem', marginBottom: 'clamp(2.5rem, 5vw, 4rem)' }}>
            <Label>Connected supply</Label>
            <Display id="v5-flow">
              Maker, us, <Mark $c="mint">you.</Mark>
            </Display>
          </div>
          <Flow />
        </Wrap>
      </Section>
      <Section $tone="paper" $card aria-labelledby="v5-value">
        <Wrap>
          <Split>
            <div className="copy">
              <Label $on="mint">Long-term value</Label>
              <Display id="v5-value" style={{ fontSize: 'clamp(2.6rem, 5vw, 5rem)' }}>
                {capabilities.value.title}
              </Display>
              {capabilities.value.paragraphs.map((p) => (
                <Lead key={p}>{p}</Lead>
              ))}
            </div>
            <Frame className="pic">
              <Parallax speed={6} style={{ position: 'absolute', inset: 0 }}>
                <Photo img={img.capabilitiesSide} sizes="(max-width: 900px) 92vw, 45vw" />
              </Parallax>
            </Frame>
          </Split>
        </Wrap>
      </Section>
      <Section aria-labelledby="v5-resp" style={{ marginBottom: 'clamp(0.5rem, 1.2vw, 1rem)' }}>
        <Wrap>
          <Resp>
            <div>
              <Label $on="paper">Responsibility</Label>
              <ScrubText as="h2" id="v5-resp" className="title" dim={0.2}>
                {capabilities.responsibility.title}
              </ScrubText>
              <Lead>{capabilities.responsibility.body}</Lead>
            </div>
            <Molecule className="mol" />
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
  gap: 0.9rem;

  li {
    position: relative;
    display: grid;
    align-content: start;
    gap: 0.9rem;
    min-height: 20rem;
    padding: clamp(1.5rem, 3vw, 2.5rem);
    border-radius: 36px;
    color: ${t.ink};
    transition: transform 0.5s ${t.ease};

    &:hover {
      transform: translateY(-6px);
    }
  }

  .icon {
    position: absolute;
    top: 1.25rem;
    right: 1.25rem;
    display: grid;
    place-items: center;
    width: 6.5rem;
    aspect-ratio: 1;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.55);
  }

  .n {
    ${mono};
    font-weight: 700;
  }

  h3 {
    ${grotesk};
    font-size: clamp(2.2rem, 3.6vw, 3.4rem);
    margin-top: auto;
    max-width: 12ch;
  }

  p {
    max-width: 28rem;
  }

  @media (max-width: 760px) {
    grid-template-columns: minmax(0, 1fr);
  }
`;

const Split = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: clamp(2rem, 5vw, 4.5rem);
  align-items: center;

  .copy {
    display: grid;
    gap: 1.25rem;
  }

  .pic {
    width: 100%;
    aspect-ratio: 4 / 5;
    border-radius: 999px 999px 36px 36px;
  }

  @media (max-width: 860px) {
    grid-template-columns: minmax(0, 1fr);

    .pic {
      aspect-ratio: 4 / 3;
      border-radius: 32px;
    }
  }
`;

const Resp = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  gap: 2rem;
  align-items: center;
  padding: clamp(2rem, 5vw, 4rem);
  border-radius: clamp(28px, 4vw, 48px);
  background: ${t.mint};

  > div {
    display: grid;
    gap: 1.5rem;
  }

  .title {
    ${grotesk};
    font-size: clamp(2.4rem, 5.6vw, 5.6rem);
    max-width: 18ch;
  }

  .mol {
    width: clamp(10rem, 20vw, 17rem);
  }

  @media (max-width: 760px) {
    grid-template-columns: minmax(0, 1fr);

    .mol {
      width: 9rem;
      justify-self: end;
    }
  }
`;
