'use client';

import Link from 'next/link';
import { useRef, useState, type KeyboardEvent } from 'react';
import styled from 'styled-components';
import Accordion from '@/components/shared/Accordion';
import { images } from '@/content/images';
import { faq, hero, partner, quality, reach, stats, values } from '@/content/home';
import { products } from '@/content/pages';
import { offices } from '@/content/site';
import Counter from '@/motion/Counter';
import DosageTimeline from '@/motion/DosageTimeline';
import { gsap, reducedMotion, ScrollTrigger, useGSAP } from '@/motion/gsap';
import LottieIcon from '@/motion/LottieIcon';
import Parallax from '@/motion/Parallax';
import ScrubText from '@/motion/ScrubText';
import StackCards from '@/motion/StackCards';
import { LocalTime, Photo, useVersionLinks } from '../shared';
import { Arrow, Btn, check, Display, Eyebrow, Frame, Hi, Lead, Line, mono, Panel, Section, t, tech, Wrap } from './ui';

const img = images.v3;

const chapters = [
  { id: 'overview', label: 'Overview' },
  { id: 'portfolio', label: 'Portfolio' },
  { id: 'quality', label: 'Quality' },
  { id: 'network', label: 'Network' },
  { id: 'process', label: 'Process' },
];

const coords: Record<string, string> = {
  Dubai: '25.20°N 55.27°E',
  'New Jersey': '40.06°N 74.41°W',
  Vilnius: '54.69°N 25.28°E',
};

export default function Home() {
  return (
    <>
      <Hero />
      <ChapterBar />
      <Overview />
      <Portfolio />
      <Quality />
      <Values />
      <Network />
      <Process />
      <Partner />
      <Faq />
      <Notes />
    </>
  );
}

function Hero() {
  const root = useRef<HTMLElement>(null);
  const { href } = useVersionLinks('v3');

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      const calm = reducedMotion();
      if (!calm) {
        gsap.from(el.querySelectorAll('[data-in]'), { opacity: 0, y: 24, stagger: 0.1, duration: 1.4, delay: 0.3 });
        gsap.from(el.querySelector('[data-pic]'), { scale: 1.6, opacity: 0, duration: 2.2, ease: 'expo.out' });
      }
      const mm = gsap.matchMedia();
      mm.add('(min-width: 900px) and (prefers-reduced-motion: no-preference)', () => {
        gsap
          .timeline({
            scrollTrigger: { trigger: el, start: 'top top', end: '+=140%', pin: true, scrub: 0.8 },
          })
          .to(el.querySelector('[data-pic]'), { scale: 0.58, ease: 'power2.inOut' }, 0)
          .to(el.querySelector('[data-left]'), { xPercent: -60, opacity: 0.12, ease: 'power2.inOut' }, 0)
          .to(el.querySelector('[data-right]'), { xPercent: 60, opacity: 0.12, ease: 'power2.inOut' }, 0)
          .to(el.querySelector('[data-cue]'), { opacity: 0, duration: 0.2 }, 0)
          .from(el.querySelectorAll('[data-spec]'), { opacity: 0, y: 30, stagger: 0.08, ease: 'power2.out' }, 0.35)
          .from(el.querySelector('[data-cta]'), { opacity: 0, y: 20 }, 0.6);
      });
      return () => mm.revert();
    },
    { scope: root }
  );

  return (
    <HeroWrap ref={root}>
      <div className="pic" data-pic>
        <Photo img={img.homeHero} priority sizes="100vw" />
      </div>
      <div className="scrim" aria-hidden="true" />
      <div className="content">
        <p className="kicker" data-in>
          NHG Pharma <span>·</span> Alpha supply platform
        </p>
        <h1 className="title">
          <span data-left className="w">
            Advancing
          </span>{' '}
          <span data-right className="w">
            healthcare
          </span>
          <span className="sub" data-in>
            across borders.
          </span>
        </h1>
        <ul className="specs">
          {stats.map((s) => (
            <li key={s.label} data-spec>
              <span className="v">
                {s.value}
                {s.suffix}
              </span>
              <span className="k">{s.label}</span>
            </li>
          ))}
        </ul>
        <div className="cta" data-cta>
          <Btn href={href('products')}>
            {hero.primary} <Arrow />
          </Btn>
          <Line href={href('contact')}>{hero.secondary}</Line>
        </div>
        <p className="cue" data-cue aria-hidden="true">
          Scroll to explore
        </p>
      </div>
    </HeroWrap>
  );
}

function ChapterBar() {
  const { href } = useVersionLinks('v3');
  const [active, setActive] = useState('');
  const bar = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      chapters.forEach((c) => {
        const target = document.getElementById(c.id);
        if (!target) return;
        ScrollTrigger.create({
          trigger: target,
          start: 'top 50%',
          end: 'bottom 50%',
          onToggle: (self) => setActive((prev) => (self.isActive ? c.id : prev === c.id ? '' : prev)),
        });
      });
    },
    { scope: bar }
  );

  return (
    <Chapters ref={bar}>
      <Wrap className="inner">
        <p className="name">
          NHG <Hi>Alpha</Hi>
        </p>
        <nav aria-label="On this page">
          <ul>
            {chapters.map((c) => (
              <li key={c.id}>
                <a href={`#${c.id}`} aria-current={active === c.id ? 'location' : undefined}>
                  {c.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <Link href={href('contact')} className="go">
          Enquire <Arrow />
        </Link>
      </Wrap>
    </Chapters>
  );
}

function Overview() {
  return (
    <Section id="overview" aria-labelledby="v3-overview">
      <Wrap>
        <Eyebrow>01 — Overview</Eyebrow>
        <h2 id="v3-overview" className="sr-only">
          Overview
        </h2>
        <OverviewText>
          <ScrubText className="big" dim={0.15}>
            One partner between capable manufacturers and discerning healthcare businesses — sourcing APIs,
            intermediates and pellets with documentation you can audit and timing you can plan around.
          </ScrubText>
        </OverviewText>
        <SpecGrid>
          {stats.map((s, i) => (
            <Panel as="li" key={s.label} className="cell">
              <span className="idx">0{i + 1}</span>
              <Counter value={s.value} suffix={s.suffix} className="n" />
              <h3>
                {s.label}
                <sup>{i + 1}</sup>
              </h3>
              <p>{s.detail}</p>
            </Panel>
          ))}
        </SpecGrid>
      </Wrap>
    </Section>
  );
}

function Portfolio() {
  const { href } = useVersionLinks('v3');
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const list = products.list;
  const pics = [img.apis, img.intermediates, img.pellets];

  const onKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    const keys: Record<string, number> = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };
    let next = active;
    if (e.key in keys) next = (active + keys[e.key] + list.length) % list.length;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = list.length - 1;
    else return;
    e.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  };

  const p = list[active];

  return (
    <Section id="portfolio" $tone="graphite" aria-labelledby="v3-portfolio">
      <Wrap>
        <Head>
          <Eyebrow>02 — Portfolio</Eyebrow>
          <Display id="v3-portfolio">
            Three categories. <Hi>One standard.</Hi>
          </Display>
        </Head>
        <Tabs>
          <div role="tablist" aria-label="Product categories" className="list">
            {list.map((item, i) => (
              <button
                key={item.id}
                ref={(n) => {
                  tabs.current[i] = n;
                }}
                role="tab"
                type="button"
                id={`v3-tab-${item.id}`}
                aria-selected={i === active}
                aria-controls="v3-tabpanel"
                tabIndex={i === active ? 0 : -1}
                onClick={() => setActive(i)}
                onKeyDown={onKey}
              >
                <span className="i">0{i + 1}</span>
                {item.tag}
              </button>
            ))}
          </div>
          <div role="tabpanel" id="v3-tabpanel" aria-labelledby={`v3-tab-${p.id}`} className="panel" tabIndex={0}>
            <Frame className="stage">
              {pics.map((pic, i) => (
                <div key={i} className="layer" data-on={i === active}>
                  <Photo img={pic} sizes="(max-width: 900px) 92vw, 55vw" decorative={i !== active} />
                </div>
              ))}
              <span className="tagline" aria-hidden="true">
                FIG. 0{active + 1} — {p.tag}
              </span>
            </Frame>
            <div className="copy" key={p.id} data-lottie-hover>
              <LottieIcon name={p.icon} tone="titanium" size={56} />
              <h3>{p.title}</h3>
              <Lead>{p.body}</Lead>
              <ul className="items">
                {p.items.map((it, k) => (
                  <li key={it}>
                    <span>{String(k + 1).padStart(2, '0')}</span>
                    {it}
                  </li>
                ))}
              </ul>
              <Line href={href(`products#${p.id}`)}>
                Full {p.tag} spec <Arrow />
              </Line>
            </div>
          </div>
        </Tabs>
      </Wrap>
    </Section>
  );
}

const SPOTS = [
  { x: 34, y: 46 },
  { x: 52, y: 60 },
  { x: 66, y: 38 },
];

function Quality() {
  const root = useRef<HTMLElement>(null);
  const [step, setStep] = useState(0);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add('(min-width: 900px) and (prefers-reduced-motion: no-preference)', () => {
        ScrollTrigger.create({
          trigger: el.querySelector('[data-pin]'),
          start: 'top 70px',
          end: '+=160%',
          pin: true,
          onUpdate: (self) => {
            const n = Math.min(SPOTS.length - 1, Math.floor(self.progress * SPOTS.length));
            setStep((prev) => (prev === n ? prev : n));
          },
        });
        gsap.fromTo(
          el.querySelector('[data-zoom]'),
          { scale: 1.12 },
          {
            scale: 1,
            ease: 'none',
            scrollTrigger: { trigger: el.querySelector('[data-pin]'), start: 'top 70px', end: '+=160%', scrub: true },
          }
        );
      });
      return () => mm.revert();
    },
    { scope: root }
  );

  return (
    <QualityWrap ref={root} id="quality" aria-labelledby="v3-quality">
      <div data-pin className="pin">
        <Wrap className="grid">
          <div className="copy">
            <Eyebrow>03 — {quality.eyebrow}</Eyebrow>
            <Display id="v3-quality" style={{ fontSize: 'clamp(2.6rem, 5vw, 5rem)' }}>
              Inside every <Hi>shipment.</Hi>
            </Display>
            <ol className="points">
              {quality.points.map((p, i) => (
                <li key={p.title} data-on={i === step} data-lottie-hover>
                  <span className="n">0{i + 1}</span>
                  <div>
                    <h3>{p.title}</h3>
                    <p>{p.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <Panel className="visual">
            <div className="clip">
              <div data-zoom className="zoom">
                <Photo img={img.homeQuality} sizes="(max-width: 900px) 92vw, 55vw" />
              </div>
              {SPOTS.map((s, i) => (
                <span
                  key={i}
                  className="spot"
                  data-on={i === step}
                  style={{ left: `${s.x}%`, top: `${s.y}%` }}
                  aria-hidden="true"
                >
                  {i + 1}
                </span>
              ))}
            </div>
            <p className="cap">
              FIG. 03 — Layered tablet, cut away · Step {step + 1} / {SPOTS.length}
            </p>
          </Panel>
        </Wrap>
      </div>
    </QualityWrap>
  );
}

function Values() {
  return (
    <Section aria-labelledby="v3-values" $tone="graphite">
      <Wrap>
        <Head>
          <Eyebrow>04 — Principles</Eyebrow>
          <Display id="v3-values">
            Built on <Hi>four</Hi> principles.
          </Display>
        </Head>
        <Stack as="ol">
          {values.map((v, i) => (
            <li key={v.title} className="card" style={{ top: `calc(150px + ${i * 18}px)` }} data-lottie-hover>
              <div className="num">0{i + 1}</div>
              <div className="body">
                <LottieIcon name={v.icon} tone="titanium" size={64} />
                <h3>{v.title}</h3>
                <p>{v.body}</p>
              </div>
              <div className="flag" aria-hidden="true" />
            </li>
          ))}
        </Stack>
      </Wrap>
    </Section>
  );
}

function Network() {
  return (
    <Section id="network" aria-labelledby="v3-network">
      <Wrap>
        <NetGrid>
          <div className="copy">
            <Eyebrow>05 — {reach.eyebrow}</Eyebrow>
            <Display id="v3-network" style={{ fontSize: 'clamp(2.6rem, 6vw, 6rem)' }}>
              Three hubs. <Hi>Always on.</Hi>
            </Display>
            <Lead>{reach.body}</Lead>
          </div>
          <Panel className="globe">
            <Parallax speed={6} style={{ position: 'absolute', inset: 0 }}>
              <Photo img={img.homeNetwork} sizes="(max-width: 900px) 92vw, 50vw" />
            </Parallax>
          </Panel>
          <table className="table">
            <caption className="sr-only">NHG Pharma hubs and local time</caption>
            <thead>
              <tr>
                <th scope="col">Hub</th>
                <th scope="col">Role</th>
                <th scope="col">Coordinates</th>
                <th scope="col">Local time</th>
              </tr>
            </thead>
            <tbody>
              {offices.map((o) => (
                <tr key={o.city}>
                  <th scope="row">{o.city}</th>
                  <td>{o.role}</td>
                  <td className="mono">{coords[o.city]}</td>
                  <td className="mono time">
                    <LocalTime tz={o.tz} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </NetGrid>
      </Wrap>
    </Section>
  );
}

function Process() {
  return (
    <Section id="process" $tone="graphite" aria-labelledby="v3-process">
      <Wrap>
        <ProcGrid>
          <div className="intro">
            <Eyebrow>06 — Process</Eyebrow>
            <Display id="v3-process" style={{ fontSize: 'clamp(2.6rem, 6vw, 6rem)' }}>
              Molecule <Hi>→</Hi> market.
            </Display>
            <Lead>A capsule tracks your order through four checkpoints. Nothing ships undocumented.</Lead>
          </div>
          <DosageTimeline
            className="tl"
            steps={products.process}
            track="rgba(200,204,209,0.3)"
            line={t.orange}
            capsule={[t.orange, t.titanium]}
          />
        </ProcGrid>
      </Wrap>
    </Section>
  );
}

function Partner() {
  return (
    <Section aria-labelledby="v3-partner">
      <Wrap>
        <PartnerGrid>
          <Panel className="pic">
            <Parallax speed={6} style={{ position: 'absolute', inset: 0 }}>
              <Photo img={img.homePeople} sizes="(max-width: 900px) 92vw, 40vw" />
            </Parallax>
          </Panel>
          <div className="copy">
            <Eyebrow>07 — {partner.eyebrow}</Eyebrow>
            <h2 id="v3-partner">{partner.title}</h2>
            <blockquote>
              <p>“{partner.quote}”</p>
              <footer>{partner.quoteBy}</footer>
            </blockquote>
            <ul className="cards">
              {partner.cards.map((c) => (
                <Panel as="li" key={c.title}>
                  <h3>{c.title}</h3>
                  <p>{c.body}</p>
                </Panel>
              ))}
            </ul>
          </div>
        </PartnerGrid>
      </Wrap>
    </Section>
  );
}

function Faq() {
  return (
    <Section $tone="graphite" aria-labelledby="v3-faq">
      <Wrap>
        <FaqGrid>
          <div>
            <Eyebrow>08 — Support</Eyebrow>
            <Display id="v3-faq" style={{ fontSize: 'clamp(2.6rem, 5vw, 5rem)', marginTop: '1.25rem' }}>
              Questions, <Hi>answered.</Hi>
            </Display>
          </div>
          <Accordion
            className="acc"
            items={faq.items}
            renderIndex={(i) => <span className="n">Q{String(i + 1).padStart(2, '0')}</span>}
          />
        </FaqGrid>
      </Wrap>
    </Section>
  );
}

function Notes() {
  return (
    <Footnotes aria-label="Notes">
      <Wrap>
        <ol>
          <li>Hubs: Dubai (global headquarters), New Jersey (Americas) and Vilnius (Europe).</li>
          <li>Categories: active pharmaceutical ingredients, advanced intermediates and multiparticulate pellets.</li>
          <li>Markets reached reflects partners supplied across five continents; availability varies by product and destination.</li>
          <li>Documentation (CoA, specifications, regulatory files) is reviewed before every confirmed order.</li>
        </ol>
      </Wrap>
    </Footnotes>
  );
}

/* ——— styles ——— */

const HeroWrap = styled.section`
  position: relative;
  height: 100vh;
  min-height: 40rem;
  overflow: hidden;
  background: ${t.carbon};

  .pic {
    position: absolute;
    inset: 0;
    transform-origin: 50% 55%;
    outline: 1px solid ${t.lineStrong};
  }

  .scrim {
    position: absolute;
    inset: 0;
    background: radial-gradient(120% 80% at 50% 50%, transparent 30%, rgba(11, 12, 14, 0.75) 100%),
      linear-gradient(180deg, rgba(11, 12, 14, 0.55), transparent 30%, transparent 60%, rgba(11, 12, 14, 0.9));
  }

  .content {
    position: relative;
    height: 100%;
    display: grid;
    grid-template-rows: auto 1fr auto auto;
    justify-items: center;
    padding: calc(60px + 2rem) clamp(1rem, 4vw, 3rem) 2rem;
    text-align: center;
  }

  .kicker {
    ${mono};
    color: ${t.titanium};

    span {
      color: ${t.orange};
    }
  }

  .title {
    align-self: center;
    ${tech};
    font-weight: 800;
    font-size: clamp(3.4rem, 11.5vw, 13rem);
    line-height: 0.84;
  }

  .w {
    display: inline-block;
  }

  .sub {
    display: block;
    margin-top: 0.15em;
    font-size: 0.32em;
    font-weight: 300;
    letter-spacing: 0.3em;
    color: ${t.orange};
  }

  .specs {
    list-style: none;
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    width: min(100%, 60rem);
    border-top: 1px solid ${t.lineStrong};
  }

  .specs li {
    display: grid;
    gap: 0.2rem;
    padding: 1rem 0.5rem 0;
  }

  .specs li + li {
    border-left: 1px solid ${t.line};
  }

  .v {
    ${tech};
    font-weight: 700;
    font-size: clamp(1.6rem, 3vw, 2.6rem);
  }

  .k {
    ${mono};
    font-size: 0.66rem;
    color: ${t.muted};
  }

  .cta {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 0.75rem;
    margin-top: 1.75rem;
  }

  .cue {
    position: absolute;
    left: 50%;
    bottom: 1rem;
    translate: -50% 0;
    ${mono};
    font-size: 0.66rem;
    color: ${t.muted};
  }

  @media (max-width: 899px) {
    height: auto;
    min-height: 100svh;

    .scrim {
      background: linear-gradient(180deg, rgba(11, 12, 14, 0.5), rgba(11, 12, 14, 0.72) 40%, rgba(11, 12, 14, 0.9));
    }

    .content {
      grid-template-rows: auto 1fr auto auto;
      gap: 2rem;
      padding-bottom: 3rem;
    }

    .specs {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    .specs li:nth-child(3) {
      border-left: 0;
    }

    .cue {
      display: none;
    }
  }
`;

const Chapters = styled.div`
  position: sticky;
  top: 60px;
  z-index: 50;
  background: rgba(20, 22, 25, 0.88);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border-block: 1px solid ${t.line};

  .inner {
    display: flex;
    align-items: center;
    gap: 1.5rem;
    min-height: 56px;
  }

  .name {
    ${tech};
    font-weight: 700;
    font-size: 1.3rem;
    white-space: nowrap;
  }

  nav {
    margin-left: auto;
    overflow-x: auto;
    scrollbar-width: none;
  }

  ul {
    display: flex;
    list-style: none;
  }

  a {
    display: inline-flex;
    align-items: center;
    min-height: 44px;
    padding: 0 0.8rem;
    font-size: 0.85rem;
    color: ${t.muted};
    white-space: nowrap;
    transition: color 0.3s;

    &:hover,
    &[aria-current] {
      color: ${t.white};
    }

    &[aria-current] {
      box-shadow: inset 0 -2px 0 ${t.orange};
    }
  }

  .go {
    color: ${t.orange};
    gap: 0.4rem;
    ${mono};
  }

  @media (max-width: 760px) {
    .name,
    .go {
      display: none;
    }

    nav {
      margin-left: 0;
    }
  }
`;

const Head = styled.div`
  display: grid;
  gap: 1.25rem;
  margin-bottom: clamp(2.5rem, 5vw, 4rem);
`;

const OverviewText = styled.div`
  margin: 2rem 0 clamp(3rem, 6vw, 5rem);

  .big {
    ${tech};
    font-weight: 500;
    font-size: clamp(2rem, 4.6vw, 4.6rem);
    line-height: 1;
    max-width: 80rem;
  }
`;

const SpecGrid = styled.ul`
  list-style: none;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 1rem;

  .cell {
    display: grid;
    gap: 0.4rem;
    padding: 1.5rem;
    background: ${t.graphite};
  }

  .idx {
    ${mono};
    color: ${t.orange};
  }

  .n {
    ${tech};
    font-weight: 800;
    font-size: clamp(3.6rem, 6.5vw, 6rem);
    line-height: 0.9;
  }

  h3 {
    font-size: 1rem;
    font-weight: 600;
  }

  sup {
    ${mono};
    font-size: 0.6rem;
    color: ${t.orange};
    margin-left: 0.2rem;
  }

  p {
    color: ${t.muted};
    font-size: 0.9rem;
  }

  @media (max-width: 860px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`;

const Tabs = styled.div`
  .list {
    display: flex;
    flex-wrap: wrap;
    border: 1px solid ${t.line};
    margin-bottom: 1.5rem;
  }

  [role='tab'] {
    flex: 1 1 0;
    display: flex;
    align-items: center;
    gap: 0.75rem;
    min-height: 64px;
    padding: 0 1.25rem;
    text-align: left;
    ${tech};
    font-weight: 700;
    font-size: clamp(1.2rem, 2vw, 1.7rem);
    color: ${t.muted};
    border-right: 1px solid ${t.line};
    transition: color 0.3s, background 0.3s;

    &:last-child {
      border-right: 0;
    }

    &:hover {
      color: ${t.white};
    }

    &[aria-selected='true'] {
      color: ${t.carbon};
      background: ${t.orange};
    }
  }

  .i {
    ${mono};
    font-size: 0.68rem;
  }

  .panel {
    display: grid;
    grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr);
    gap: clamp(1.5rem, 4vw, 3.5rem);
    align-items: start;
  }

  .stage {
    width: 100%;
    aspect-ratio: 4 / 3;
    border: 1px solid ${t.line};
  }

  .layer {
    position: absolute;
    inset: 0;
    clip-path: inset(0 0 0 100%);
    transition: clip-path 0.9s ${t.ease};

    &[data-on='true'] {
      clip-path: inset(0 0 0 0);
      z-index: 1;
    }
  }

  .tagline {
    position: absolute;
    left: 1rem;
    bottom: 1rem;
    z-index: 2;
    ${mono};
    padding: 0.4rem 0.7rem;
    background: rgba(11, 12, 14, 0.7);
  }

  .copy {
    display: grid;
    gap: 1.25rem;
    justify-items: start;
    animation: v3fade 0.7s ${t.ease};
  }

  @keyframes v3fade {
    from {
      opacity: 0;
      transform: translateY(16px);
    }
  }

  .copy h3 {
    ${tech};
    font-weight: 700;
    font-size: clamp(2.2rem, 3.6vw, 3.4rem);
    line-height: 0.95;
  }

  .items {
    list-style: none;
    width: 100%;
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    border-top: 1px solid ${t.line};
  }

  .items li {
    display: flex;
    gap: 0.75rem;
    padding: 0.8rem 0;
    border-bottom: 1px solid ${t.line};
    font-size: 0.95rem;

    span {
      ${mono};
      color: ${t.orange};
    }
  }

  @media (max-width: 900px) {
    .panel {
      grid-template-columns: minmax(0, 1fr);
    }
  }

  @media (max-width: 520px) {
    [role='tab'] {
      flex-basis: 100%;
      border-right: 0;
      border-bottom: 1px solid ${t.line};
    }

    .items {
      grid-template-columns: minmax(0, 1fr);
    }
  }
`;

const QualityWrap = styled.section`
  border-top: 1px solid ${t.line};

  .pin {
    min-height: calc(100vh - 70px);
    display: flex;
    align-items: center;
    padding-block: clamp(4rem, 8vw, 6rem);
  }

  .grid {
    display: grid;
    grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
    gap: clamp(2rem, 5vw, 4rem);
    align-items: center;
  }

  .copy {
    display: grid;
    gap: 1.25rem;
  }

  .points {
    list-style: none;
    margin-top: 1rem;
    border-top: 1px solid ${t.line};
  }

  .points li {
    display: grid;
    grid-template-columns: 2.5rem minmax(0, 1fr);
    gap: 0.75rem;
    padding: 1.1rem 0;
    border-bottom: 1px solid ${t.line};
    opacity: 0.4;
    transition: opacity 0.5s;

    &[data-on='true'] {
      opacity: 1;
    }
  }

  .n {
    ${mono};
    color: ${t.orange};
    padding-top: 0.3rem;
  }

  h3 {
    ${tech};
    font-weight: 700;
    font-size: 1.6rem;
  }

  .points p {
    color: ${t.muted};
    font-size: 0.95rem;
  }

  .clip {
    position: relative;
    width: 100%;
    aspect-ratio: 4 / 3;
    overflow: hidden;
  }

  .zoom {
    position: absolute;
    inset: 0;
  }

  .spot {
    position: absolute;
    display: grid;
    place-items: center;
    width: 34px;
    height: 34px;
    translate: -50% -50%;
    border-radius: 50%;
    background: rgba(11, 12, 14, 0.7);
    border: 1px solid ${t.titanium};
    ${mono};
    font-size: 0.7rem;
    transition: background 0.4s, transform 0.5s ${t.ease};

    &::after {
      content: '';
      position: absolute;
      inset: -8px;
      border-radius: 50%;
      border: 1px solid ${t.orange};
      opacity: 0;
    }

    &[data-on='true'] {
      background: ${t.orange};
      color: ${t.carbon};
      border-color: ${t.orange};
      transform: scale(1.2);

      &::after {
        animation: v3ping 1.6s ease-out infinite;
      }
    }
  }

  @keyframes v3ping {
    from {
      opacity: 1;
      transform: scale(0.8);
    }
    to {
      opacity: 0;
      transform: scale(1.8);
    }
  }

  .cap {
    ${mono};
    padding: 0.8rem 1rem;
    border-top: 1px solid ${t.line};
    color: ${t.muted};
  }

  @media (max-width: 899px) {
    .grid {
      grid-template-columns: minmax(0, 1fr);
    }

    .points li {
      opacity: 1;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .points li {
      opacity: 1;
    }
  }
`;

const Stack = styled(StackCards)`
  list-style: none;
  display: grid;
  gap: 2rem;

  .card {
    position: sticky;
    display: grid;
    grid-template-columns: minmax(0, 0.6fr) minmax(0, 1.4fr) 8rem;
    min-height: 22rem;
    background: ${t.steel};
    border: 1px solid ${t.lineStrong};
    transform-origin: 50% 0;
    overflow: hidden;
  }

  .num {
    ${tech};
    font-weight: 800;
    font-size: clamp(5rem, 12vw, 11rem);
    line-height: 0.8;
    padding: 1.5rem;
    color: ${t.orange};
    border-right: 1px solid ${t.line};
  }

  .body {
    display: grid;
    align-content: end;
    gap: 0.9rem;
    padding: 2rem;
  }

  h3 {
    ${tech};
    font-weight: 700;
    font-size: clamp(2.2rem, 4vw, 3.6rem);
    line-height: 0.95;
  }

  p {
    color: ${t.muted};
    max-width: 30rem;
  }

  .flag {
    ${check(12, 'rgba(200, 204, 209, 0.22)')};
    border-left: 1px solid ${t.line};
  }

  @media (max-width: 760px) {
    .card {
      grid-template-columns: minmax(0, 1fr);
      min-height: 0;
    }

    .num {
      border-right: 0;
      border-bottom: 1px solid ${t.line};
      font-size: 4.5rem;
    }

    .flag {
      height: 24px;
      border-left: 0;
      border-top: 1px solid ${t.line};
    }
  }
`;

const NetGrid = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: 2.5rem clamp(2rem, 5vw, 4rem);
  align-items: center;

  .copy {
    display: grid;
    gap: 1.25rem;
  }

  .globe {
    width: 100%;
    aspect-ratio: 16 / 10;
    overflow: hidden;
  }

  .table {
    grid-column: 1 / -1;
    width: 100%;
    border-collapse: collapse;
    border: 1px solid ${t.line};
  }

  th,
  td {
    padding: 1.1rem 1rem;
    text-align: left;
    border-bottom: 1px solid ${t.line};
  }

  thead th {
    ${mono};
    font-weight: 500;
    color: ${t.muted};
  }

  tbody th {
    ${tech};
    font-weight: 700;
    font-size: clamp(1.4rem, 2.4vw, 2.2rem);
  }

  td {
    color: ${t.muted};
  }

  .mono {
    ${mono};
  }

  .time {
    color: ${t.orange};
    font-size: 1rem;
  }

  @media (max-width: 860px) {
    grid-template-columns: minmax(0, 1fr);

    thead th:nth-child(3),
    td:nth-child(3) {
      display: none;
    }

    th,
    td {
      padding: 0.9rem 0.6rem;
    }
  }
`;

const ProcGrid = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: 3rem clamp(2rem, 5vw, 4rem);

  .intro {
    position: sticky;
    top: 150px;
    align-self: start;
    display: grid;
    gap: 1.25rem;
  }

  .tl li {
    min-height: 34vh;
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
    color: ${t.orange};
  }

  .tl h3 {
    ${tech};
    font-weight: 700;
    font-size: clamp(2.4rem, 4.4vw, 4rem);
    line-height: 0.95;
  }

  .tl p {
    color: ${t.muted};
    max-width: 24rem;
  }

  @media (max-width: 860px) {
    grid-template-columns: minmax(0, 1fr);

    .intro {
      position: relative;
      top: 0;
    }

    .tl li {
      min-height: 0;
      padding-bottom: 2.5rem;
    }
  }
`;

const PartnerGrid = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.2fr);
  gap: clamp(2rem, 5vw, 4rem);
  align-items: center;

  .pic {
    width: 100%;
    aspect-ratio: 3 / 4;
    overflow: hidden;
  }

  .copy {
    display: grid;
    gap: 1.5rem;
  }

  h2 {
    ${tech};
    font-weight: 700;
    font-size: clamp(2.4rem, 4.6vw, 4.4rem);
    line-height: 0.95;
  }

  blockquote p {
    font-size: clamp(1.3rem, 2vw, 1.75rem);
    line-height: 1.4;
  }

  blockquote footer {
    ${mono};
    margin-top: 1rem;
    color: ${t.orange};
  }

  .cards {
    list-style: none;
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1rem;
  }

  .cards li {
    display: grid;
    gap: 0.5rem;
    padding: 1.5rem;
    background: ${t.graphite};
  }

  .cards h3 {
    ${tech};
    font-weight: 700;
    font-size: 1.5rem;
  }

  .cards p {
    color: ${t.muted};
    font-size: 0.95rem;
  }

  @media (max-width: 860px) {
    grid-template-columns: minmax(0, 1fr);

    .pic {
      max-width: 26rem;
    }
  }

  @media (max-width: 560px) {
    .cards {
      grid-template-columns: minmax(0, 1fr);
    }
  }
`;

const FaqGrid = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.2fr);
  gap: 3rem;

  .acc {
    border: 1px solid ${t.line};
  }

  [data-item] + [data-item] {
    border-top: 1px solid ${t.line};
  }

  [data-trigger] {
    display: grid;
    grid-template-columns: 3rem minmax(0, 1fr) 1.5rem;
    align-items: center;
    gap: 1rem;
    width: 100%;
    min-height: 68px;
    padding: 1rem 1.25rem;
    text-align: left;
    font-weight: 600;
    font-size: 1.05rem;
  }

  .n {
    ${mono};
    color: ${t.orange};
  }

  [data-icon] {
    position: relative;
    width: 16px;
    height: 16px;

    &::before,
    &::after {
      content: '';
      position: absolute;
      left: 0;
      top: 50%;
      width: 100%;
      height: 1.5px;
      background: currentColor;
      transition: transform 0.4s ${t.ease};
    }

    &::after {
      transform: rotate(90deg);
    }
  }

  [data-open='true'] [data-icon]::after {
    transform: rotate(0deg);
  }

  [data-open='true'] [data-trigger] {
    color: ${t.orange};
  }

  [data-panel] p {
    padding: 0 1.25rem 1.5rem 5.25rem;
    color: ${t.muted};
  }

  @media (max-width: 860px) {
    grid-template-columns: minmax(0, 1fr);

    [data-panel] p {
      padding-left: 1.25rem;
    }
  }
`;

const Footnotes = styled.section`
  border-top: 1px solid ${t.line};
  padding-block: 2.5rem;

  ol {
    padding-left: 1.2rem;
    display: grid;
    gap: 0.5rem;
    max-width: 60rem;
    color: ${t.muted};
    font-size: 0.8rem;
    line-height: 1.6;
  }

  li::marker {
    ${mono};
    color: ${t.orange};
  }
`;
