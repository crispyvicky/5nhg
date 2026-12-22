'use client';

import styled from 'styled-components';
import { images } from '@/content/images';
import { capabilities, qualityPillars } from '@/content/pages';
import Reveal from '@/motion/Reveal';
import { Photo } from '../shared';
import { PageHero, QualityTimeline, Split, Tiers } from './Sections';
import { Eyebrow, Frame, H2, Head, head, Lead, Section, t, Wrap } from './ui';

const img = images.v6;

export default function Capabilities() {
  return (
    <>
      <PageHero eyebrow={capabilities.eyebrow} title={capabilities.title} body={capabilities.body} img={img.capabilitiesHero} />

      <Section $tone="white" aria-label="What we do">
        <Wrap>
          <Grid forwardedAs="ul" y={24} stagger={0.06}>
            {capabilities.list.map((c, i) => (
              <li key={c.title}>
                <span className="n">{String(i + 1).padStart(2, '0')}</span>
                <h2>{c.title}</h2>
                <p>{c.body}</p>
              </li>
            ))}
          </Grid>
        </Wrap>
      </Section>

      <Section id="rd" aria-labelledby="v6-rd">
        <Wrap>
          <Split img={img.capabilitiesSide}>
            <Eyebrow>R&amp;D &amp; Automation</Eyebrow>
            <H2 id="v6-rd">{capabilities.value.title}</H2>
            {capabilities.value.paragraphs.map((p) => (
              <Lead key={p.slice(0, 24)}>{p}</Lead>
            ))}
          </Split>
          <Duo>
            <Frame className="pic">
              <Photo img={img.homeQuality} sizes="(max-width: 900px) 92vw, 45vw" />
            </Frame>
            <Frame className="pic">
              <Photo img={img.homePeople} sizes="(max-width: 900px) 92vw, 45vw" />
            </Frame>
          </Duo>
        </Wrap>
      </Section>

      <QualityTimeline id="compliance" />

      <Section aria-labelledby="v6-pillars">
        <Wrap>
          <Head>
            <div>
              <Eyebrow>Governance</Eyebrow>
              <H2 id="v6-pillars">What one quality system covers.</H2>
            </div>
            <Lead>{capabilities.responsibility.body}</Lead>
          </Head>
          <Pillars forwardedAs="ul" y={24} stagger={0.06}>
            {qualityPillars.map((p) => (
              <li key={p.title}>
                <h3>{p.title}</h3>
                <p>{p.body}</p>
              </li>
            ))}
          </Pillars>
        </Wrap>
      </Section>

      <Tiers />
    </>
  );
}

const Grid = styled(Reveal)`
  list-style: none;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 1px;
  border-radius: 24px;
  overflow: hidden;
  background: ${t.line};
  box-shadow: inset 0 0 0 1px ${t.line};

  li {
    display: grid;
    align-content: start;
    gap: 0.9rem;
    padding: clamp(1.5rem, 2.6vw, 2.25rem);
    background: ${t.white};
    min-height: 15rem;
  }

  .n {
    font-family: var(--font-mono), monospace;
    font-size: 0.8rem;
    color: ${t.orangeInk};
  }

  h2 {
    ${head};
    font-size: clamp(1.6rem, 2.4vw, 2.1rem);
  }

  p {
    color: ${t.slate};
    line-height: 1.6;
  }

  @media (max-width: 1000px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: 560px) {
    grid-template-columns: minmax(0, 1fr);

    li {
      min-height: 0;
    }
  }
`;

const Duo = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: 1rem;
  margin-top: clamp(2rem, 5vw, 4rem);

  .pic {
    aspect-ratio: 16 / 10;
  }

  @media (max-width: 700px) {
    grid-template-columns: minmax(0, 1fr);
  }
`;

const Pillars = styled(Reveal)`
  list-style: none;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1rem;

  li {
    display: grid;
    align-content: start;
    gap: 0.6rem;
    padding: 1.5rem 0 0;
    border-top: 1px solid ${t.lineStrong};
  }

  h3 {
    ${head};
    font-size: 1.35rem;
  }

  p {
    color: ${t.slate};
    line-height: 1.6;
  }

  @media (max-width: 860px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: 520px) {
    grid-template-columns: minmax(0, 1fr);
  }
`;
