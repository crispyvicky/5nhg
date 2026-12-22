'use client';

import Link from 'next/link';
import { useRef } from 'react';
import styled from 'styled-components';
import LogoMark from '@/components/Brand/LogoMark';
import Accordion from '@/components/shared/Accordion';
import { images } from '@/content/images';
import { faq, hero, partner, portfolio, quality, reach, stats, values } from '@/content/home';
import { products } from '@/content/pages';
import { footer, offices } from '@/content/site';
import CircularText from '@/motion/CircularText';
import Counter from '@/motion/Counter';
import DosageTimeline from '@/motion/DosageTimeline';
import { gsap, reducedMotion, ScrollTrigger, useGSAP } from '@/motion/gsap';
import HoverPreview from '@/motion/HoverPreview';
import LottieIcon from '@/motion/LottieIcon';
import Marquee from '@/motion/Marquee';
import Parallax from '@/motion/Parallax';
import Proximity from '@/motion/Proximity';
import Reveal from '@/motion/Reveal';
import ScrubText from '@/motion/ScrubText';
import { LocalTime, Photo, useVersionLinks } from '../shared';
import { Arrow, Btn, cond, Display, Frame, Ghost, Label, Lead, Section, Serif, t, Wrap } from './ui';

const img = images.v1;
const PRESSURE = [{ tag: 'wght', from: 700, to: 300 }];

export default function Home() {
  return (
    <>
      <Hero />
      <Statement />
      <Stats />
      <Portfolio />
      <Story />
      <Process />
      <Reach />
      <Values />
      <Partner />
      <Faq />
    </>
  );
}

function Hero() {
  const { href } = useVersionLinks('v1');
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      const calm = reducedMotion();
      if (!calm) {
        gsap.from(el.querySelectorAll('[data-rise]'), {
          yPercent: 105,
          duration: 1.6,
          stagger: 0.1,
          delay: 0.25,
          ease: 'expo.out',
        });
        gsap.from(el.querySelectorAll('[data-fade]'), { opacity: 0, y: 20, stagger: 0.08, delay: 0.9 });
      }

      const mm = gsap.matchMedia();
      mm.add('(min-width: 760px) and (prefers-reduced-motion: no-preference)', () => {
        const plate = el.querySelector('[data-plate]');
        const pic = el.querySelector('[data-plate-pic]');
        const caption = el.querySelectorAll('[data-caption]');
        gsap
          .timeline({
            scrollTrigger: { trigger: plate, start: 'top top', end: '+=110%', pin: true, scrub: 0.8 },
          })
          .fromTo(
            plate,
            { clipPath: 'inset(0% 0% 0% 0% round 0px)' },
            { clipPath: 'inset(10% 16% 10% 16% round 32px)', ease: 'power2.inOut' }
          )
          .fromTo(pic, { scale: 1.2 }, { scale: 1, ease: 'power2.inOut' }, 0)
          .from(caption, { opacity: 0, y: 40, stagger: 0.1, ease: 'power2.out' }, 0.35);
      });
      return () => mm.revert();
    },
    { scope: root }
  );

  return (
    <HeroWrap ref={root}>
      <Wrap>
        <div className="meta" data-fade>
          <Label>{hero.eyebrow}</Label>
          <p>APIs · Intermediates · Pellets</p>
          <p className="hide-sm">Dubai · New Jersey · Vilnius</p>
        </div>
        <h1 className="title">
          <span className="line">
            <span data-rise>
              <Proximity text="Advancing" axes={PRESSURE} />
            </span>
          </span>
          <span className="line">
            <span data-rise>
              <Proximity text="healthcare" axes={PRESSURE} />
            </span>
          </span>
          <span className="line serif">
            <span data-rise>
              <Serif>across borders.</Serif>
            </span>
          </span>
        </h1>
        <div className="foot">
          <p className="body" data-fade>
            {hero.body}
          </p>
          <div className="ctas" data-fade>
            <Btn href={href('products')}>
              {hero.primary}
              <span className="dot">
                <Arrow />
              </span>
            </Btn>
            <Ghost href={href('contact')}>
              {hero.secondary}
              <span className="dot">
                <Arrow />
              </span>
            </Ghost>
          </div>
          <CircularText text="From molecule to market • quality first • " size={132} className="badge">
            <LogoMark size={40} />
          </CircularText>
        </div>
      </Wrap>
      <div className="plate" data-plate>
        <div className="pic" data-plate-pic>
          <Photo img={img.homeHero} priority sizes="100vw" />
        </div>
        <div className="caption">
          <p data-caption>
            <span>40+</span> markets
          </p>
          <p data-caption>
            <span>03</span> global hubs
          </p>
        </div>
      </div>
    </HeroWrap>
  );
}

function Statement() {
  return (
    <Section aria-labelledby="v1-intro">
      <Wrap>
        <StatementGrid>
          <div className="aside">
            <Label id="v1-intro">(01) — Who we are</Label>
            <div className="pills" aria-hidden="true">
              <Frame className="pill">
                <Photo img={img.homeQuality} sizes="160px" decorative />
              </Frame>
              <Frame className="pill">
                <Photo img={img.aboutStory} sizes="160px" decorative />
              </Frame>
            </div>
          </div>
          <ScrubText className="big">
            NHG Pharma connects trusted pharmaceutical innovation with healthcare markets around the world — APIs,
            intermediates and pellets, sourced with clarity and care, from the manufacturer’s floor to the patient’s
            hands.
          </ScrubText>
        </StatementGrid>
      </Wrap>
    </Section>
  );
}

function Stats() {
  return (
    <Section $tone="paper" aria-label="NHG Pharma in numbers" style={{ paddingBlock: 'clamp(3rem, 6vw, 5rem)' }}>
      <Wrap>
        <StatGrid forwardedAs="ul" y={30}>
          {stats.map((s) => (
            <li key={s.label}>
              <Counter value={s.value} suffix={s.suffix} className="n" />
              <h3>{s.label}</h3>
              <p>{s.detail}</p>
            </li>
          ))}
        </StatGrid>
      </Wrap>
    </Section>
  );
}

function Portfolio() {
  const { href } = useVersionLinks('v1');
  const previews = [img.apis, img.intermediates, img.pellets, img.capabilitiesSide];
  return (
    <Section aria-labelledby="v1-portfolio">
      <Wrap>
        <Head>
          <Label>(02) — Portfolio</Label>
          <Display id="v1-portfolio">
            Solutions, <Serif>built around you.</Serif>
          </Display>
        </Head>
        <Rows forwardedAs="ol" images={previews} width={340} height={240} radius={20}>
          {portfolio.map((p, i) => (
            <li key={p.id} data-preview={i}>
              <Link href={href(p.id === 'sourcing' ? 'contact' : `products#${p.id}`)}>
                <span className="n">0{i + 1}</span>
                <span className="name">{p.title}</span>
                <span className="body">{p.body}</span>
                <span className="go" aria-hidden="true">
                  <Arrow />
                </span>
              </Link>
            </li>
          ))}
        </Rows>
      </Wrap>
    </Section>
  );
}

function Story() {
  const root = useRef<HTMLElement>(null);
  const pics = [img.homeQuality, img.capabilitiesSide, img.homePeople];

  useGSAP(
    () => {
      const el = root.current;
      if (!el || reducedMotion()) return;
      const layers = gsap.utils.toArray<HTMLElement>('[data-layer]', el);
      const blocks = gsap.utils.toArray<HTMLElement>('[data-block]', el);
      blocks.forEach((block, i) => {
        if (i === 0 || !layers[i]) return;
        gsap.fromTo(
          layers[i],
          { clipPath: 'inset(100% 0% 0% 0%)' },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            ease: 'none',
            scrollTrigger: { trigger: block, start: 'top 85%', end: 'top 35%', scrub: true },
          }
        );
      });
      ScrollTrigger.create({
        trigger: el.querySelector('[data-blocks]'),
        start: 'top center',
        end: 'bottom center',
        onUpdate: (self) => {
          const n = Math.min(layers.length, Math.floor(self.progress * blocks.length) + 1);
          const out = el.querySelector('[data-count]');
          if (out) out.textContent = `0${n}`;
        },
      });
    },
    { scope: root }
  );

  return (
    <StoryWrap ref={root} $tone="sand" aria-labelledby="v1-quality">
      <Wrap>
        <Head>
          <Label>(03) — {quality.eyebrow}</Label>
          <Display id="v1-quality">
            Partnership <Serif>at every turn.</Serif>
          </Display>
        </Head>
        <div className="grid">
          <div className="sticky">
            <Frame className="stack">
              {pics.map((p, i) => (
                <div key={i} className="layer" data-layer>
                  <Photo img={p} sizes="(max-width: 900px) 92vw, 45vw" decorative={i > 0} />
                </div>
              ))}
              <p className="count" aria-hidden="true">
                <span data-count>01</span> / 0{pics.length}
              </p>
            </Frame>
          </div>
          <ol className="blocks" data-blocks>
            {quality.points.map((p, i) => (
              <li key={p.title} data-block data-lottie-hover>
                <LottieIcon name={p.icon} tone="espresso" size={64} />
                <span className="n">0{i + 1}</span>
                <h3>{p.title}</h3>
                <p>{p.body}</p>
              </li>
            ))}
            <li data-block className="note">
              <p>{quality.note}</p>
            </li>
          </ol>
        </div>
      </Wrap>
    </StoryWrap>
  );
}

function Process() {
  return (
    <Section $tone="paper" aria-labelledby="v1-process">
      <Wrap>
        <ProcessGrid>
          <div className="intro">
            <Label>(04) — How supply moves</Label>
            <Display id="v1-process" as="h2">
              From molecule <Serif>to market.</Serif>
            </Display>
            <Lead>
              Four calm, documented steps. Scroll to follow a capsule from your specification to final delivery.
            </Lead>
          </div>
          <DosageTimeline
            className="timeline"
            steps={products.process}
            track="rgba(33,25,21,0.25)"
            line={t.accent}
            capsule={[t.accent, t.paper]}
          />
        </ProcessGrid>
      </Wrap>
    </Section>
  );
}

function Reach() {
  return (
    <ReachWrap $tone="ink" aria-labelledby="v1-reach">
      <Parallax speed={8} className="bg">
        <Photo img={img.homeNetwork} sizes="100vw" decorative />
      </Parallax>
      <Wrap className="inner">
        <Head className="light">
          <Label>(05) — {reach.eyebrow}</Label>
          <Display id="v1-reach">
            Global reach, <Serif>local understanding.</Serif>
          </Display>
          <Lead>{reach.body}</Lead>
        </Head>
        <Reveal as="ul" className="cities" y={40}>
          {offices.map((o) => (
            <li key={o.city}>
              <h3>{o.city}</h3>
              <p className="role">
                {o.role} · {o.country}
              </p>
              <LocalTime tz={o.tz} className="time" />
            </li>
          ))}
        </Reveal>
      </Wrap>
      <Marquee className="ticker" duration={36}>
        {footer.marquee.map((m) => (
          <span key={m}>
            {m} <i aria-hidden="true">✺</i>
          </span>
        ))}
      </Marquee>
    </ReachWrap>
  );
}

function Values() {
  return (
    <Section aria-labelledby="v1-values">
      <Wrap>
        <Head>
          <Label>(06) — Values</Label>
          <Display id="v1-values">
            What we <Serif>stand for.</Serif>
          </Display>
        </Head>
        <ValueGrid forwardedAs="ul" y={50}>
          {values.map((v, i) => (
            <li key={v.title} data-lottie-hover>
              <span className="n">0{i + 1}</span>
              <LottieIcon name={v.icon} tone="espresso" size={72} />
              <h3>{v.title}</h3>
              <p>{v.body}</p>
            </li>
          ))}
        </ValueGrid>
      </Wrap>
    </Section>
  );
}

function Partner() {
  return (
    <Section $tone="paper" aria-labelledby="v1-partner">
      <Wrap>
        <PartnerGrid>
          <Frame className="portrait">
            <Parallax speed={6} style={{ position: 'absolute', inset: 0 }}>
              <Photo img={img.homePeople} sizes="(max-width: 900px) 92vw, 36vw" />
            </Parallax>
          </Frame>
          <div className="copy">
            <Label>(07) — {partner.eyebrow}</Label>
            <h2 id="v1-partner" className="sr-only">
              {partner.title}
            </h2>
            <blockquote>
              <p>“{partner.quote}”</p>
              <footer>— {partner.quoteBy}</footer>
            </blockquote>
            <ul className="cards">
              {partner.cards.map((c) => (
                <li key={c.title}>
                  <h3>{c.title}</h3>
                  <p>{c.body}</p>
                </li>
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
    <Section aria-labelledby="v1-faq">
      <Wrap>
        <FaqGrid>
          <div>
            <Label>(08) — Questions</Label>
            <Display id="v1-faq" style={{ fontSize: 'clamp(3rem, 7vw, 7rem)' }}>
              Good to <Serif>know.</Serif>
            </Display>
          </div>
          <Accordion
            className="acc"
            items={faq.items}
            renderIndex={(i) => <span className="n">0{i + 1}</span>}
          />
        </FaqGrid>
      </Wrap>
    </Section>
  );
}

/* ——— styles ——— */

const HeroWrap = styled.section`
  padding-top: clamp(6.5rem, 11vw, 8.5rem);

  .meta {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    gap: 0.75rem 2rem;
    padding-bottom: 1.25rem;
    border-bottom: 1px solid ${t.line};
    font-family: var(--font-mono), monospace;
    font-size: 0.78rem;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: ${t.muted};
  }

  .title {
    ${cond};
    font-weight: 700;
    font-size: min(19.5vw, 21rem);
    line-height: 0.8;
    letter-spacing: -0.015em;
    margin-top: 1.5rem;
  }

  .line {
    display: block;
    overflow: clip;
    padding-bottom: 0.04em;

    > span {
      display: block;
    }
  }

  .serif {
    font-size: 0.52em;
    line-height: 1.05;
    color: ${t.accentInk};
    text-align: right;
  }

  .foot {
    display: grid;
    grid-template-columns: minmax(0, 1.2fr) auto auto;
    align-items: end;
    gap: 2rem 3rem;
    padding-block: 2.5rem clamp(2.5rem, 5vw, 4rem);
  }

  .body {
    max-width: 30rem;
    color: ${t.muted};
    font-size: 1.1rem;
  }

  .ctas {
    display: flex;
    flex-wrap: wrap;
    gap: 0.75rem;
  }

  .badge {
    color: ${t.ink};
  }

  .plate {
    position: relative;
    height: 100vh;
    min-height: 34rem;
    overflow: hidden;
    background: ${t.ink};
  }

  .pic {
    position: absolute;
    inset: 0;
  }

  .caption {
    position: absolute;
    inset: auto 0 0;
    display: flex;
    justify-content: space-between;
    padding: clamp(1.5rem, 4vw, 3.5rem);
    color: ${t.paper};
    pointer-events: none;

    p {
      ${cond};
      font-weight: 600;
      font-size: clamp(1.3rem, 2.5vw, 2.2rem);
      text-shadow: 0 2px 30px rgba(0, 0, 0, 0.35);
    }

    span {
      color: ${t.accent};
    }
  }

  @media (max-width: 960px) {
    .foot {
      grid-template-columns: minmax(0, 1fr);
    }

    .badge {
      display: none !important;
    }
  }

  @media (max-width: 640px) {
    .hide-sm {
      display: none;
    }

    .plate {
      height: 70vh;
      min-height: 0;
    }
  }
`;

const Head = styled.div`
  display: grid;
  gap: 1.5rem;
  margin-bottom: clamp(3rem, 6vw, 5rem);

  ${Display} em {
    color: ${t.accentInk};
  }

  &.light ${Display} em {
    color: ${t.accent};
  }

  &.light ${Lead} {
    color: rgba(243, 239, 231, 0.75);
  }
`;

const StatementGrid = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 0.32fr) minmax(0, 1fr);
  gap: 2rem 4rem;

  .aside {
    display: grid;
    align-content: start;
    gap: 2rem;
  }

  .pills {
    display: flex;
    gap: 0.6rem;
  }

  .pill {
    width: 110px;
    height: 64px;
    border-radius: 999px;
  }

  .big {
    font-size: clamp(1.75rem, 3.9vw, 3.6rem);
    line-height: 1.12;
    font-weight: 500;
    letter-spacing: -0.035em;
    text-indent: 18%;

    div {
      text-indent: 0;
    }
  }

  @media (max-width: 860px) {
    grid-template-columns: minmax(0, 1fr);

    .big {
      text-indent: 0;
    }
  }
`;

const StatGrid = styled(Reveal)`
  list-style: none;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));

  li {
    display: grid;
    gap: 0.4rem;
    padding: 1.5rem clamp(1rem, 2vw, 2rem);
    border-left: 1px solid ${t.line};
  }

  li:first-child {
    border-left: 0;
    padding-left: 0;
  }

  .n {
    ${cond};
    font-weight: 700;
    font-size: clamp(4rem, 9vw, 8.5rem);
    line-height: 0.85;
  }

  h3 {
    font-size: 1rem;
    font-weight: 600;
  }

  p {
    color: ${t.muted};
    font-size: 0.92rem;
  }

  @media (max-width: 760px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));

    li:nth-child(odd) {
      border-left: 0;
      padding-left: 0;
    }

    li:nth-child(n + 3) {
      border-top: 1px solid ${t.line};
    }
  }
`;

const Rows = styled(HoverPreview)`
  list-style: none;
  border-top: 1px solid ${t.ink};

  li {
    border-bottom: 1px solid ${t.ink};
  }

  a {
    position: relative;
    display: grid;
    grid-template-columns: 4rem minmax(0, 1.3fr) minmax(0, 1fr) 3.5rem;
    align-items: center;
    gap: 1.5rem;
    padding: clamp(1.25rem, 2.6vw, 2.25rem) 0;
    isolation: isolate;
    transition: color 0.5s ${t.ease}, padding 0.6s ${t.ease};

    &::before {
      content: '';
      position: absolute;
      inset: 0 -1rem;
      z-index: -1;
      background: ${t.ink};
      transform: scaleY(0);
      transform-origin: bottom;
      transition: transform 0.6s ${t.ease};
    }

    &:hover,
    &:focus-visible {
      color: ${t.paper};
      padding-left: 1rem;

      &::before {
        transform: scaleY(1);
      }

      .go {
        background: ${t.accent};
        color: ${t.ink};
        transform: rotate(-45deg);
      }

      .body {
        color: rgba(243, 239, 231, 0.75);
      }
    }
  }

  .n {
    font-family: var(--font-mono), monospace;
    font-size: 0.85rem;
  }

  .name {
    ${cond};
    font-weight: 700;
    font-size: clamp(2rem, 4.6vw, 4.4rem);
    line-height: 0.9;
  }

  .body {
    color: ${t.muted};
    transition: color 0.5s;
  }

  .go {
    display: grid;
    place-items: center;
    width: 52px;
    height: 52px;
    border-radius: 50%;
    box-shadow: inset 0 0 0 1px currentColor;
    justify-self: end;
    transition: transform 0.6s ${t.ease}, background 0.4s;
  }

  @media (max-width: 760px) {
    a {
      grid-template-columns: 2.5rem minmax(0, 1fr) 3rem;
    }

    .body {
      grid-column: 2 / 3;
      grid-row: 2;
    }

    .go {
      grid-row: 1 / span 2;
      grid-column: 3;
    }
  }
`;

const StoryWrap = styled(Section)`
  .grid {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    gap: clamp(2rem, 6vw, 6rem);
  }

  .sticky {
    position: sticky;
    top: 110px;
    align-self: start;
  }

  .stack {
    width: 100%;
    aspect-ratio: 4 / 5;
    max-height: calc(100vh - 140px);
  }

  .layer {
    position: absolute;
    inset: 0;
  }

  .count {
    position: absolute;
    left: 1.25rem;
    bottom: 1.25rem;
    padding: 0.4rem 0.8rem;
    border-radius: 999px;
    background: ${t.paper};
    font-family: var(--font-mono), monospace;
    font-size: 0.8rem;
  }

  .blocks {
    list-style: none;
  }

  .blocks li {
    display: grid;
    gap: 0.9rem;
    align-content: center;
    min-height: 70vh;
    border-top: 1px solid ${t.line};
    padding-block: 3rem;
  }

  .n {
    font-family: var(--font-mono), monospace;
    font-size: 0.85rem;
    color: ${t.accentInk};
  }

  h3 {
    ${cond};
    font-weight: 700;
    font-size: clamp(2.6rem, 5vw, 4.8rem);
    line-height: 0.9;
  }

  .blocks p {
    color: ${t.muted};
    font-size: 1.1rem;
    max-width: 28rem;
  }

  .note p {
    font-family: var(--font-serif), Georgia, serif;
    font-style: italic;
    color: ${t.ink};
    font-size: clamp(2rem, 3.6vw, 3.2rem);
    line-height: 1.1;
  }

  @media (max-width: 860px) {
    .grid {
      grid-template-columns: minmax(0, 1fr);
    }

    .sticky {
      position: relative;
      top: 0;
    }

    .layer:not(:first-child) {
      display: none;
    }

    .blocks li {
      min-height: 0;
    }
  }
`;

const ProcessGrid = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: 3rem clamp(2rem, 6vw, 6rem);

  .intro {
    position: sticky;
    top: 120px;
    align-self: start;
    display: grid;
    gap: 1.5rem;
  }

  ${Display} em {
    color: ${t.accentInk};
  }

  .timeline li {
    min-height: 38vh;
    display: grid;
    align-content: start;
    gap: 0.6rem;
    padding-top: 0.5rem;
    opacity: 0.35;
    transition: opacity 0.6s ${t.ease};

    &[data-on='true'] {
      opacity: 1;
    }
  }

  [data-step-num] {
    font-family: var(--font-mono), monospace;
    font-size: 0.85rem;
    color: ${t.accentInk};
  }

  .timeline h3 {
    ${cond};
    font-weight: 700;
    font-size: clamp(2.8rem, 5vw, 4.6rem);
    line-height: 0.9;
  }

  .timeline p {
    color: ${t.muted};
    max-width: 24rem;
  }

  @media (max-width: 860px) {
    grid-template-columns: minmax(0, 1fr);

    .intro {
      position: relative;
      top: 0;
    }

    .timeline li {
      min-height: 0;
      padding-bottom: 3rem;
    }
  }
`;

const ReachWrap = styled(Section)`
  overflow: hidden;
  padding-bottom: 0;

  .bg {
    position: absolute !important;
    inset: 0;
    opacity: 0.28;
  }

  .inner {
    position: relative;
  }

  .cities {
    list-style: none;
    border-top: 1px solid rgba(243, 239, 231, 0.25);
  }

  .cities li {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr) auto;
    align-items: baseline;
    gap: 1rem 2rem;
    padding: 1.5rem 0;
    border-bottom: 1px solid rgba(243, 239, 231, 0.25);
  }

  h3 {
    ${cond};
    font-weight: 700;
    font-size: clamp(3rem, 8vw, 7.5rem);
    line-height: 0.85;
  }

  .role {
    color: rgba(243, 239, 231, 0.72);
  }

  .time {
    font-family: var(--font-mono), monospace;
    font-size: clamp(1rem, 1.6vw, 1.4rem);
    color: ${t.accent};
  }

  .ticker {
    position: relative;
    margin-top: clamp(4rem, 8vw, 7rem);
    padding-block: 1.25rem;
    background: ${t.accent};
    color: ${t.ink};

    span {
      ${cond};
      font-weight: 700;
      font-size: clamp(2rem, 4vw, 3.4rem);
      padding-right: 2rem;
    }

    i {
      font-style: normal;
      padding-left: 2rem;
    }
  }

  @media (max-width: 760px) {
    .cities li {
      grid-template-columns: minmax(0, 1fr) auto;
    }

    .role {
      grid-column: 1 / -1;
      grid-row: 2;
    }
  }
`;

const ValueGrid = styled(Reveal)`
  list-style: none;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  border-top: 1px solid ${t.ink};

  li {
    display: grid;
    align-content: start;
    gap: 1rem;
    padding: 2rem clamp(1rem, 2vw, 1.75rem) 2.5rem;
    border-right: 1px solid ${t.line};
    transition: background 0.5s ${t.ease};

    &:hover {
      background: ${t.paper};
    }
  }

  li:last-child {
    border-right: 0;
  }

  .n {
    font-family: var(--font-mono), monospace;
    font-size: 0.8rem;
    color: ${t.muted};
  }

  h3 {
    ${cond};
    font-weight: 700;
    font-size: clamp(1.9rem, 2.6vw, 2.5rem);
    line-height: 0.92;
  }

  p {
    color: ${t.muted};
  }

  @media (max-width: 960px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));

    li:nth-child(2) {
      border-right: 0;
    }

    li:nth-child(n + 3) {
      border-top: 1px solid ${t.line};
    }
  }

  @media (max-width: 540px) {
    grid-template-columns: minmax(0, 1fr);

    li {
      border-right: 0;
      border-top: 1px solid ${t.line};
    }
  }
`;

const PartnerGrid = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.2fr);
  gap: clamp(2rem, 6vw, 6rem);
  align-items: center;

  .portrait {
    width: 100%;
    aspect-ratio: 3 / 4;
    border-radius: 999px 999px 28px 28px;
  }

  .copy {
    display: grid;
    gap: 2rem;
  }

  blockquote p {
    font-family: var(--font-serif), Georgia, serif;
    font-style: italic;
    font-size: clamp(1.9rem, 3.6vw, 3.3rem);
    line-height: 1.1;
    letter-spacing: -0.02em;
  }

  blockquote footer {
    margin-top: 1.25rem;
    font-family: var(--font-mono), monospace;
    font-size: 0.8rem;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    color: ${t.muted};
  }

  .cards {
    list-style: none;
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1rem;
  }

  .cards li {
    padding: 1.5rem;
    border-radius: 20px;
    background: ${t.bg};
    display: grid;
    gap: 0.5rem;
  }

  .cards h3 {
    ${cond};
    font-weight: 700;
    font-size: 1.8rem;
    line-height: 0.95;
  }

  .cards p {
    color: ${t.muted};
    font-size: 0.95rem;
  }

  @media (max-width: 860px) {
    grid-template-columns: minmax(0, 1fr);

    .portrait {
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

  ${Display} {
    margin-top: 1.5rem;
  }

  ${Display} em {
    color: ${t.accentInk};
  }

  .acc {
    border-top: 1px solid ${t.ink};
  }

  [data-item] {
    border-bottom: 1px solid ${t.ink};
  }

  [data-trigger] {
    display: grid;
    grid-template-columns: 3rem minmax(0, 1fr) 2.5rem;
    align-items: center;
    gap: 1rem;
    width: 100%;
    min-height: 72px;
    padding: 1.25rem 0;
    text-align: left;
    font-size: clamp(1.1rem, 1.6vw, 1.35rem);
    font-weight: 600;
  }

  .n {
    font-family: var(--font-mono), monospace;
    font-size: 0.8rem;
    color: ${t.accentInk};
  }

  [data-icon] {
    position: relative;
    width: 40px;
    height: 40px;
    border-radius: 50%;
    box-shadow: inset 0 0 0 1px ${t.ink};
    transition: background 0.4s, transform 0.6s ${t.ease};

    &::before,
    &::after {
      content: '';
      position: absolute;
      left: 50%;
      top: 50%;
      width: 14px;
      height: 1.5px;
      background: currentColor;
      translate: -50% -50%;
    }

    &::after {
      rotate: 90deg;
    }
  }

  [data-open='true'] [data-icon] {
    background: ${t.accent};
    box-shadow: none;
    transform: rotate(45deg);
  }

  [data-panel] p {
    padding: 0 3.5rem 1.75rem 4rem;
    color: ${t.muted};
    font-size: 1.05rem;
  }

  @media (max-width: 860px) {
    grid-template-columns: minmax(0, 1fr);

    [data-panel] p {
      padding-left: 0;
      padding-right: 0;
    }
  }
`;
