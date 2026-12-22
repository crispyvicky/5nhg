'use client';

import styled from 'styled-components';
import { images } from '@/content/images';
import { capabilities } from '@/content/pages';
import LottieIcon from '@/motion/LottieIcon';
import Reveal from '@/motion/Reveal';
import { Photo } from '../shared';
import PageHero from './PageHero';
import { Box, Count, grotesk, Hi, Pic, Star, t, Tag, Wrap } from './ui';

const img = images.v4;

export default function Capabilities() {
  return (
    <>
      <PageHero
        index="(Capabilities)"
        title={
          <>
            Quality. Coordination. <Hi>Innovation.</Hi>
          </>
        }
        body={capabilities.body}
        image={img.capabilitiesHero}
      />

      <Sec aria-labelledby="v4-caps">
        <Wrap>
          <Count n={1} of={3} label="What we do" />
          <h2 id="v4-caps" className="big">
            Four <Hi>capabilities.</Hi>
          </h2>
          <Reveal as="ul" className="grid" y={40} stagger={0.06} duration={0.6}>
            {capabilities.list.map((c, i) => (
              <li key={c.title} data-lottie-hover>
                <div className="top">
                  <Tag aria-hidden="true">({String.fromCharCode(65 + i)})</Tag>
                  <LottieIcon name={c.icon} tone="ink" size={64} />
                </div>
                <h3>{c.title}</h3>
                <p>{c.body}</p>
              </li>
            ))}
          </Reveal>
        </Wrap>
      </Sec>

      <Sec aria-labelledby="v4-value">
        <Wrap>
          <Count n={2} of={3} label="Value" />
          <div className="split">
            <Box className="txt">
              <h2 id="v4-value">
                Creating <Hi>long-term</Hi> value.
              </h2>
              {capabilities.value.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </Box>
            <Pic className="ph">
              <Photo img={img.capabilitiesSide} sizes="(max-width: 900px) 96vw, 46vw" />
            </Pic>
          </div>
        </Wrap>
      </Sec>

      <Resp aria-labelledby="v4-resp">
        <Wrap>
          <Count n={3} of={3} label="Responsibility" />
          <div className="row">
            <h2 id="v4-resp">{capabilities.responsibility.title}</h2>
            <Star size={120} />
          </div>
          <p>{capabilities.responsibility.body}</p>
        </Wrap>
      </Resp>
    </>
  );
}

const Sec = styled.section`
  padding-top: clamp(4rem, 8vw, 7rem);

  .big {
    ${grotesk};
    font-size: clamp(2.6rem, 7.4vw, 7.6rem);
    margin: 1rem 0 2.5rem;
  }

  .grid {
    list-style: none;
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 1.25rem;

    li {
      display: grid;
      gap: 1rem;
      align-content: start;
      min-height: 18rem;
      padding: 1.75rem;
      border: ${t.border};
      background: ${t.paper};
      box-shadow: 8px 8px 0 #111;
      transition: transform 0.15s steps(2), box-shadow 0.15s steps(2), background 0.1s;

      &:hover {
        background: ${t.accent};
        transform: translate(8px, 8px);
        box-shadow: 0 0 0 #111;
      }
    }

    .top {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
    }

    h3 {
      ${grotesk};
      font-size: clamp(1.8rem, 3.2vw, 3rem);
      margin-top: auto;
    }

    p {
      font-size: 1.05rem;
      max-width: 30rem;
    }

    @media (max-width: 800px) {
      grid-template-columns: 1fr;
    }
  }

  .split {
    margin-top: 1.5rem;
    display: grid;
    grid-template-columns: 1.1fr 0.9fr;
    gap: 1.5rem;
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
      font-size: clamp(2.2rem, 5vw, 5rem);
    }
  }

  .ph {
    min-height: 28rem;
    box-shadow: 12px 12px 0 ${t.accent};
  }

  @media (max-width: 900px) {
    .split {
      grid-template-columns: 1fr;
    }

    .ph {
      min-height: 20rem;
    }
  }
`;

const Resp = styled.section`
  margin-top: clamp(4rem, 8vw, 7rem);
  padding-block: clamp(4rem, 8vw, 7rem);
  background: ${t.accent};
  border-block: ${t.border};

  .row {
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
    gap: 2rem;
    margin: 1.25rem 0 2rem;

    svg {
      flex-shrink: 0;
      color: #111;

      @media (max-width: 700px) {
        display: none;
      }
    }
  }

  h2 {
    ${grotesk};
    font-size: clamp(2.4rem, 6.4vw, 6.6rem);
    max-width: 18ch;
  }

  p {
    max-width: 40rem;
    font-size: 1.15rem;
    font-weight: 500;
  }
`;
