'use client';

import dynamic from 'next/dynamic';
import Link from 'next/link';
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
import { elementColor, elementName, elementsIn, isSalt, structures } from './structures';
import { Arrow, Btn, Chip, Dot, dossierHref, Eyebrow, Ghost, glass, H2, Head, head, Lead, mono, Section, t, Wrap } from './ui';

const Molecule3D = dynamic(() => import('./Molecule3D'), { ssr: false });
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

const cycle = molecules.filter((m) => structures[m.name]);

const Formula = ({ f }: { f: string }) => (
  <>
    {f.split(/(\d+)/).map((part, i) => (i % 2 ? <sub key={i}>{part}</sub> : part))}
  </>
);

function Stage() {
  const { href } = useVersionLinks('v6');
  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [held, setHeld] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) setPlaying(false);
  }, []);

  useEffect(() => {
    if (!playing || held) return;
    const id = window.setTimeout(() => setI((n) => (n + 1) % cycle.length), 6500);
    return () => window.clearTimeout(id);
  }, [i, playing, held]);

  const m = cycle[i];
  const s = structures[m.name];
  const step = (d: number) => setI((n) => (n + d + cycle.length) % cycle.length);
  const note = m.casOfTarget ? 'Target API structure' : isSalt(m.name) ? 'Parent molecule shown' : '3D conformer';

  return (
    <StageBox
      onPointerEnter={() => setHeld(true)}
      onPointerLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={() => setHeld(false)}
    >
      <div className="fallback" aria-hidden="true" />
      <Molecule3D structure={s} className="gl" />
      <div className="hud top">
        <span>From the catalog · {note}</span>
        <span aria-hidden="true">
          {String(i + 1).padStart(2, '0')}/{cycle.length}
        </span>
      </div>
      <ul className="legend" aria-label="Elements">
        {elementsIn(s).map((e) => (
          <li key={e}>
            <i style={{ background: elementColor[e] }} aria-hidden="true" />
            <span aria-hidden="true">{e}</span>
            <span className="sr-only">{elementName[e]}</span>
          </li>
        ))}
      </ul>
      <div className="panel">
        <div className="readout" aria-live="polite">
          <span className="cat">
            {m.category} · {m.area}
          </span>
          <span className="name">{m.name}</span>
          <dl>
            <div>
              <dt>CAS</dt>
              <dd>{m.cas}</dd>
            </div>
            <div>
              <dt>Formula</dt>
              <dd>
                <Formula f={s.formula} />
              </dd>
            </div>
            <div>
              <dt>MW</dt>
              <dd>{s.mw.toFixed(2)}</dd>
            </div>
          </dl>
        </div>
        <div className="row">
          <div className="ctrl">
            <button type="button" onClick={() => step(-1)} aria-label="Previous molecule">
              <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
                <path d="M9 2.5 4.5 7 9 11.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
            </button>
            <button type="button" onClick={() => setPlaying((p) => !p)} aria-label={playing ? 'Pause rotation through molecules' : 'Play rotation through molecules'}>
              {playing ? (
                <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
                  <path d="M3.5 2v8M8.5 2v8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                </svg>
              ) : (
                <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
                  <path d="M3 1.8v8.4L10 6z" fill="currentColor" />
                </svg>
              )}
            </button>
            <button type="button" onClick={() => step(1)} aria-label="Next molecule">
              <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
                <path d="M5 2.5 9.5 7 5 11.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
            </button>
          </div>
          <Link className="dossier" href={dossierHref(href('contact'), m.name, m.category)}>
            Request dossier <Arrow />
          </Link>
        </div>
        <span className="progress" aria-hidden="true">
          <i key={`${i}-${playing && !held}`} data-run={playing && !held} />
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
  background: radial-gradient(70% 55% at 50% 42%, #ffffff, rgba(241, 245, 249, 0.9) 70%), ${t.alabaster};

  .fallback,
  .gl {
    position: absolute;
    inset: 0;
  }

  .fallback {
    background: radial-gradient(90% 60% at 50% 40%, transparent 55%, rgba(11, 15, 23, 0.04)),
      linear-gradient(${t.line} 1px, transparent 1px) 0 0 / 32px 32px,
      linear-gradient(90deg, ${t.line} 1px, transparent 1px) 0 0 / 32px 32px;
    mask-image: radial-gradient(60% 50% at 50% 42%, #000, transparent);
  }

  .fallback::after {
    content: '';
    position: absolute;
    left: 22%;
    right: 22%;
    top: 66%;
    height: 22px;
    border-radius: 50%;
    background: radial-gradient(closest-side, rgba(11, 15, 23, 0.14), transparent);
  }

  .gl {
    top: 1.5rem;
    bottom: 10.25rem;
    cursor: grab;
    touch-action: pan-y;

    &:active {
      cursor: grabbing;
    }
  }

  .gl canvas {
    display: block;
    width: 100% !important;
    height: 100% !important;
  }

  .hud {
    position: absolute;
    top: 1rem;
    left: 1.1rem;
    right: 1.1rem;
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 1rem;
    ${mono};
    font-size: 0.64rem;
    color: ${t.slate};
    pointer-events: none;
  }

  .legend {
    position: absolute;
    top: 2.6rem;
    left: 1.1rem;
    list-style: none;
    display: grid;
    gap: 0.35rem;
    pointer-events: none;

    li {
      display: flex;
      align-items: center;
      gap: 0.45rem;
      font-family: var(--font-mono), monospace;
      font-size: 0.7rem;
      color: ${t.slate};
    }

    i {
      width: 10px;
      height: 10px;
      border-radius: 50%;
      box-shadow: inset 0 0 0 1px rgba(11, 15, 23, 0.18);
    }
  }

  .panel {
    position: absolute;
    left: 0.75rem;
    right: 0.75rem;
    bottom: 0.75rem;
    display: grid;
    gap: 0.75rem;
    padding: 1rem 1rem 0.85rem;
    border-radius: 20px;
    background: rgba(255, 255, 255, 0.86);
    backdrop-filter: blur(14px);
    -webkit-backdrop-filter: blur(14px);
    box-shadow: inset 0 0 0 1px ${t.line}, 0 20px 40px -30px rgba(11, 15, 23, 0.35);
    overflow: hidden;
  }

  .readout {
    display: grid;
    gap: 0.3rem;
  }

  .cat {
    ${mono};
    font-size: 0.62rem;
    color: ${t.orangeInk};
  }

  .name {
    ${head};
    font-size: clamp(1.25rem, 2vw, 1.55rem);
    color: ${t.obsidian};
  }

  dl {
    display: grid;
    grid-template-columns: auto auto auto;
    justify-content: start;
    gap: 0.25rem 1.5rem;
    margin-top: 0.2rem;
  }

  dt {
    ${mono};
    font-size: 0.58rem;
    color: ${t.slate};
  }

  dd {
    font-family: var(--font-mono), monospace;
    font-size: 0.82rem;
    color: ${t.obsidian};

    sub {
      font-size: 0.7em;
      vertical-align: -0.25em;
      line-height: 0;
    }
  }

  .row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 0.75rem;
    padding-top: 0.7rem;
    border-top: 1px solid ${t.line};
  }

  .ctrl {
    display: flex;
    gap: 0.3rem;

    button {
      display: grid;
      place-items: center;
      width: 40px;
      height: 40px;
      border-radius: 50%;
      color: ${t.obsidian};
      box-shadow: inset 0 0 0 1px ${t.lineStrong};
      transition: background 0.3s;

      &:hover {
        background: ${t.alabaster};
      }
    }
  }

  .dossier {
    display: inline-flex;
    align-items: center;
    gap: 0.45rem;
    min-height: 40px;
    padding: 0 1rem;
    border-radius: 999px;
    background: ${t.obsidian};
    color: ${t.alabaster};
    font-size: 0.85rem;
    font-weight: 600;
    white-space: nowrap;
    transition: background 0.3s, color 0.3s;

    &:hover {
      background: ${t.orange};
      color: ${t.obsidian};
    }
  }

  .progress {
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;
    height: 2px;

    i {
      display: block;
      height: 100%;
      width: 100%;
      background: ${t.orange};
      transform-origin: 0 50%;
      transform: scaleX(0);
    }

    i[data-run='true'] {
      animation: v6progress 6.5s linear forwards;
    }
  }

  @keyframes v6progress {
    to {
      transform: scaleX(1);
    }
  }

  @media (max-width: 980px) {
    aspect-ratio: 1;
  }

  @media (max-width: 620px) {
    aspect-ratio: auto;
    height: 34rem;

    .gl {
      bottom: 10.5rem;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    i[data-run='true'] {
      animation: none;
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