'use client';

import { useRef, useState } from 'react';
import styled from 'styled-components';
import Accordion from '@/components/shared/Accordion';
import { images } from '@/content/images';
import { faq, hero, intro, partner, portfolio, quality, reach, stats, values } from '@/content/home';
import { products } from '@/content/pages';
import { offices } from '@/content/site';
import Counter from '@/motion/Counter';
import DragRail from '@/motion/DragRail';
import { gsap, reducedMotion, useGSAP } from '@/motion/gsap';
import LottieIcon from '@/motion/LottieIcon';
import Marquee from '@/motion/Marquee';
import Parallax from '@/motion/Parallax';
import Reveal from '@/motion/Reveal';
import StackCards from '@/motion/StackCards';
import { LocalTime, Photo, useVersionLinks } from '../shared';
import Catalogue from './Catalogue';
import Flow from './Flow';
import Molecule from './Molecule';
import { Arrow, Blob, Btn, Display, Frame, grotesk, Label, Lead, Mark, mono, Section, Soft, t, Wrap } from './ui';

const img = images.v5;

export default function Home() {
  return (
    <>
      <Hero />
      <Ticker />
      <Bento />
      <Finder />
      <Supply />
      <Quality />
      <Values />
      <Network />
      <People />
      <Faq />
    </>
  );
}

function Hero() {
  const root = useRef<HTMLElement>(null);
  const { href } = useVersionLinks('v5');

  useGSAP(
    () => {
      const el = root.current;
      if (!el || reducedMotion()) return;
      gsap.from(el.querySelectorAll('[data-l] > span'), { yPercent: 115, rotate: 4, stagger: 0.1, duration: 1.3, ease: 'expo.out', delay: 0.15 });
      gsap.from(el.querySelectorAll('[data-f]'), { opacity: 0, y: 24, stagger: 0.08, duration: 1, delay: 0.55 });
      gsap.from(el.querySelector('[data-orb]'), { scale: 0.6, opacity: 0, duration: 1.6, ease: 'expo.out', delay: 0.2 });
      gsap.from(el.querySelectorAll('[data-chip]'), { scale: 0, stagger: 0.12, duration: 0.8, ease: 'back.out(2)', delay: 0.9 });
      el.querySelectorAll('[data-chip]').forEach((c, i) => {
        gsap.to(c, { y: i % 2 ? 14 : -14, duration: 2.6 + i * 0.4, ease: 'sine.inOut', yoyo: true, repeat: -1 });
      });
      gsap.to(el.querySelector('[data-orb]'), {
        yPercent: 12,
        ease: 'none',
        scrollTrigger: { trigger: el, start: 'top top', end: 'bottom top', scrub: true },
      });
    },
    { scope: root }
  );

  return (
    <HeroBox ref={root}>
      <Blob $c={t.lilac} $size="44vw" style={{ top: '-14vw', right: '-10vw', opacity: 0.6 }} aria-hidden="true" />
      <Blob $c={t.mint} $size="30vw" style={{ bottom: '-8vw', left: '-8vw', opacity: 0.7 }} aria-hidden="true" />
      <Wrap className="grid">
        <div className="copy">
          <Label data-f>{hero.eyebrow}</Label>
          <h1 className="title">
            <span data-l className="line">
              <span>Healthcare,</span>
            </span>
            <span data-l className="line">
              <span>
                in <Mark>good company.</Mark>
              </span>
            </span>
          </h1>
          <Lead data-f>{hero.body}</Lead>
          <div className="cta" data-f>
            <Btn href={href('products')}>
              {hero.primary} <Arrow />
            </Btn>
            <Soft href={href('contact')}>{hero.secondary}</Soft>
          </div>
        </div>
        <div className="art">
          <div data-orb className="orb">
            <Photo img={img.homeHero} priority sizes="(max-width: 900px) 80vw, 40vw" />
          </div>
          <span data-chip className="chip c1" aria-hidden="true">
            APIs
          </span>
          <span data-chip className="chip c2" aria-hidden="true">
            40+ markets
          </span>
          <span data-chip className="chip c3" aria-hidden="true">
            IR · SR · EC
          </span>
        </div>
      </Wrap>
    </HeroBox>
  );
}

function Ticker() {
  const names = products.list.flatMap((p) => p.items);
  return (
    <TickerBox aria-hidden="true">
      <Marquee duration={50} scrollReactive>
        {names.map((n, i) => (
          <span key={n} className="pill" style={{ background: [t.lilac, t.mint, t.paper][i % 3] }}>
            {n}
          </span>
        ))}
      </Marquee>
    </TickerBox>
  );
}

function Bento() {
  const [markets, hubs] = [stats[2], stats[0]];
  return (
    <Section aria-labelledby="v5-intro">
      <Wrap>
        <BentoGrid forwardedAs="div" y={50}>
          <div className="card lead" data-lottie-hover>
            <Label $on="paper">{intro.eyebrow}</Label>
            <h2 id="v5-intro">{intro.title}</h2>
            <p>{intro.body}</p>
            <Molecule className="mol" />
          </div>
          <div className="card mint">
            <Counter value={markets.value} suffix={markets.suffix} className="big" />
            <p className="k">{markets.label}</p>
            <p>{markets.detail}</p>
          </div>
          <div className="card photo">
            <Photo img={img.homeQuality} sizes="(max-width: 900px) 92vw, 30vw" />
            <p className="cap">
              <Counter value={100} suffix="%" /> documented
            </p>
          </div>
          <div className="card hubs">
            <p className="k">
              <Counter value={hubs.value} /> hubs, live now
            </p>
            <ul>
              {offices.map((o) => (
                <li key={o.city}>
                  <span className="live" aria-hidden="true" />
                  <span className="city">{o.city}</span>
                  <LocalTime tz={o.tz} />
                </li>
              ))}
            </ul>
          </div>
          <div className="card orange" data-lottie-hover>
            <LottieIcon name={portfolio[3].icon} tone="ink" size={56} />
            <h3>{portfolio[3].title}</h3>
            <p>{portfolio[3].body}</p>
          </div>
        </BentoGrid>
      </Wrap>
    </Section>
  );
}

function Finder() {
  return (
    <Section $tone="paper" $card aria-labelledby="v5-finder">
      <Wrap>
        <Head>
          <Label $on="mint">Product finder</Label>
          <Display id="v5-finder">
            Find your <Mark $c="mint">molecule.</Mark>
          </Display>
          <Lead>Filter the portfolio by category. Not listed? Our custom sourcing team will find it.</Lead>
        </Head>
        <Catalogue />
      </Wrap>
    </Section>
  );
}

function Supply() {
  return (
    <Section aria-labelledby="v5-flow">
      <Wrap>
        <Head>
          <Label>How supply flows</Label>
          <Display id="v5-flow">
            From maker <Mark>to market.</Mark>
          </Display>
        </Head>
        <Flow />
      </Wrap>
    </Section>
  );
}

function Quality() {
  const tones = [t.lilac, t.mint, t.paper];
  return (
    <Section $tone="ink" $card aria-labelledby="v5-quality">
      <Wrap>
        <Head>
          <Label $on="mint">{quality.eyebrow}</Label>
          <Display id="v5-quality">{quality.title}</Display>
          <Lead>{quality.body}</Lead>
        </Head>
        <Stack as="ol">
          {quality.points.map((p, i) => (
            <li key={p.title} className="card" style={{ background: tones[i], top: `calc(110px + ${i * 22}px)` }} data-lottie-hover>
              <span className="n">0{i + 1}</span>
              <div className="txt">
                <h3>{p.title}</h3>
                <p>{p.body}</p>
              </div>
              <div className="icon">
                <LottieIcon name={p.icon} tone="ink" size={96} />
              </div>
            </li>
          ))}
        </Stack>
      </Wrap>
    </Section>
  );
}

function Values() {
  const [progress, setProgress] = useState(0);
  const tones = [t.mint, t.lilac, t.orange, t.paper];
  return (
    <Section aria-labelledby="v5-values" style={{ overflow: 'hidden' }}>
      <Wrap>
        <Head className="row">
          <div>
            <Label $on="mint">What we value</Label>
            <Display id="v5-values" style={{ marginTop: '1.25rem' }}>
              Four <Mark $c="orange">promises.</Mark>
            </Display>
          </div>
          <p className="hint" aria-hidden="true">
            Drag or scroll sideways →
          </p>
        </Head>
      </Wrap>
      <Rail label="Our values" onProgress={setProgress}>
        {values.map((v, i) => (
          <li key={v.title} style={{ background: tones[i] }} data-lottie-hover>
            <span className="n">0{i + 1}</span>
            <LottieIcon name={v.icon} tone="ink" size={72} />
            <h3>{v.title}</h3>
            <p>{v.body}</p>
          </li>
        ))}
      </Rail>
      <Wrap>
        <Progress aria-hidden="true">
          <span style={{ transform: `scaleX(${Math.max(0.08, progress)})` }} />
        </Progress>
      </Wrap>
    </Section>
  );
}

function Network() {
  return (
    <Section $tone="lilac" $card aria-labelledby="v5-net">
      <Wrap>
        <NetGrid>
          <div className="copy">
            <Label $on="paper">{reach.eyebrow}</Label>
            <Display id="v5-net">{reach.title}</Display>
            <Lead>{reach.body}</Lead>
          </div>
          <Frame className="pic">
            <Parallax speed={8} style={{ position: 'absolute', inset: 0 }}>
              <Photo img={img.homeNetwork} sizes="(max-width: 900px) 92vw, 55vw" />
            </Parallax>
          </Frame>
          <Reveal as="ul" className="offices" y={30}>
            {offices.map((o) => (
              <li key={o.city}>
                <span className="live" aria-hidden="true" />
                <div>
                  <h3>{o.city}</h3>
                  <p>{o.role}</p>
                </div>
                <LocalTime tz={o.tz} />
              </li>
            ))}
          </Reveal>
        </NetGrid>
      </Wrap>
    </Section>
  );
}

function People() {
  return (
    <Section aria-labelledby="v5-people">
      <Wrap>
        <PeopleGrid>
          <Frame className="pic">
            <Parallax speed={6} style={{ position: 'absolute', inset: 0 }}>
              <Photo img={img.homePeople} sizes="(max-width: 900px) 92vw, 40vw" />
            </Parallax>
          </Frame>
          <div className="copy">
            <Label>{partner.eyebrow}</Label>
            <h2 id="v5-people">{partner.title}</h2>
            <blockquote>
              <p>
                “{partner.quote}”
              </p>
              <footer>— {partner.quoteBy}</footer>
            </blockquote>
            <ul className="cards">
              {partner.cards.map((c, i) => (
                <li key={c.title} style={{ background: i ? t.mint : t.lilacSoft }}>
                  <h3>{c.title}</h3>
                  <p>{c.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </PeopleGrid>
      </Wrap>
    </Section>
  );
}

function Faq() {
  return (
    <Section $tone="paper" $card aria-labelledby="v5-faq" style={{ marginBottom: 'clamp(0.5rem, 1.2vw, 1rem)' }}>
      <Wrap>
        <FaqGrid>
          <div className="side">
            <Label $on="mint">Good questions</Label>
            <Display id="v5-faq" style={{ fontSize: 'clamp(2.6rem, 5vw, 5rem)' }}>
              Ask us <Mark>anything.</Mark>
            </Display>
            <Molecule className="mol" />
          </div>
          <Accordion items={faq.items} className="acc" />
        </FaqGrid>
      </Wrap>
    </Section>
  );
}

/* ——— styles ——— */

const HeroBox = styled.section`
  position: relative;
  overflow: hidden;
  min-height: 100svh;
  display: flex;
  align-items: center;
  padding: clamp(7.5rem, 12vw, 9rem) 0 clamp(3rem, 6vw, 5rem);

  .grid {
    position: relative;
    z-index: 1;
    display: grid;
    grid-template-columns: minmax(0, 1.25fr) minmax(0, 0.75fr);
    gap: 3rem;
    align-items: center;
  }

  .copy {
    display: grid;
    gap: 1.75rem;
  }

  .title {
    ${grotesk};
    font-size: clamp(3.8rem, 10.5vw, 11.5rem);
    line-height: 0.86;
  }

  .line {
    display: block;
    overflow: clip;
    padding-bottom: 0.08em;

    > span {
      display: block;
      transform-origin: 0 100%;
    }
  }

  .cta {
    display: flex;
    flex-wrap: wrap;
    gap: 0.75rem;
  }

  .art {
    position: relative;
  }

  .orb {
    position: relative;
    aspect-ratio: 1;
    overflow: hidden;
    border-radius: 58% 42% 55% 45% / 46% 58% 42% 54%;
    animation: v5morph 14s ease-in-out infinite;
    box-shadow: 0 40px 80px -40px rgba(91, 63, 214, 0.45);
  }

  @keyframes v5morph {
    0%,
    100% {
      border-radius: 58% 42% 55% 45% / 46% 58% 42% 54%;
    }
    50% {
      border-radius: 42% 58% 40% 60% / 58% 42% 58% 42%;
    }
  }

  .chip {
    position: absolute;
    padding: 0.7rem 1.1rem;
    border-radius: 999px;
    font-weight: 700;
    box-shadow: inset 0 0 0 1.5px ${t.ink};
    white-space: nowrap;
  }

  .c1 {
    top: 6%;
    left: -8%;
    background: ${t.mint};
  }

  .c2 {
    top: 46%;
    right: -6%;
    background: ${t.paper};
  }

  .c3 {
    bottom: 4%;
    left: 4%;
    background: ${t.orange};
  }

  @media (max-width: 900px) {
    .grid {
      grid-template-columns: minmax(0, 1fr);
    }

    .art {
      width: min(80%, 24rem);
      justify-self: center;
    }

    .c1 {
      left: -4%;
    }

    .c2 {
      right: -4%;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .orb {
      animation: none;
    }
  }
`;

const TickerBox = styled.div`
  padding-block: 1rem;
  border-block: 1.5px solid ${t.ink};
  background: ${t.cream};

  .pill {
    display: inline-flex;
    align-items: center;
    margin-right: 0.75rem;
    padding: 0.6rem 1.2rem;
    border-radius: 999px;
    box-shadow: inset 0 0 0 1.5px ${t.ink};
    ${grotesk};
    font-size: clamp(1.4rem, 2.4vw, 2rem);
    white-space: nowrap;
  }
`;

const Head = styled.div`
  display: grid;
  gap: 1.25rem;
  margin-bottom: clamp(2.5rem, 5vw, 4rem);

  &.row {
    grid-template-columns: minmax(0, 1fr) auto;
    align-items: end;
  }

  .hint {
    ${mono};
    opacity: 0.7;
  }

  @media (max-width: 700px) {
    &.row {
      grid-template-columns: minmax(0, 1fr);
    }
  }
`;

const BentoGrid = styled(Reveal)`
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  grid-auto-rows: minmax(15rem, auto);
  gap: 0.9rem;

  .card {
    position: relative;
    display: grid;
    align-content: start;
    gap: 0.9rem;
    padding: clamp(1.5rem, 2.5vw, 2.25rem);
    border-radius: clamp(24px, 3vw, 36px);
    overflow: hidden;
    transition: transform 0.5s ${t.ease};

    &:hover {
      transform: translateY(-4px);
    }
  }

  .lead {
    grid-column: span 7;
    grid-row: span 2;
    background: ${t.lilac};
    align-content: end;

    h2 {
      ${grotesk};
      font-size: clamp(2.6rem, 5vw, 5rem);
      max-width: 14ch;
    }

    p {
      max-width: 32rem;
      font-size: 1.1rem;
    }
  }

  .mol {
    position: absolute;
    top: 1.5rem;
    right: 1.5rem;
    width: clamp(9rem, 16vw, 14rem);
  }

  .mint {
    grid-column: span 5;
    background: ${t.mint};
    align-content: end;
  }

  .big {
    ${grotesk};
    font-size: clamp(5rem, 9vw, 8.5rem);
    line-height: 0.8;
  }

  .k {
    ${mono};
    font-weight: 600;
  }

  .photo {
    grid-column: span 5;
    padding: 0;
    min-height: 16rem;

    > :first-child {
      position: absolute;
      inset: 0;
    }
  }

  .cap {
    position: absolute;
    left: 1rem;
    bottom: 1rem;
    padding: 0.55rem 1rem;
    border-radius: 999px;
    background: ${t.paper};
    font-weight: 700;
  }

  .hubs {
    grid-column: span 6;
    background: ${t.ink};
    color: ${t.cream};

    ul {
      list-style: none;
      margin-top: auto;
    }

    li {
      display: grid;
      grid-template-columns: auto minmax(0, 1fr) auto;
      align-items: center;
      gap: 0.75rem;
      padding: 0.85rem 0;
      border-top: 1px solid rgba(246, 243, 238, 0.16);
    }

    .city {
      ${grotesk};
      font-size: 1.8rem;
    }

    time {
      ${mono};
      font-size: 0.9rem;
      color: ${t.mint};
    }
  }

  .live {
    width: 9px;
    height: 9px;
    border-radius: 50%;
    background: ${t.mint};
    box-shadow: 0 0 0 4px rgba(184, 242, 208, 0.25);
  }

  .orange {
    grid-column: span 6;
    background: ${t.orange};

    h3 {
      ${grotesk};
      font-size: clamp(2.2rem, 3.4vw, 3.2rem);
    }
  }

  @media (max-width: 900px) {
    .lead,
    .mint,
    .photo,
    .hubs,
    .orange {
      grid-column: 1 / -1;
      grid-row: auto;
    }

    .lead {
      padding-top: 11rem;
    }

    .mol {
      width: 8.5rem;
    }
  }
`;

const Stack = styled(StackCards)`
  list-style: none;
  display: grid;
  gap: 1.5rem;

  .card {
    position: sticky;
    display: grid;
    grid-template-columns: auto minmax(0, 1fr) auto;
    align-items: center;
    gap: clamp(1rem, 3vw, 2.5rem);
    min-height: 18rem;
    padding: clamp(1.5rem, 3.5vw, 3rem);
    border-radius: clamp(24px, 3vw, 40px);
    color: ${t.ink};
    transform-origin: 50% 0;
  }

  .n {
    ${grotesk};
    font-size: clamp(4rem, 8vw, 8rem);
    line-height: 0.8;
    align-self: start;
  }

  h3 {
    ${grotesk};
    font-size: clamp(2.2rem, 4vw, 3.8rem);
  }

  p {
    margin-top: 0.75rem;
    max-width: 30rem;
    font-size: 1.08rem;
  }

  .icon {
    display: grid;
    place-items: center;
    width: clamp(7rem, 12vw, 10rem);
    aspect-ratio: 1;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.55);
    box-shadow: inset 0 0 0 1.5px rgba(15, 15, 18, 0.14);
  }

  @media (max-width: 760px) {
    .card {
      grid-template-columns: minmax(0, 1fr);
      position: relative;
      top: 0 !important;
    }

    .icon {
      display: none;
    }
  }
`;

const Rail = styled(DragRail)`
  list-style: none;
  gap: 1rem;
  padding: 0.5rem max(1rem, calc((100vw - 92rem) / 2)) 1rem;

  li {
    flex: none;
    display: grid;
    align-content: start;
    gap: 1rem;
    width: clamp(17rem, 30vw, 24rem);
    min-height: 26rem;
    padding: 1.75rem;
    border-radius: 32px;
    box-shadow: inset 0 0 0 1.5px ${t.ink};
    transition: transform 0.5s ${t.ease};

    &:nth-child(odd) {
      transform: rotate(-1.5deg);
    }

    &:nth-child(even) {
      transform: rotate(1.5deg) translateY(1rem);
    }

    &:hover {
      transform: rotate(0) translateY(-6px);
    }
  }

  .n {
    ${mono};
    font-weight: 600;
  }

  h3 {
    ${grotesk};
    font-size: 2.6rem;
    margin-top: auto;
  }
`;

const Progress = styled.div`
  height: 4px;
  margin-top: 2rem;
  border-radius: 4px;
  background: ${t.line};
  overflow: hidden;

  span {
    display: block;
    height: 100%;
    background: ${t.ink};
    transform-origin: 0 50%;
    transition: transform 0.2s;
  }
`;

const NetGrid = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.2fr);
  gap: 2rem clamp(2rem, 5vw, 4rem);
  align-items: center;

  .copy {
    display: grid;
    gap: 1.25rem;
  }

  .pic {
    width: 100%;
    aspect-ratio: 16 / 11;
  }

  .offices {
    grid-column: 1 / -1;
    list-style: none;
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 0.75rem;
  }

  .offices li {
    display: grid;
    grid-template-columns: auto minmax(0, 1fr) auto;
    align-items: center;
    gap: 0.9rem;
    padding: 1.25rem 1.4rem;
    border-radius: 24px;
    background: ${t.paper};
  }

  .live {
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background: ${t.forest};
    box-shadow: 0 0 0 4px ${t.mintSoft};
  }

  h3 {
    ${grotesk};
    font-size: 1.8rem;
  }

  .offices p {
    font-size: 0.9rem;
    opacity: 0.75;
  }

  time {
    ${mono};
    font-size: 0.95rem;
    font-weight: 600;
  }

  @media (max-width: 900px) {
    grid-template-columns: minmax(0, 1fr);

    .offices {
      grid-template-columns: minmax(0, 1fr);
    }
  }
`;

const PeopleGrid = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 0.85fr) minmax(0, 1.15fr);
  gap: clamp(2rem, 5vw, 4.5rem);
  align-items: center;

  .pic {
    width: 100%;
    aspect-ratio: 4 / 5;
    border-radius: 999px 999px 36px 36px;
  }

  .copy {
    display: grid;
    gap: 1.5rem;
  }

  h2 {
    ${grotesk};
    font-size: clamp(2.6rem, 5vw, 5rem);
  }

  blockquote p {
    font-size: clamp(1.3rem, 2.1vw, 1.8rem);
    line-height: 1.35;
    font-weight: 500;
  }

  blockquote footer {
    ${mono};
    margin-top: 1rem;
    opacity: 0.7;
  }

  .cards {
    list-style: none;
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 0.75rem;
  }

  .cards li {
    display: grid;
    gap: 0.5rem;
    padding: 1.5rem;
    border-radius: 24px;
  }

  .cards h3 {
    ${grotesk};
    font-size: 1.8rem;
  }

  @media (max-width: 900px) {
    grid-template-columns: minmax(0, 1fr);

    .pic {
      max-width: 24rem;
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

  .side {
    display: grid;
    gap: 1.25rem;
    align-content: start;
  }

  .mol {
    width: 11rem;
    margin-top: 1rem;
  }

  .acc {
    display: grid;
    gap: 0.6rem;
  }

  [data-item] {
    border-radius: 28px;
    background: ${t.cream};
    transition: background 0.4s;
  }

  [data-open='true'] {
    background: ${t.lilacSoft};
  }

  [data-trigger] {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    width: 100%;
    min-height: 72px;
    padding: 1rem 1.5rem;
    text-align: left;
    font-weight: 600;
    font-size: 1.08rem;
  }

  [data-icon] {
    position: relative;
    flex: none;
    width: 36px;
    height: 36px;
    border-radius: 50%;
    background: ${t.ink};

    &::before,
    &::after {
      content: '';
      position: absolute;
      left: 50%;
      top: 50%;
      width: 14px;
      height: 2px;
      margin: -1px 0 0 -7px;
      background: ${t.cream};
      transition: transform 0.4s ${t.ease};
    }

    &::after {
      transform: rotate(90deg);
    }
  }

  [data-open='true'] [data-icon]::after {
    transform: rotate(0deg);
  }

  [data-panel] p {
    padding: 0 1.5rem 1.5rem;
    max-width: 40rem;
  }

  @media (max-width: 860px) {
    grid-template-columns: minmax(0, 1fr);

    .mol {
      display: none;
    }
  }
`;
