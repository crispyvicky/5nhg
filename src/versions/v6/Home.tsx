'use client';

import dynamic from 'next/dynamic';
import { useEffect, useState } from 'react';
import styled from 'styled-components';
import { hero, quality, stats } from '@/content/home';
import { images } from '@/content/images';
import { approvals, molecules } from '@/content/pages';
import { offices } from '@/content/site';
import Counter from '@/motion/Counter';
import MaskLines from '@/motion/MaskLines';
import Reveal from '@/motion/Reveal';
import { LocalTime, useVersionLinks } from '../shared';
import Explorer from './Explorer';
import { GroupCards, NodeMap, QualityTimeline, Split, Tiers } from './Sections';
import { Arrow, Btn, Chip, Dot, Eyebrow, Ghost, glass, H2, Head, head, Lead, mono, Section, t, Wrap } from './ui';

const Lattice = dynamic(() => import('./Lattice'), { ssr: false });
const img = images.v6;

export default function Home() {
  const { href } = useVersionLinks('v6');
  return (
    <>
      <HeroSection>
        <Wrap className="grid">
          <div className="copy">
            <Chip>
              <Dot />
              {hero.eyebrow} · HRV group
            </Chip>
            <MaskLines className="title" lines={hero.titleLines} />
            <Lead>{hero.body}</Lead>
            <div className="ctas">
              <Btn href={href('products')}>
                Explore the molecule catalog <Arrow />
              </Btn>
              <Ghost href={href('contact')}>{hero.secondary}</Ghost>
            </div>
            <div className="badges">
              <p>Approvals across the partner network</p>
              <ul>
                {approvals.list.map((a) => (
                  <li key={a.code}>
                    <Chip title={a.name}>
                      <Dot />
                      {a.code}
                    </Chip>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <Stage />
        </Wrap>
      </HeroSection>

      <Section aria-label="Key figures" style={{ paddingTop: 0 }}>
        <Wrap>
          <Bento forwardedAs="ul" y={24} stagger={0.06}>
            {stats.map((s, i) => (
              <li key={s.label}>
                <span className="k">{String(i + 1).padStart(2, '0')} / {s.label}</span>
                <span className="v">
                  <Counter value={s.value} suffix={s.suffix} />
                </span>
                {i === 0 ? (
                  <ul className="clocks">
                    {offices.map((o) => (
                      <li key={o.city}>
                        <span>{o.city}</span>
                        <LocalTime tz={o.tz} />
                      </li>
                    ))}
                  </ul>
                ) : (
                  <span className="d">{s.detail}</span>
                )}
              </li>
            ))}
          </Bento>
        </Wrap>
      </Section>

      <Section $tone="white" aria-labelledby="v6-model">
        <Wrap>
          <Split img={img.homeHero}>
            <Eyebrow>{quality.eyebrow}</Eyebrow>
            <H2 id="v6-model">{quality.title}</H2>
            <Lead>{quality.body}</Lead>
            <Points>
              {quality.points.map((p, i) => (
                <li key={p.title}>
                  <span className="n">{String(i + 1).padStart(2, '0')}</span>
                  <div>
                    <h3>{p.title}</h3>
                    <p>{p.body}</p>
                  </div>
                </li>
              ))}
            </Points>
          </Split>
        </Wrap>
      </Section>

      <Section id="catalog" aria-labelledby="v6-explorer">
        <Wrap>
          <Head>
            <div>
              <Eyebrow>Molecule catalog</Eyebrow>
              <H2 id="v6-explorer">Find a molecule. Request the dossier.</H2>
            </div>
            <Lead>
              APIs, intermediates and pellets with CAS numbers, filterable by therapeutic area, dosage form and regulatory
              status. Every request goes straight to our regulatory team.
            </Lead>
          </Head>
          <Explorer limit={8} />
          <div style={{ marginTop: '1.5rem' }}>
            <Ghost href={href('products')}>
              Open the full catalog <Arrow />
            </Ghost>
          </div>
        </Wrap>
      </Section>

      <QualityTimeline />
      <Tiers />
      <NodeMap />
      <GroupCards />
    </>
  );
}

function Stage() {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = window.setInterval(() => setI((n) => (n + 1) % molecules.length), 2600);
    return () => window.clearInterval(id);
  }, []);
  const m = molecules[i];

  return (
    <StageBox>
      <div className="fallback" aria-hidden="true" />
      <Lattice className="gl" />
      <div className="hud top" aria-hidden="true">
        <span>Crystal lattice · FCC</span>
        <span>{String(i + 1).padStart(2, '0')}/{molecules.length}</span>
      </div>
      <div className="hud bottom">
        <div className="readout" aria-hidden="true">
          <span className="cat">{m.category}</span>
          <span className="name">{m.name}</span>
          <span className="cas">CAS {m.cas}</span>
        </div>
        <span className="status">
          <Dot /> {m.status}
        </span>
      </div>
    </StageBox>
  );
}

const HeroSection = styled.section`
  position: relative;
  padding-block: clamp(7.5rem, 12vw, 9.5rem) clamp(3rem, 6vw, 5rem);
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    inset: 0;
    background: radial-gradient(60% 60% at 78% 40%, ${t.tint}, transparent 70%),
      linear-gradient(${t.line} 1px, transparent 1px) 0 0 / 56px 56px,
      linear-gradient(90deg, ${t.line} 1px, transparent 1px) 0 0 / 56px 56px;
    mask-image: radial-gradient(80% 70% at 60% 30%, #000, transparent 90%);
    pointer-events: none;
  }

  .grid {
    position: relative;
    display: grid;
    grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.85fr);
    gap: clamp(2rem, 4vw, 4rem);
    align-items: center;
  }

  .copy {
    display: grid;
    gap: 1.6rem;
    justify-items: start;
  }

  .title {
    ${head};
    font-size: clamp(2.9rem, 7vw, 6.6rem);
    line-height: 0.95;
    visibility: hidden;
  }

  .ctas {
    display: flex;
    flex-wrap: wrap;
    gap: 0.75rem;
  }

  .badges {
    display: grid;
    gap: 0.6rem;
    padding-top: 1.25rem;
    border-top: 1px solid ${t.line};
    width: 100%;

    p {
      ${mono};
      font-size: 0.66rem;
      color: ${t.slate};
    }

    ul {
      list-style: none;
      display: flex;
      flex-wrap: wrap;
      gap: 0.4rem;
    }
  }

  @media (max-width: 980px) {
    .grid {
      grid-template-columns: minmax(0, 1fr);
    }
  }
`;

const StageBox = styled.div`
  ${glass};
  position: relative;
  aspect-ratio: 4 / 5;
  border-radius: 28px;
  overflow: hidden;

  .fallback,
  .gl {
    position: absolute;
    inset: 0;
  }

  .fallback {
    background: radial-gradient(40% 40% at 50% 50%, rgba(255, 90, 31, 0.22), transparent 70%),
      repeating-linear-gradient(60deg, ${t.line} 0 1px, transparent 1px 38px),
      repeating-linear-gradient(-60deg, ${t.line} 0 1px, transparent 1px 38px);
  }

  .gl canvas {
    display: block;
    width: 100% !important;
    height: 100% !important;
  }

  .hud {
    position: absolute;
    left: 1rem;
    right: 1rem;
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
    gap: 1rem;
    ${mono};
    font-size: 0.64rem;
    color: ${t.slate};
  }

  .top {
    top: 1rem;
    align-items: center;
  }

  .bottom {
    bottom: 1rem;
  }

  .readout {
    display: grid;
    gap: 0.25rem;
    padding: 0.85rem 1rem;
    border-radius: 14px;
    background: rgba(255, 255, 255, 0.8);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    box-shadow: inset 0 0 0 1px ${t.line};
    text-transform: none;
  }

  .cat {
    text-transform: uppercase;
    color: ${t.orangeInk};
  }

  .name {
    ${head};
    font-size: 1.2rem;
    color: ${t.obsidian};
  }

  .cas {
    font-size: 0.78rem;
    color: ${t.obsidian};
  }

  .status {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.45rem 0.7rem;
    border-radius: 999px;
    background: rgba(255, 255, 255, 0.8);
    box-shadow: inset 0 0 0 1px ${t.line};
    color: ${t.obsidian};
    white-space: nowrap;
  }

  @media (max-width: 980px) {
    aspect-ratio: 1;
  }

  @media (max-width: 520px) {
    aspect-ratio: 4 / 5;

    .bottom {
      flex-direction: column;
      align-items: flex-start;
    }
  }
`;

const Bento = styled(Reveal)`
  list-style: none;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 1px;
  border-radius: 24px;
  overflow: hidden;
  background: ${t.line};
  box-shadow: inset 0 0 0 1px ${t.line};

  > li {
    display: grid;
    align-content: space-between;
    gap: 1.25rem;
    min-height: 13rem;
    padding: clamp(1.25rem, 2.4vw, 1.75rem);
    background: ${t.white};
  }

  > li:first-child {
    background: ${t.obsidian};
    color: ${t.alabaster};

    .k {
      color: ${t.mist};
    }
  }

  .k {
    ${mono};
    font-size: 0.66rem;
    color: ${t.slate};
  }

  .v {
    ${head};
    font-size: clamp(3rem, 6vw, 5rem);
    line-height: 0.9;
  }

  .d {
    font-size: 0.88rem;
    color: ${t.slate};
  }

  .clocks {
    list-style: none;
    display: grid;
    gap: 0.25rem;

    li {
      display: flex;
      justify-content: space-between;
      font-size: 0.82rem;
      color: ${t.mist};
    }

    time {
      font-family: var(--font-mono), monospace;
      color: ${t.orange};
    }
  }

  @media (max-width: 900px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: 480px) {
    grid-template-columns: minmax(0, 1fr);

    > li {
      min-height: 0;
    }
  }
`;

const Points = styled.ol`
  list-style: none;
  display: grid;
  width: 100%;
  margin-top: 0.5rem;

  li {
    display: grid;
    grid-template-columns: 2.5rem minmax(0, 1fr);
    gap: 0.75rem;
    padding: 1.1rem 0;
    border-top: 1px solid ${t.line};
  }

  .n {
    font-family: var(--font-mono), monospace;
    font-size: 0.8rem;
    color: ${t.orangeInk};
    padding-top: 0.2rem;
  }

  h3 {
    ${head};
    font-size: 1.25rem;
  }

  p {
    margin-top: 0.35rem;
    color: ${t.slate};
    font-size: 0.94rem;
    line-height: 1.55;
  }
`;