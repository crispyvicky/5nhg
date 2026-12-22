'use client';

import type { ReactNode } from 'react';
import styled from 'styled-components';
import type { Img } from '@/content/images';
import { approvals, partnerTiers, qualification } from '@/content/pages';
import { group, offices } from '@/content/site';
import MaskLines from '@/motion/MaskLines';
import Reveal from '@/motion/Reveal';
import { LocalTime, Photo } from '../shared';
import { Chip, Dot, Eyebrow, Frame, glass, H2, Head, head, Lead, mono, Section, t, Wrap } from './ui';

/* ---------- Page hero ---------- */

export function PageHero({ eyebrow, title, body, img }: { eyebrow: string; title: string; body: string; img?: Img }) {
  return (
    <Hero>
      <Wrap className="grid">
        <div className="copy">
          <Eyebrow>{eyebrow}</Eyebrow>
          <MaskLines className="title" lines={[title]} />
          <Lead>{body}</Lead>
        </div>
        {img ? (
          <Frame className="pic">
            <Photo img={img} sizes="(max-width: 900px) 92vw, 44vw" priority />
          </Frame>
        ) : null}
      </Wrap>
    </Hero>
  );
}

const Hero = styled.section`
  padding-block: clamp(8rem, 14vw, 10.5rem) clamp(3rem, 6vw, 5rem);

  .grid {
    display: grid;
    grid-template-columns: minmax(0, 1.1fr) minmax(0, 0.9fr);
    gap: clamp(2rem, 5vw, 5rem);
    align-items: end;
  }

  .copy {
    display: grid;
    gap: 1.5rem;
    justify-items: start;
  }

  .title {
    ${head};
    font-size: clamp(2.6rem, 6vw, 5.6rem);
    max-width: 16ch;
    visibility: hidden;
  }

  .pic {
    aspect-ratio: 4 / 3;
  }

  @media (max-width: 900px) {
    .grid {
      grid-template-columns: minmax(0, 1fr);
    }
  }
`;

/* ---------- Quality timeline ---------- */

export function QualityTimeline({ id }: { id?: string }) {
  return (
    <Section $tone="white" id={id} aria-labelledby="v6-quality">
      <Wrap>
        <Head>
          <div>
            <Eyebrow>{qualification.eyebrow}</Eyebrow>
            <H2 id="v6-quality">{qualification.title}</H2>
          </div>
          <Lead>{qualification.body}</Lead>
        </Head>
        <Track>
          <h3 className="sr-only">{qualification.stepsTitle}</h3>
          <p className="label" aria-hidden="true">
            {qualification.stepsTitle}
          </p>
          <Reveal as="ol" y={24} stagger={0.08}>
            {qualification.steps.map((s) => (
              <li key={s.n}>
                <span className="node" aria-hidden="true" />
                <span className="n">{s.n}</span>
                <h4>{s.title}</h4>
                <p>{s.body}</p>
              </li>
            ))}
          </Reveal>
        </Track>
        <Approvals>
          <div>
            <h3>{approvals.title}</h3>
            <p>{approvals.note}</p>
          </div>
          <ul>
            {approvals.list.map((a) => (
              <li key={a.code}>
                <Chip>
                  <Dot />
                  {a.code}
                </Chip>
                <span>{a.name}</span>
              </li>
            ))}
          </ul>
        </Approvals>
      </Wrap>
    </Section>
  );
}

const Track = styled.div`
  .label {
    ${mono};
    color: ${t.slate};
    margin-bottom: 1.5rem;
  }

  ol {
    position: relative;
    list-style: none;
    display: grid;
    grid-template-columns: repeat(5, minmax(0, 1fr));
    gap: 1.25rem;

    &::before {
      content: '';
      position: absolute;
      top: 7px;
      left: 0;
      right: 0;
      height: 1px;
      background: linear-gradient(90deg, ${t.orange}, ${t.lineStrong} 40%);
    }
  }

  li {
    position: relative;
    display: grid;
    gap: 0.6rem;
    padding-top: 2rem;
  }

  .node {
    position: absolute;
    top: 0;
    left: 0;
    width: 15px;
    height: 15px;
    border-radius: 50%;
    background: ${t.white};
    box-shadow: inset 0 0 0 1px ${t.orange}, 0 0 0 5px ${t.tint};

    &::after {
      content: '';
      position: absolute;
      inset: 4px;
      border-radius: 50%;
      background: ${t.orange};
    }
  }

  .n {
    font-family: var(--font-mono), monospace;
    font-size: 0.78rem;
    color: ${t.orangeInk};
  }

  h4 {
    ${head};
    font-size: 1.3rem;
  }

  p {
    color: ${t.slate};
    font-size: 0.92rem;
    line-height: 1.55;
  }

  @media (max-width: 900px) {
    ol {
      grid-template-columns: minmax(0, 1fr);
      gap: 0;
      padding-left: 2rem;

      &::before {
        top: 0;
        bottom: 0;
        left: 7px;
        right: auto;
        width: 1px;
        height: auto;
        background: linear-gradient(${t.orange}, ${t.lineStrong} 40%);
      }
    }

    li {
      padding: 0 0 1.75rem;
    }

    .node {
      left: -2rem;
    }
  }
`;

const Approvals = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.2fr);
  gap: 2rem;
  margin-top: clamp(3rem, 6vw, 4.5rem);
  padding: clamp(1.25rem, 3vw, 2rem);
  border-radius: 24px;
  background: ${t.alabaster};
  box-shadow: inset 0 0 0 1px ${t.line};

  h3 {
    ${head};
    font-size: 1.5rem;
  }

  > div p {
    margin-top: 0.6rem;
    color: ${t.slate};
    font-size: 0.92rem;
  }

  ul {
    list-style: none;
    display: grid;
    gap: 0.6rem;
  }

  li {
    display: flex;
    align-items: center;
    gap: 0.9rem;
    font-size: 0.9rem;
    color: ${t.slate};

    ${Chip} {
      min-width: 6.5rem;
    }
  }

  @media (max-width: 860px) {
    grid-template-columns: minmax(0, 1fr);

    li {
      flex-wrap: wrap;
      gap: 0.4rem 0.9rem;
    }
  }
`;

/* ---------- Partner tiers ---------- */

export function Tiers() {
  return (
    <Section aria-labelledby="v6-tiers">
      <Wrap>
        <Head>
          <div>
            <Eyebrow>{partnerTiers.eyebrow}</Eyebrow>
            <H2 id="v6-tiers">{partnerTiers.title}</H2>
          </div>
          <Lead>{partnerTiers.body}</Lead>
        </Head>
        <TierGrid forwardedAs="ol" y={30}>
          {partnerTiers.tiers.map((tier, i) => (
            <li key={tier.tier} data-top={i === 2}>
              <span className="tag">{tier.tier}</span>
              <h3>{tier.title}</h3>
              <p>{tier.body}</p>
              <span className="meter" aria-hidden="true">
                {[0, 1, 2].map((k) => (
                  <i key={k} data-on={k <= i} />
                ))}
              </span>
            </li>
          ))}
        </TierGrid>
      </Wrap>
    </Section>
  );
}

const TierGrid = styled(Reveal)`
  list-style: none;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1rem;

  li {
    ${glass};
    display: grid;
    align-content: start;
    gap: 0.9rem;
    padding: clamp(1.5rem, 3vw, 2.25rem);
    border-radius: 24px;
  }

  li[data-top='true'] {
    background: ${t.obsidian};
    color: ${t.alabaster};
    box-shadow: none;

    p {
      color: ${t.mist};
    }

    .tag {
      color: ${t.orange};
    }
  }

  .tag {
    ${mono};
    color: ${t.orangeInk};
  }

  h3 {
    ${head};
    font-size: clamp(1.8rem, 3vw, 2.4rem);
  }

  p {
    color: ${t.slate};
    line-height: 1.6;
  }

  .meter {
    display: flex;
    gap: 4px;
    margin-top: 1rem;

    i {
      flex: 1;
      height: 3px;
      border-radius: 2px;
      background: ${t.lineStrong};
    }

    i[data-on='true'] {
      background: ${t.orange};
    }
  }

  @media (max-width: 860px) {
    grid-template-columns: minmax(0, 1fr);
  }
`;

/* ---------- Node map ---------- */

type Node = { name: string; lon: number; lat: number; hub?: boolean; dx?: number; dy?: number };

const hubs: Node[] = [
  { name: 'New Jersey', lon: -74.4, lat: 40.1, hub: true, dx: -12, dy: -14 },
  { name: 'Vilnius', lon: 25.3, lat: 54.7, hub: true, dx: 12, dy: -10 },
  { name: 'Dubai', lon: 55.3, lat: 25.2, hub: true, dx: 12, dy: 18 },
];
const licences: Node[] = [
  { name: 'Mexico', lon: -102, lat: 23.6, dx: -12, dy: 18 },
  { name: 'Netherlands', lon: 5.3, lat: 52.1, dx: -12, dy: -12 },
  { name: 'Germany', lon: 10.4, lat: 51.2, dx: 0, dy: 22 },
  { name: 'India', lon: 78.5, lat: 17.4, dx: 12, dy: 6 },
];

const W = 1000;
const H = 460;
const x = (lon: number) => ((lon + 125) / 235) * W;
const y = (lat: number) => ((68 - lat) / 63) * H;

export function NodeMap({ id }: { id?: string }) {
  const dubai = hubs[2];
  const arc = (to: Node) => {
    const x1 = x(dubai.lon);
    const y1 = y(dubai.lat);
    const x2 = x(to.lon);
    const y2 = y(to.lat);
    const mx = (x1 + x2) / 2;
    const my = Math.min(y1, y2) - Math.abs(x2 - x1) * 0.22;
    return `M${x1},${y1} Q${mx},${my} ${x2},${y2}`;
  };
  const all = [...hubs, ...licences];

  return (
    <Section $tone="obsidian" id={id} aria-labelledby="v6-map">
      <Wrap>
        <Head>
          <div>
            <Eyebrow $dark>Global network</Eyebrow>
            <H2 id="v6-map">Three hubs. One accountable group.</H2>
          </div>
          <Lead $dark>
            Commercial and regulatory teams in Dubai, New Jersey and Vilnius, inside a group {group.body.charAt(0).toLowerCase() + group.body.slice(1)}
          </Lead>
        </Head>
        <MapBox>
          <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-labelledby="v6-map-desc">
            <desc id="v6-map-desc">
              Map of NHG hubs in New Jersey, Vilnius and Dubai, linked to HRV group licences in Mexico, the Netherlands, Germany and India.
            </desc>
            <defs>
              <pattern id="v6-dots" width="14" height="14" patternUnits="userSpaceOnUse">
                <circle cx="1" cy="1" r="1" fill="rgba(248,250,252,0.1)" />
              </pattern>
              <radialGradient id="v6-glow">
                <stop offset="0" stopColor="#FF5A1F" stopOpacity="0.5" />
                <stop offset="1" stopColor="#FF5A1F" stopOpacity="0" />
              </radialGradient>
            </defs>
            <rect width={W} height={H} fill="url(#v6-dots)" />
            {[-120, -90, -60, -30, 0, 30, 60, 90].map((lon) => (
              <line key={`lon${lon}`} x1={x(lon)} x2={x(lon)} y1={0} y2={H} className="grat" />
            ))}
            {[60, 45, 30, 15].map((lat) => (
              <line key={`lat${lat}`} y1={y(lat)} y2={y(lat)} x1={0} x2={W} className="grat" />
            ))}
            {all
              .filter((n) => n !== dubai)
              .map((n) => (
                <path key={n.name} d={arc(n)} className={n.hub ? 'arc hub' : 'arc'} pathLength={1} />
              ))}
            {all.map((n) => (
              <g key={n.name} transform={`translate(${x(n.lon)},${y(n.lat)})`} className={n.hub ? 'pin hub' : 'pin'}>
                {n.hub ? <circle r="26" fill="url(#v6-glow)" /> : null}
                {n.hub ? <circle r="9" className="ring" /> : null}
                <circle r={n.hub ? 4.5 : 3.5} className="core" />
                <text x={n.dx ?? 10} y={n.dy ?? 4} textAnchor={(n.dx ?? 10) < 0 ? 'end' : n.dx === 0 ? 'middle' : 'start'}>
                  {n.name.toUpperCase()}
                </text>
              </g>
            ))}
          </svg>
          <div className="legend">
            <span>
              <i className="o" /> NHG hub
            </span>
            <span>
              <i className="w" /> HRV group licence
            </span>
          </div>
        </MapBox>
        <Offices>
          {offices.map((o) => (
            <li key={o.city}>
              <div>
                <h3>{o.city}</h3>
                <p>{o.role}</p>
              </div>
              <LocalTime tz={o.tz} />
            </li>
          ))}
        </Offices>
      </Wrap>
    </Section>
  );
}

const MapBox = styled.div`
  position: relative;
  border-radius: 24px;
  background: radial-gradient(120% 90% at 60% 40%, #121826, ${t.obsidian});
  box-shadow: inset 0 0 0 1px ${t.lineDark};
  overflow: hidden;

  svg {
    display: block;
    width: 100%;
    height: auto;
  }

  .grat {
    stroke: rgba(248, 250, 252, 0.06);
    stroke-width: 1;
  }

  .arc {
    fill: none;
    stroke: rgba(248, 250, 252, 0.35);
    stroke-width: 1;
    stroke-dasharray: 0.012 0.008;
    animation: v6flow 14s linear infinite;
  }

  .arc.hub {
    stroke: ${t.orange};
    stroke-width: 1.4;
    stroke-dasharray: none;
  }

  @keyframes v6flow {
    to {
      stroke-dashoffset: -1;
    }
  }

  .core {
    fill: ${t.alabaster};
  }

  .hub .core {
    fill: ${t.orange};
  }

  .ring {
    fill: none;
    stroke: ${t.orange};
    stroke-width: 1;
    transform-origin: center;
    transform-box: fill-box;
    animation: v6ring 2.6s ease-out infinite;
  }

  @keyframes v6ring {
    from {
      opacity: 1;
      transform: scale(0.4);
    }
    to {
      opacity: 0;
      transform: scale(1.8);
    }
  }

  text {
    font-family: var(--font-mono), monospace;
    font-size: 11px;
    letter-spacing: 0.06em;
    fill: ${t.mist};
  }

  .hub text {
    fill: ${t.alabaster};
  }

  .legend {
    position: absolute;
    left: 1rem;
    bottom: 1rem;
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem 1.25rem;
    ${mono};
    font-size: 0.64rem;
    color: ${t.mist};

    span {
      display: inline-flex;
      align-items: center;
      gap: 0.45rem;
    }

    i {
      width: 8px;
      height: 8px;
      border-radius: 50%;
    }

    .o {
      background: ${t.orange};
    }

    .w {
      background: ${t.alabaster};
    }
  }

  @media (max-width: 700px) {
    svg {
      width: 170%;
      margin-left: -35%;
    }

    .legend {
      position: static;
      padding: 0 1rem 1rem;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .arc,
    .ring {
      animation: none;
    }
  }
`;

const Offices = styled.ul`
  list-style: none;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1rem;
  margin-top: 1rem;

  li {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 1rem;
    padding: 1.1rem 1.25rem;
    border-radius: 18px;
    box-shadow: inset 0 0 0 1px ${t.lineDark};
  }

  h3 {
    ${head};
    font-size: 1.3rem;
  }

  p {
    font-size: 0.85rem;
    color: ${t.mist};
  }

  time {
    font-family: var(--font-mono), monospace;
    color: ${t.orange};
  }

  @media (max-width: 760px) {
    grid-template-columns: minmax(0, 1fr);
  }
`;

/* ---------- Group ---------- */

export function GroupCards() {
  return (
    <Section $tone="white" aria-labelledby="v6-group">
      <Wrap>
        <Head>
          <div>
            <Eyebrow>{group.eyebrow}</Eyebrow>
            <H2 id="v6-group">{group.title}</H2>
          </div>
          <div>
            <Lead>{group.body}</Lead>
            <ul className="sr-only">
              {group.countries.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </div>
        </Head>
        <Cards forwardedAs="ul" y={30}>
          {group.companies.map((c) => (
            <li key={c.name} data-current={c.current}>
              <div className="top">
                <h3>{c.name}</h3>
                {c.current ? (
                  <Chip>
                    <Dot />
                    This site
                  </Chip>
                ) : null}
              </div>
              <p>{c.body}</p>
            </li>
          ))}
        </Cards>
        <Countries aria-hidden="true">
          {group.countries.map((c) => (
            <Chip key={c}>{c}</Chip>
          ))}
          <span className="motto">{group.motto}</span>
        </Countries>
      </Wrap>
    </Section>
  );
}

const Cards = styled(Reveal)`
  list-style: none;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1rem;

  li {
    display: grid;
    align-content: start;
    gap: 1rem;
    min-height: 12rem;
    padding: clamp(1.5rem, 3vw, 2rem);
    border-radius: 24px;
    background: ${t.alabaster};
    box-shadow: inset 0 0 0 1px ${t.line};
  }

  li[data-current='true'] {
    background: ${t.white};
    box-shadow: inset 0 0 0 1px rgba(255, 90, 31, 0.45), 0 30px 70px -50px rgba(255, 90, 31, 0.6);
  }

  .top {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 1rem;
    flex-wrap: wrap;
  }

  h3 {
    ${head};
    font-size: 1.7rem;
  }

  p {
    color: ${t.slate};
    line-height: 1.6;
  }

  @media (max-width: 860px) {
    grid-template-columns: minmax(0, 1fr);
  }
`;

const Countries = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.5rem;
  margin-top: 1.5rem;

  .motto {
    ${mono};
    margin-left: auto;
    color: ${t.slate};
  }
`;

/* ---------- Split block ---------- */

export function Split({ img, children, flip }: { img: Img; children: ReactNode; flip?: boolean }) {
  return (
    <SplitBox data-flip={flip}>
      <Frame className="pic">
        <Photo img={img} sizes="(max-width: 900px) 92vw, 45vw" />
      </Frame>
      <div className="txt">{children}</div>
    </SplitBox>
  );
}

const SplitBox = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: clamp(2rem, 5vw, 5rem);
  align-items: center;

  &[data-flip='true'] .pic {
    order: 2;
  }

  .pic {
    aspect-ratio: 5 / 4;
  }

  .txt {
    display: grid;
    gap: 1.25rem;
    justify-items: start;
  }

  @media (max-width: 900px) {
    grid-template-columns: minmax(0, 1fr);

    &[data-flip='true'] .pic {
      order: 0;
    }
  }
`;
