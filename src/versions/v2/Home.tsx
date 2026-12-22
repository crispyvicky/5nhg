'use client';

import Link from 'next/link';
import { useRef } from 'react';
import styled from 'styled-components';
import LogoMark from '@/components/Brand/LogoMark';
import Accordion from '@/components/shared/Accordion';
import { images } from '@/content/images';
import { faq, hero, partner, portfolio, reach, stats, values } from '@/content/home';
import { offices } from '@/content/site';
import CircularText from '@/motion/CircularText';
import Counter from '@/motion/Counter';
import { gsap, reducedMotion, useGSAP } from '@/motion/gsap';
import HoverPreview from '@/motion/HoverPreview';
import ImageTrail from '@/motion/ImageTrail';
import LottieIcon from '@/motion/LottieIcon';
import Marquee from '@/motion/Marquee';
import Parallax from '@/motion/Parallax';
import Reveal from '@/motion/Reveal';
import ScrubText from '@/motion/ScrubText';
import { LocalTime, Photo, useVersionLinks } from '../shared';
import { Display, Frame, It, Kicker, Lead, Pill, PillInner, poster, Section, t, Tag, Wrap } from './ui';

const img = images.v2;

export default function Home() {
  return (
    <>
      <Hero />
      <Band />
      <About />
      <Featured />
      <Numbers />
      <Values />
      <Partner />
      <Reach />
      <Faq />
    </>
  );
}

function Hero() {
  const { href } = useVersionLinks('v2');
  const root = useRef<HTMLElement>(null);
  const trail = [img.homeHero, img.apis, img.pellets, img.homeQuality, img.intermediates, img.productsHero, img.homePeople];

  useGSAP(
    () => {
      const el = root.current;
      if (!el || reducedMotion()) return;
      const tl = gsap.timeline({ delay: 0.15 });
      tl.from(el.querySelectorAll('[data-line] > span'), { yPercent: 110, stagger: 0.09, duration: 1.2, ease: 'expo.out' })
        .from(el.querySelector('[data-pill]'), { width: 0, duration: 1.3, ease: 'expo.inOut' }, 0.3)
        .from(el.querySelectorAll('[data-fade]'), { opacity: 0, y: 20, stagger: 0.08 }, 0.7);
      gsap.to(el.querySelector('.title'), {
        yPercent: -12,
        ease: 'none',
        scrollTrigger: { trigger: el, start: 'top top', end: 'bottom top', scrub: true },
      });
    },
    { scope: root }
  );

  return (
    <HeroWrap ref={root}>
      <ImageTrail images={trail} width={190} height={240} />
      <Wrap className="inner">
        <div className="top" data-fade>
          <p className="intro">
            We are <strong>NHG Pharma</strong> — a global partner for APIs, intermediates &amp; pellets.
          </p>
          <p className="where">Dubai · New Jersey · Vilnius</p>
        </div>
        <h1 className="title">
          <span className="line" data-line>
            <span>Advancing</span>
          </span>
          <span className="line" data-line>
            <span>
              <span className="pill" data-pill aria-hidden="true">
                <Photo img={img.homeHero} sizes="400px" priority decorative />
              </span>
              healthcare
            </span>
          </span>
          <span className="line" data-line>
            <span>
              across borders<sup aria-hidden="true">*</sup>
            </span>
          </span>
        </h1>
        <div className="bottom" data-fade>
          <ul className="tags" aria-label="Categories">
            <li>
              <Tag>APIs</Tag>
            </li>
            <li>
              <Tag>Intermediates</Tag>
            </li>
            <li>
              <Tag>Pellets</Tag>
            </li>
          </ul>
          <CircularText text="Molecule ✺ market ✺ patient ✺ " size={124} className="badge">
            <span className="star" aria-hidden="true">
              ✺
            </span>
          </CircularText>
          <div className="ctas">
            <Pill href={href('products')}>
              <PillInner>{hero.primary}</PillInner>
            </Pill>
            <Pill href={href('contact')} $on="cobalt">
              <PillInner>{hero.secondary}</PillInner>
            </Pill>
          </div>
        </div>
        <p className="note" data-fade>
          <span aria-hidden="true">*</span> for every patient, partner and market we serve.
        </p>
      </Wrap>
    </HeroWrap>
  );
}

function Band() {
  return (
    <BandWrap $tone="cobalt" $lift aria-label="What we supply">
      <Marquee duration={22}>
        {['APIs', 'Intermediates', 'Pellets', 'Global sourcing', 'Quality first'].map((w) => (
          <span key={w} className="w">
            {w}
            <i aria-hidden="true">✺</i>
          </span>
        ))}
      </Marquee>
      <Marquee duration={26} reverse className="second">
        {['Dubai', 'New Jersey', 'Vilnius', 'India network', '40+ markets'].map((w) => (
          <span key={w} className="w">
            {w}
            <i aria-hidden="true">✺</i>
          </span>
        ))}
      </Marquee>
    </BandWrap>
  );
}

function About() {
  const { href } = useVersionLinks('v2');
  return (
    <Section $tone="cream" $lift aria-labelledby="v2-about">
      <Wrap>
        <AboutGrid>
          <Kicker id="v2-about">Who we are</Kicker>
          <ScrubText as="h2" className="statement" dim={0.25}>
            We connect trusted pharmaceutical innovation with healthcare markets — so the right molecule reaches the
            right patient, documented, on time, every time.
          </ScrubText>
          <div className="split">
            <div className="approach">
              <p>Our approach</p>
              <Lead>
                Long-standing manufacturing relationships in India, regulatory-ready documentation and three hubs
                that pick up the phone.
              </Lead>
              <Pill href={href('about')}>
                <PillInner>Read our story</PillInner>
              </Pill>
            </div>
            <Frame className="pic">
              <Parallax speed={6} style={{ position: 'absolute', inset: 0 }}>
                <Photo img={img.homePeople} sizes="(max-width: 860px) 92vw, 50vw" />
              </Parallax>
            </Frame>
          </div>
        </AboutGrid>
      </Wrap>
    </Section>
  );
}

function Featured() {
  const { href } = useVersionLinks('v2');
  const pics = [img.apis, img.intermediates, img.pellets, img.capabilitiesSide];
  return (
    <Section $tone="paper" $lift aria-labelledby="v2-featured">
      <Wrap>
        <div className="head-row" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: '1.5rem', flexWrap: 'wrap' }}>
          <Display id="v2-featured">
            Our <It>portfolio</It>
          </Display>
          <Lead style={{ maxWidth: '22rem' }}>Four ways we put the right ingredient in the right hands.</Lead>
        </div>
        <Cards forwardedAs="ul" y={70} stagger={0.12}>
          {portfolio.map((p, i) => (
            <li key={p.id}>
              <div className="cap">
                <span className="dot" aria-hidden="true" />
                <h3>{p.title}</h3>
                <span className="count">
                  {i + 1}/{portfolio.length}
                </span>
              </div>
              <Link href={href(p.id === 'sourcing' ? 'contact' : `products#${p.id}`)} className="media" aria-label={`${p.title} — ${p.body}`}>
                <Frame className="frame">
                  <Photo img={pics[i]} sizes="(max-width: 860px) 92vw, 48vw" />
                </Frame>
                <span className="big" aria-hidden="true">
                  <span className="clip">
                    {p.tag.split('').map((c, k) => (
                      <span key={k} style={{ transitionDelay: `${k * 0.035}s` }}>
                        {c}
                      </span>
                    ))}
                  </span>
                </span>
              </Link>
              <p className="body">{p.body}</p>
            </li>
          ))}
        </Cards>
      </Wrap>
    </Section>
  );
}

function Numbers() {
  return (
    <Section $tone="orange" $lift aria-labelledby="v2-numbers">
      <Wrap>
        <NumGrid>
          <Kicker id="v2-numbers" className="k">
            By the numbers
          </Kicker>
          <ul>
            {stats.map((s) => (
              <li key={s.label}>
                <Counter value={s.value} suffix={s.suffix} className="n" />
                <div>
                  <h3>{s.label}</h3>
                  <p>{s.detail}</p>
                </div>
              </li>
            ))}
          </ul>
        </NumGrid>
      </Wrap>
    </Section>
  );
}

function Values() {
  const pics = [img.homeQuality, img.homeNetwork, img.aboutStory, img.aboutHero];
  return (
    <Section $tone="paper" $lift aria-labelledby="v2-values">
      <Wrap>
        <Display id="v2-values" style={{ marginBottom: 'clamp(2.5rem, 5vw, 4rem)' }}>
          What we <It>believe</It>
        </Display>
        <ValueList images={pics} width={300} height={360} radius={22}>
          {values.map((v, i) => (
            <li key={v.title} data-preview={i} data-lottie-hover>
              <span className="count">
                {i + 1}/{values.length}
              </span>
              <h3>{v.title}</h3>
              <p>{v.body}</p>
              <LottieIcon name={v.icon} tone="cobalt" size={56} className="icon" />
            </li>
          ))}
        </ValueList>
      </Wrap>
    </Section>
  );
}

function Partner() {
  return (
    <Section $tone="cobalt" $lift aria-labelledby="v2-partner">
      <Wrap>
        <PartnerGrid>
          <Kicker className="k">{partner.eyebrow}</Kicker>
          <h2 id="v2-partner" className="sr-only">
            {partner.title}
          </h2>
          <blockquote>
            <p>“{partner.quote}”</p>
            <footer>
              <LogoMark size={28} /> {partner.quoteBy}
            </footer>
          </blockquote>
          <Reveal as="ul" className="cards" y={40}>
            {partner.cards.map((c, i) => (
              <li key={c.title}>
                <span className="n">0{i + 1}</span>
                <h3>{c.title}</h3>
                <p>{c.body}</p>
              </li>
            ))}
          </Reveal>
        </PartnerGrid>
      </Wrap>
    </Section>
  );
}

function Reach() {
  return (
    <Section $tone="cream" $lift aria-labelledby="v2-reach">
      <Wrap>
        <ReachGrid>
          <div className="copy">
            <Kicker>{reach.eyebrow}</Kicker>
            <Display id="v2-reach" style={{ fontSize: 'clamp(3rem, 8vw, 8rem)' }}>
              Three hubs, <It>one</It> network
            </Display>
            <Lead>{reach.body}</Lead>
          </div>
          <Frame className="map">
            <Parallax speed={6} style={{ position: 'absolute', inset: 0 }}>
              <Photo img={img.homeNetwork} sizes="(max-width: 860px) 92vw, 50vw" />
            </Parallax>
          </Frame>
          <Reveal as="ul" className="cities" y={50}>
            {offices.map((o, i) => (
              <li key={o.city}>
                <span className="count">
                  {i + 1}/{offices.length}
                </span>
                <h3>{o.city}</h3>
                <p>{o.role}</p>
                <LocalTime tz={o.tz} className="time" />
              </li>
            ))}
          </Reveal>
        </ReachGrid>
      </Wrap>
    </Section>
  );
}

function Faq() {
  return (
    <Section $tone="paper" $lift aria-labelledby="v2-faq" style={{ paddingBottom: 'clamp(6rem, 12vw, 11rem)' }}>
      <Wrap>
        <FaqGrid>
          <Display id="v2-faq" style={{ fontSize: 'clamp(3rem, 8vw, 8rem)' }}>
            Got <It>questions?</It>
          </Display>
          <Accordion className="acc" items={faq.items} />
        </FaqGrid>
      </Wrap>
    </Section>
  );
}

/* ——— styles ——— */

const HeroWrap = styled.section`
  position: relative;
  overflow: hidden;
  padding-top: clamp(6.5rem, 10vw, 8.5rem);
  padding-bottom: clamp(4.5rem, 8vw, 7rem);

  .inner {
    position: relative;
    z-index: 1;
    pointer-events: none;
  }

  .inner a,
  .inner .tags {
    pointer-events: auto;
  }

  .top {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    gap: 1rem 2rem;
    padding-bottom: 1.25rem;
    border-bottom: 1px solid ${t.line};
    font-size: 0.95rem;
  }

  .intro {
    max-width: 26rem;
  }

  .where {
    font-weight: 600;
  }

  .title {
    ${poster};
    font-size: clamp(3.2rem, 13.4vw, 15rem);
    margin-top: 1.25rem;
  }

  .line {
    display: block;
    overflow: clip;
    padding-top: 0.03em;

    > span {
      display: block;
    }
  }

  .pill {
    position: relative;
    display: inline-block;
    vertical-align: 0.05em;
    width: 1.9em;
    height: 0.74em;
    margin-right: 0.1em;
    border-radius: 999px;
    overflow: hidden;
  }

  sup {
    font-size: 0.4em;
    vertical-align: 1.1em;
    color: ${t.orange};
  }

  .bottom {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
    align-items: center;
    gap: 1.5rem;
    margin-top: 2rem;
    padding-top: 1.5rem;
    border-top: 1px solid ${t.line};
  }

  .tags {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
    list-style: none;
  }

  .badge {
    color: ${t.ink};
  }

  .star {
    font-size: 2rem;
    color: ${t.orange};
  }

  .ctas {
    display: flex;
    flex-wrap: wrap;
    justify-content: flex-end;
    gap: 0.6rem;
  }

  .note {
    margin-top: 1.25rem;
    font-family: var(--font-serif), Georgia, serif;
    font-style: italic;
    font-size: 1.2rem;
    color: ${t.muted};

    span {
      color: ${t.orange};
    }
  }

  @media (max-width: 960px) {
    .bottom {
      grid-template-columns: minmax(0, 1fr);
    }

    .badge {
      display: none !important;
    }

    .ctas {
      justify-content: flex-start;
    }
  }
`;

const BandWrap = styled(Section)`
  padding-block: clamp(2.5rem, 5vw, 4rem) clamp(4rem, 7vw, 6rem);
  overflow: hidden;

  .w {
    ${poster};
    font-size: clamp(3.4rem, 9vw, 9rem);
    padding-right: 0.3em;
  }

  i {
    font-style: normal;
    color: ${t.orange};
    padding-left: 0.3em;
    font-size: 0.6em;
    vertical-align: 0.3em;
  }

  .second .w {
    color: transparent;
    -webkit-text-stroke: 1.5px #fff;
  }
`;

const AboutGrid = styled.div`
  display: grid;
  gap: 2rem;

  .statement {
    font-size: clamp(1.8rem, 4.2vw, 4rem);
    line-height: 1.08;
    font-weight: 500;
    letter-spacing: -0.035em;
    max-width: 72rem;
  }

  .split {
    display: grid;
    grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.2fr);
    gap: 2rem;
    margin-top: 2rem;
    padding-top: 2rem;
    border-top: 1px solid ${t.line};
  }

  .approach {
    display: grid;
    align-content: start;
    justify-items: start;
    gap: 1.25rem;

    > p:first-child {
      font-weight: 600;
    }
  }

  .pic {
    width: 100%;
    aspect-ratio: 16 / 11;
  }

  @media (max-width: 860px) {
    .split {
      grid-template-columns: minmax(0, 1fr);
    }
  }
`;

const Cards = styled(Reveal)`
  list-style: none;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: clamp(2.5rem, 5vw, 4rem) clamp(1rem, 2vw, 1.75rem);
  margin-top: clamp(2.5rem, 5vw, 4.5rem);
  padding-top: 2rem;
  border-top: 1px solid ${t.line};

  li {
    display: grid;
    gap: 1rem;
  }

  .cap {
    display: flex;
    align-items: center;
    gap: 0.6rem;
  }

  .cap .dot {
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background: ${t.ink};
  }

  h3 {
    font-size: 1.05rem;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.02em;
  }

  .count {
    margin-left: auto;
    font-weight: 600;
    font-size: 0.85rem;
  }

  .media {
    position: relative;
    display: block;
    border-radius: clamp(16px, 2vw, 28px);
  }

  .frame {
    width: 100%;
    aspect-ratio: 4 / 3;
    transition: transform 0.7s ${t.out};
  }

  .big {
    position: absolute;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    ${poster};
    font-size: clamp(3.6rem, 9vw, 9rem);
    color: ${t.orange};
    pointer-events: none;

    .clip {
      display: block;
      overflow: hidden;
      padding-top: 0.06em;
      line-height: 0.92;
    }

    .clip span {
      display: inline-block;
      transform: translateY(115%);
      transition: transform 0.6s ${t.out};
    }
  }

  .media:hover .frame,
  .media:focus-visible .frame {
    transform: scale(0.96);
  }

  .media:hover .clip span,
  .media:focus-visible .clip span {
    transform: translateY(0);
  }

  .media:hover + .body {
    color: ${t.ink};
  }

  .body {
    color: ${t.muted};
    max-width: 32rem;
  }

  li:nth-child(even) {
    margin-top: clamp(0rem, 8vw, 7rem);
  }

  @media (max-width: 760px) {
    grid-template-columns: minmax(0, 1fr);

    li:nth-child(even) {
      margin-top: 0;
    }
  }
`;

const NumGrid = styled.div`
  display: grid;
  gap: 2rem;

  .k::before {
    background: ${t.ink};
  }

  ul {
    list-style: none;
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    border-top: 2px solid ${t.ink};
  }

  li {
    display: flex;
    align-items: flex-end;
    gap: 1.25rem;
    padding: 1.75rem 0;
    border-bottom: 2px solid ${t.ink};
  }

  li:nth-child(odd) {
    padding-right: 1.5rem;
    border-right: 2px solid ${t.ink};
  }

  li:nth-child(even) {
    padding-left: 1.5rem;
  }

  .n {
    ${poster};
    font-size: clamp(5rem, 14vw, 13rem);
    line-height: 0.8;
  }

  h3 {
    font-size: 1.15rem;
    font-weight: 700;
    text-transform: uppercase;
  }

  p {
    font-size: 0.95rem;
  }

  @media (max-width: 760px) {
    ul {
      grid-template-columns: minmax(0, 1fr);
    }

    li:nth-child(n) {
      padding-inline: 0;
      border-right: 0;
    }
  }
`;

const ValueList = styled(HoverPreview)`
  list-style: none;
  border-top: 1px solid ${t.ink};

  li {
    position: relative;
    display: grid;
    grid-template-columns: 4rem minmax(0, 1.2fr) minmax(0, 1fr) 4rem;
    align-items: center;
    gap: 1.5rem;
    padding: clamp(1.25rem, 3vw, 2.5rem) 0;
    border-bottom: 1px solid ${t.ink};
    transition: padding 0.5s ${t.out};
  }

  li:hover {
    padding-left: 1rem;
  }

  .count {
    font-weight: 600;
    font-size: 0.85rem;
  }

  h3 {
    ${poster};
    font-size: clamp(2.6rem, 6vw, 6rem);
    transition: color 0.3s;
  }

  li:hover h3 {
    color: ${t.cobalt};
  }

  p {
    color: ${t.muted};
  }

  .icon {
    justify-self: end;
  }

  @media (max-width: 760px) {
    li {
      grid-template-columns: 2.5rem minmax(0, 1fr);
    }

    p {
      grid-column: 2;
    }

    .icon {
      display: none !important;
    }
  }
`;

const PartnerGrid = styled.div`
  display: grid;
  gap: 2.5rem;

  .k::before {
    background: ${t.orange};
  }

  blockquote p {
    font-family: var(--font-serif), Georgia, serif;
    font-style: italic;
    font-size: clamp(2rem, 4.6vw, 4.4rem);
    line-height: 1.04;
    letter-spacing: -0.02em;
    max-width: 70rem;
  }

  blockquote footer {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    margin-top: 1.5rem;
    font-weight: 600;
    text-transform: uppercase;
    font-size: 0.85rem;
    letter-spacing: 0.04em;
  }

  .cards {
    list-style: none;
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1rem;
  }

  .cards li {
    display: grid;
    gap: 0.6rem;
    padding: 1.75rem;
    border-radius: 24px;
    background: rgba(255, 255, 255, 0.1);
    box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.25);
    transition: background 0.4s, color 0.4s;

    &:hover {
      background: #fff;
      color: ${t.ink};
    }
  }

  .n {
    ${poster};
    font-size: 2.6rem;
    color: ${t.orange};
  }

  .cards h3 {
    font-size: 1.3rem;
  }

  @media (max-width: 760px) {
    .cards {
      grid-template-columns: minmax(0, 1fr);
    }
  }
`;

const ReachGrid = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: 2rem clamp(2rem, 5vw, 4rem);
  align-items: end;

  .copy {
    display: grid;
    gap: 1.5rem;
  }

  ${Display} em {
    color: ${t.cobalt};
  }

  .map {
    width: 100%;
    aspect-ratio: 16 / 11;
  }

  .cities {
    grid-column: 1 / -1;
    list-style: none;
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 1rem;
  }

  .cities li {
    display: grid;
    gap: 0.5rem;
    padding: 1.75rem;
    border-radius: 24px;
    background: ${t.paper};
    transition: background 0.4s, color 0.4s, transform 0.5s ${t.out};

    &:hover {
      background: ${t.ink};
      color: ${t.paper};
      transform: translateY(-6px);
    }
  }

  .count {
    font-weight: 600;
    font-size: 0.85rem;
  }

  h3 {
    ${poster};
    font-size: clamp(2.6rem, 4.4vw, 4.2rem);
  }

  .time {
    ${poster};
    font-size: 1.8rem;
    color: ${t.cobalt};
  }

  .cities li:hover .time {
    color: ${t.orange};
  }

  @media (max-width: 860px) {
    grid-template-columns: minmax(0, 1fr);

    .cities {
      grid-template-columns: minmax(0, 1fr);
    }
  }
`;

const FaqGrid = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.2fr);
  gap: 3rem;

  ${Display} em {
    color: ${t.cobalt};
  }

  [data-item] {
    margin-bottom: 0.75rem;
    border-radius: 22px;
    background: ${t.cream};
    transition: background 0.4s;
  }

  [data-item][data-open='true'] {
    background: ${t.ink};
    color: ${t.paper};
  }

  [data-trigger] {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 1rem;
    width: 100%;
    min-height: 72px;
    padding: 1.1rem 1.25rem 1.1rem 1.5rem;
    text-align: left;
    font-size: clamp(1.05rem, 1.5vw, 1.25rem);
    font-weight: 600;
  }

  [data-icon] {
    position: relative;
    flex-shrink: 0;
    width: 42px;
    height: 42px;
    border-radius: 50%;
    background: ${t.cobalt};
    transition: transform 0.5s ${t.out}, background 0.3s;

    &::before,
    &::after {
      content: '';
      position: absolute;
      left: 50%;
      top: 50%;
      width: 14px;
      height: 2px;
      background: #fff;
      translate: -50% -50%;
    }

    &::after {
      rotate: 90deg;
    }
  }

  [data-open='true'] [data-icon] {
    background: ${t.orange};
    transform: rotate(135deg);
  }

  [data-panel] p {
    padding: 0 1.5rem 1.5rem;
    opacity: 0.85;
  }

  @media (max-width: 860px) {
    grid-template-columns: minmax(0, 1fr);
  }
`;
