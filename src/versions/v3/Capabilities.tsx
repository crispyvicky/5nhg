'use client';

import type { PointerEvent } from 'react';
import styled from 'styled-components';
import { images } from '@/content/images';
import { capabilities } from '@/content/pages';
import LottieIcon from '@/motion/LottieIcon';
import Marquee from '@/motion/Marquee';
import Parallax from '@/motion/Parallax';
import Reveal from '@/motion/Reveal';
import ScrubText from '@/motion/ScrubText';
import { Photo } from '../shared';
import PageHero from './PageHero';
import { check, Display, Eyebrow, Hi, Lead, mono, Panel, Section, t, tech, Wrap } from './ui';

const img = images.v3;

const track = (e: PointerEvent<HTMLElement>) => {
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  el.style.setProperty('--mx', `${e.clientX - r.left}px`);
  el.style.setProperty('--my', `${e.clientY - r.top}px`);
};

export default function Capabilities() {
  return (
    <>
      <PageHero
        crumb="Capabilities"
        eyebrow={capabilities.eyebrow}
        lines={['Engineered', <em key="e">to deliver.</em>]}
        body={capabilities.body}
        img={img.capabilitiesHero}
        caption="FIG. 01 — Quality, measured at every step"
      />
      <Section aria-labelledby="v3-caps" $tone="graphite">
        <Wrap>
          <Eyebrow>Core capabilities</Eyebrow>
          <Display id="v3-caps" style={{ margin: '1.25rem 0 clamp(2.5rem, 5vw, 4rem)' }}>
            Four <Hi>systems.</Hi> One partner.
          </Display>
          <Grid forwardedAs="ul" y={40}>
            {capabilities.list.map((c, i) => (
              <li key={c.title} onPointerMove={track} data-lottie-hover>
                <span className="i">
                  0{i + 1} / 0{capabilities.list.length}
                </span>
                <LottieIcon name={c.icon} tone="titanium" size={72} />
                <h3>{c.title}</h3>
                <p>{c.body}</p>
              </li>
            ))}
          </Grid>
        </Wrap>
      </Section>
      <Band aria-hidden="true">
        <Marquee duration={30} scrollReactive>
          {['Quality-led', 'Global', 'Responsive', 'Compliant', 'Documented', 'Accessible'].map((w) => (
            <span key={w} className="w">
              {w} <i>+</i>
            </span>
          ))}
        </Marquee>
      </Band>
      <Section aria-labelledby="v3-value">
        <Wrap>
          <Split>
            <div className="copy">
              <Eyebrow>Value</Eyebrow>
              <Display id="v3-value" style={{ fontSize: 'clamp(2.6rem, 5vw, 5rem)' }}>
                {capabilities.value.title}
              </Display>
              {capabilities.value.paragraphs.map((p) => (
                <Lead key={p}>{p}</Lead>
              ))}
            </div>
            <Panel className="pic">
              <Parallax speed={6} style={{ position: 'absolute', inset: 0 }}>
                <Photo img={img.capabilitiesSide} sizes="(max-width: 900px) 92vw, 45vw" />
              </Parallax>
              <span className="fig">FIG. 02</span>
            </Panel>
          </Split>
        </Wrap>
      </Section>
      <Section aria-labelledby="v3-resp" $tone="graphite">
        <Wrap>
          <Resp>
            <Eyebrow>Responsibility</Eyebrow>
            <ScrubText as="h2" id="v3-resp" className="title" dim={0.15}>
              {capabilities.responsibility.title}
            </ScrubText>
            <Lead>{capabilities.responsibility.body}</Lead>
            <div className="flag" aria-hidden="true" />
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
  border-top: 1px solid ${t.line};
  border-left: 1px solid ${t.line};

  li {
    position: relative;
    display: grid;
    align-content: start;
    gap: 1.1rem;
    min-height: 22rem;
    padding: clamp(1.5rem, 3vw, 2.5rem);
    border-right: 1px solid ${t.line};
    border-bottom: 1px solid ${t.line};
    overflow: hidden;
    isolation: isolate;

    &::before {
      content: '';
      position: absolute;
      inset: 0;
      z-index: -1;
      background: radial-gradient(
        420px circle at var(--mx, 50%) var(--my, 50%),
        rgba(255, 106, 26, 0.16),
        transparent 60%
      );
      opacity: 0;
      transition: opacity 0.4s;
    }

    &:hover::before {
      opacity: 1;
    }
  }

  .i {
    ${mono};
    color: ${t.orange};
  }

  h3 {
    ${tech};
    font-weight: 700;
    font-size: clamp(2rem, 3.4vw, 3.2rem);
    line-height: 0.95;
    margin-top: auto;
  }

  p {
    color: ${t.muted};
    max-width: 28rem;
  }

  @media (max-width: 760px) {
    grid-template-columns: minmax(0, 1fr);

    li {
      min-height: 0;
    }
  }
`;

const Band = styled.div`
  border-top: 1px solid ${t.line};
  padding-block: 1.5rem;
  background: ${t.orange};
  color: ${t.carbon};

  .w {
    ${tech};
    font-weight: 800;
    font-size: clamp(2.4rem, 5vw, 4.6rem);
    padding-right: 2rem;
    white-space: nowrap;
  }

  i {
    font-style: normal;
    font-weight: 300;
    margin-left: 2rem;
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
    overflow: hidden;
  }

  .fig {
    position: absolute;
    left: 1rem;
    bottom: 1rem;
    ${mono};
    padding: 0.4rem 0.7rem;
    background: rgba(11, 12, 14, 0.7);
  }

  @media (max-width: 860px) {
    grid-template-columns: minmax(0, 1fr);

    .pic {
      aspect-ratio: 4 / 3;
    }
  }
`;

const Resp = styled.div`
  display: grid;
  gap: 1.75rem;

  .title {
    ${tech};
    font-weight: 600;
    font-size: clamp(2.4rem, 6vw, 6.4rem);
    line-height: 0.92;
    max-width: 72rem;
  }

  .flag {
    height: 28px;
    ${check(14, 'rgba(255, 106, 26, 0.5)')};
  }
`;
