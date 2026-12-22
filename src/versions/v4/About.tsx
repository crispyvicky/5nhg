'use client';

import styled from 'styled-components';
import { images } from '@/content/images';
import { about } from '@/content/pages';
import LottieIcon from '@/motion/LottieIcon';
import Reveal from '@/motion/Reveal';
import { Photo } from '../shared';
import PageHero from './PageHero';
import { Box, Count, grotesk, Hi, italic, Pic, t, Tag, Wrap } from './ui';

const img = images.v4;

export default function About() {
  return (
    <>
      <PageHero
        index="(About)"
        title={
          <>
            A true <Hi>partnership</Hi> for global supply.
          </>
        }
        body={about.body}
        image={img.aboutHero}
      />

      <Sec aria-labelledby="v4-story">
        <Wrap>
          <Count n={1} of={4} label={about.story.title} />
          <Story>
            <Pic className="ph">
              <Photo img={img.aboutStory} sizes="(max-width: 900px) 96vw, 40vw" />
            </Pic>
            <Box className="txt">
              <h2 id="v4-story">
                Manufacturer. Seller. <Hi>Exporter.</Hi>
              </h2>
              {about.story.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
              <ul aria-label="Where we operate">
                {about.story.pills.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </Box>
          </Story>
        </Wrap>
      </Sec>

      <Trust aria-labelledby="v4-trust">
        <Wrap>
          <Count n={2} of={4} label={about.trust.eyebrow} />
          <h2 id="v4-trust">
            Relationships that <Hi>open</Hi> markets.
          </h2>
          <p>{about.trust.body}</p>
        </Wrap>
      </Trust>

      <Sec aria-labelledby="v4-values">
        <Wrap>
          <Count n={3} of={4} label="Values" />
          <h2 id="v4-values" className="big">
            Three <Hi>commitments.</Hi>
          </h2>
          <Reveal as="ol" className="values" y={40} stagger={0.06} duration={0.6}>
            {about.values.map((v, i) => (
              <li key={v.title} data-lottie-hover>
                <Tag aria-hidden="true">({i + 1})</Tag>
                <LottieIcon name={v.icon} tone="ink" size={64} />
                <h3>{v.title}</h3>
                <p>{v.body}</p>
              </li>
            ))}
          </Reveal>
        </Wrap>
      </Sec>

      <Sec aria-labelledby="v4-mission" className="last">
        <Wrap>
          <Count n={4} of={4} label="Mission" />
          <h2 id="v4-mission" className="big">
            Empower customers <Hi>everywhere.</Hi>
          </h2>
          <p className="lead">{about.mission.body}</p>
          <Reveal as="ol" className="tl" x={-30} y={0} stagger={0.08} duration={0.6}>
            {about.timeline.map((s, i) => (
              <li key={s.year}>
                <Tag aria-hidden="true">{String(i + 1).padStart(2, '0')}</Tag>
                <h3>{s.year}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </Reveal>
        </Wrap>
      </Sec>
    </>
  );
}

const Sec = styled.section`
  padding-top: clamp(4rem, 8vw, 7rem);

  &.last {
    padding-bottom: clamp(4rem, 8vw, 7rem);
  }

  .big {
    ${grotesk};
    font-size: clamp(2.6rem, 7.4vw, 7.6rem);
    margin: 1rem 0 2.5rem;
  }

  .lead {
    max-width: 40rem;
    font-size: 1.15rem;
    margin: -1rem 0 2.5rem;
  }

  .values {
    list-style: none;
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    border: ${t.border};
    background: ${t.paper};

    li {
      display: grid;
      gap: 1rem;
      align-content: start;
      padding: 1.75rem;

      & + li {
        border-left: ${t.border};
      }

      &:hover {
        background: ${t.accent};
      }
    }

    h3 {
      ${grotesk};
      font-size: 2rem;
      line-height: 0.95;
    }

    @media (max-width: 900px) {
      grid-template-columns: 1fr;

      li + li {
        border-left: 0;
        border-top: ${t.border};
      }
    }
  }

  .tl {
    list-style: none;
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 1rem;

    li {
      display: grid;
      gap: 0.75rem;
      align-content: start;
      padding: 1.5rem;
      border: ${t.border};
      background: ${t.paper};
      box-shadow: 6px 6px 0 #111;
    }

    li:nth-child(odd) {
      background: ${t.accent};
    }

    h3 {
      ${grotesk};
      font-size: 2rem;
    }

    @media (max-width: 900px) {
      grid-template-columns: 1fr 1fr;
    }

    @media (max-width: 520px) {
      grid-template-columns: 1fr;
    }
  }
`;

const Story = styled.div`
  margin-top: 1.5rem;
  display: grid;
  grid-template-columns: 0.8fr 1.2fr;
  gap: 1.5rem;

  .ph {
    min-height: 30rem;
  }

  .txt {
    padding: clamp(1.5rem, 3vw, 2.5rem);
    display: grid;
    gap: 1.25rem;
    align-content: start;
    font-size: 1.12rem;
    line-height: 1.6;

    h2 {
      ${grotesk};
      font-size: clamp(2.2rem, 4.6vw, 4.6rem);
      margin-bottom: 0.5rem;
    }

    ul {
      list-style: none;
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
    }

    li {
      ${italic};
      font-size: 1.3rem;
      padding: 0.2em 0.8em;
      border: ${t.thin};
      border-radius: 999px;
    }
  }

  @media (max-width: 900px) {
    grid-template-columns: 1fr;

    .ph {
      min-height: 22rem;
    }
  }
`;

const Trust = styled.section`
  margin-top: clamp(4rem, 8vw, 7rem);
  padding-block: clamp(4rem, 8vw, 7rem);
  background: #111;
  color: ${t.bg};
  border-block: ${t.border};

  h2 {
    ${grotesk};
    font-size: clamp(2.8rem, 8.4vw, 9rem);
    margin: 1.25rem 0 2rem;

    em {
      color: #111;
    }
  }

  p {
    max-width: 38rem;
    font-size: 1.15rem;
  }
`;
