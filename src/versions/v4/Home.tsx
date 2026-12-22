'use client';

import Link from 'next/link';
import { useRef, useState } from 'react';
import styled from 'styled-components';
import Accordion from '@/components/shared/Accordion';
import { images } from '@/content/images';
import { faq, hero, intro, partner, portfolio, quality, reach, stats, values } from '@/content/home';
import { offices } from '@/content/site';
import Counter from '@/motion/Counter';
import { finePointer, gsap, reducedMotion, useGSAP } from '@/motion/gsap';
import LottieIcon from '@/motion/LottieIcon';
import Marquee from '@/motion/Marquee';
import Reveal from '@/motion/Reveal';
import { LocalTime, Photo, useVersionLinks } from '../shared';
import { Block, BlockDark, Box, Count, grotesk, Hi, italic, Pic, Star, t, Tag, Wrap } from './ui';

const img = images.v4;
const rowImg = { apis: img.apis, intermediates: img.intermediates, pellets: img.pellets, sourcing: img.homeNetwork };

export default function Home() {
  const { href } = useVersionLinks('v4');
  const root = useRef<HTMLDivElement>(null);
  const [hover, setHover] = useState<number | null>(null);

  useGSAP(
    () => {
      if (reducedMotion()) return;
      const tl = gsap.timeline({ delay: 0.15 });
      tl.from('[data-word]', { yPercent: 105, duration: 0.7, stagger: 0.07, ease: 'power4.out' })
        .from('[data-inlay]', { width: 0, duration: 0.8, stagger: 0.1, ease: 'expo.inOut' }, 0.2)
        .from('[data-hero-meta]', { opacity: 0, duration: 0.01, stagger: 0.08 }, 0.6);

      const list = root.current?.querySelector<HTMLElement>('[data-index]');
      const preview = list?.querySelector<HTMLElement>('[data-preview]');
      if (list && preview && finePointer()) {
        const x = gsap.quickTo(preview, 'x', { duration: 0.35, ease: 'power3.out' });
        const y = gsap.quickTo(preview, 'y', { duration: 0.35, ease: 'power3.out' });
        const move = (e: PointerEvent) => {
          const r = list.getBoundingClientRect();
          x(e.clientX - r.left);
          y(e.clientY - r.top);
        };
        list.addEventListener('pointermove', move);
        return () => list.removeEventListener('pointermove', move);
      }
    },
    { scope: root }
  );

  return (
    <div ref={root}>
      <Hero aria-labelledby="v4-hero-title">
        <Wrap>
          <div className="meta">
            <Tag data-hero-meta>(NHG—2027)</Tag>
            <Tag data-hero-meta>Dubai / New Jersey / Vilnius</Tag>
            <Tag data-hero-meta className="hide-s">
              APIs · Intermediates · Pellets
            </Tag>
          </div>
          <h1 id="v4-hero-title" aria-label={`${hero.titleLines[0]} ${hero.titleLines[1]}`}>
            <span className="line" aria-hidden="true">
              <span className="m">
                <span data-word>Advancing</span>
              </span>
              <span data-inlay className="inlay">
                <Photo img={img.homeHero} decorative sizes="320px" priority />
              </span>
            </span>
            <span className="line" aria-hidden="true">
              <span data-inlay className="inlay round">
                <Photo img={img.homePeople} decorative sizes="240px" priority />
              </span>
              <span className="m">
                <span data-word>Healthcare</span>
              </span>
            </span>
            <span className="line" aria-hidden="true">
              <span className="m">
                <span data-word>
                  <Hi>across</Hi>
                </span>
              </span>
              <span className="m">
                <span data-word>borders</span>
              </span>
              <Star size={72} className="star" />
            </span>
          </h1>
          <div className="foot">
            <Box className="lede">
              <Tag>(Intro)</Tag>
              <p>{hero.body}</p>
            </Box>
            <div className="ctas">
              <Block href={href('products')}>{hero.primary} →</Block>
              <BlockDark href={href('contact')}>{hero.secondary}</BlockDark>
            </div>
          </div>
        </Wrap>
        <span className="corner tl" aria-hidden="true">
          N
        </span>
        <span className="corner br" aria-hidden="true">
          H
        </span>
      </Hero>

      <Band>
        <Marquee duration={20} label="APIs, Intermediates, Pellets, Global sourcing">
          {['APIs', 'Intermediates', 'Pellets', 'Global sourcing', 'Quality first'].map((w) => (
            <span key={w} className="i">
              {w} <Star size={30} />
            </span>
          ))}
        </Marquee>
      </Band>

      <Sec aria-label="NHG Pharma in numbers">
        <Wrap>
          <Reveal as="dl" className="stats" y={0} x={-30} stagger={0.06} duration={0.6}>
            {stats.map((s, i) => (
              <div key={s.label} className={i === 2 ? 'hot' : undefined}>
                <dt>
                  <Tag>({i + 1}) {s.label}</Tag>
                </dt>
                <dd className="v">
                  <Counter value={s.value} suffix={s.suffix} duration={1.4} />
                </dd>
                <dd className="d">{s.detail}</dd>
              </div>
            ))}
          </Reveal>
        </Wrap>
      </Sec>

      <Sec aria-labelledby="v4-portfolio">
        <Wrap>
          <Head>
            <Count n={1} of={4} label={intro.eyebrow} />
            <h2 id="v4-portfolio">
              Built <Hi>around</Hi> you.
            </h2>
            <p>{intro.body}</p>
          </Head>
          <Index data-index onPointerLeave={() => setHover(null)}>
            <ol>
              {portfolio.map((p, i) => (
                <li key={p.id} onPointerEnter={() => setHover(i)} data-lottie-hover>
                  <Link href={href(p.id === 'sourcing' ? 'contact' : `products#${p.id}`)}>
                    <Tag aria-hidden="true">0{i + 1}</Tag>
                    <span className="name">{p.title}</span>
                    <span className="tag">{p.tag}</span>
                    <LottieIcon name={p.icon} tone="ink" size={44} />
                  </Link>
                </li>
              ))}
            </ol>
            <div data-preview className="preview" aria-hidden="true" data-on={hover !== null}>
              {portfolio.map((p, i) => (
                <div key={p.id} className="layer" data-on={hover === i}>
                  <Photo img={rowImg[p.id]} decorative sizes="360px" />
                </div>
              ))}
            </div>
          </Index>
        </Wrap>
      </Sec>

      <Sec aria-labelledby="v4-quality" style={{ overflowX: 'clip' }}>
        <Wrap>
          <Head>
            <Count n={2} of={4} label={quality.eyebrow} />
            <h2 id="v4-quality">
              Partnership at <Hi>every</Hi> turn.
            </h2>
            <p>{quality.body}</p>
          </Head>
          <Quality>
            <Pic className="ph">
              <Photo img={img.homeQuality} sizes="(max-width: 900px) 92vw, 50vw" />
              <Tag className="stamp">Fig. A — Quality</Tag>
            </Pic>
            <Reveal as="ol" className="pts" x={40} y={0} stagger={0.08} duration={0.6}>
              {quality.points.map((p, i) => (
                <li key={p.title} data-lottie-hover>
                  <Tag aria-hidden="true">({String.fromCharCode(65 + i)})</Tag>
                  <h3>{p.title}</h3>
                  <p>{p.body}</p>
                  <LottieIcon name={p.icon} tone="ink" size={44} />
                </li>
              ))}
            </Reveal>
          </Quality>
        </Wrap>
      </Sec>

      <Sec aria-labelledby="v4-partner">
        <Wrap>
          <Partner>
            <div className="q">
              <Count n={3} of={4} label={partner.eyebrow} />
              <h2 id="v4-partner" className="sr-only">
                {partner.title}
              </h2>
              <blockquote>“{partner.quote}”</blockquote>
              <Tag>— {partner.quoteBy}</Tag>
            </div>
            <Pic className="ph">
              <Photo img={img.homePeople} sizes="(max-width: 900px) 92vw, 34vw" />
            </Pic>
            {partner.cards.map((c, i) => (
              <Box key={c.title} className="card">
                <Tag>({i + 1})</Tag>
                <h3>{c.title}</h3>
                <p>{c.body}</p>
              </Box>
            ))}
          </Partner>
        </Wrap>
      </Sec>

      <Sec aria-labelledby="v4-reach">
        <Wrap>
          <Head>
            <Count n={4} of={4} label={reach.eyebrow} />
            <h2 id="v4-reach">
              Global reach, <Hi>local</Hi> understanding.
            </h2>
            <p>{reach.body}</p>
          </Head>
          <Pic className="wide">
            <Photo img={img.homeNetwork} sizes="96vw" />
          </Pic>
          <Offices>
            {offices.map((o) => (
              <li key={o.city}>
                <div className="top">
                  <h3>{o.city}</h3>
                  <LocalTime tz={o.tz} />
                </div>
                <Tag>{o.role}</Tag>
                <p>{o.detail}</p>
              </li>
            ))}
          </Offices>
        </Wrap>
      </Sec>

      <Sec aria-labelledby="v4-values">
        <Wrap>
          <Head>
            <Tag>(Values)</Tag>
            <h2 id="v4-values">
              What <Hi>drives</Hi> us.
            </h2>
          </Head>
          <Reveal as="ul" className="values" y={40} stagger={0.06} duration={0.6}>
            {values.map((v, i) => (
              <li key={v.title} data-lottie-hover>
                <Tag aria-hidden="true">0{i + 1}</Tag>
                <LottieIcon name={v.icon} tone="ink" size={60} />
                <h3>{v.title}</h3>
                <p>{v.body}</p>
              </li>
            ))}
          </Reveal>
        </Wrap>
      </Sec>

      <Sec aria-labelledby="v4-faq" className="last">
        <Wrap>
          <Head>
            <Tag>(FAQ)</Tag>
            <h2 id="v4-faq">
              Asked <Hi>often.</Hi>
            </h2>
          </Head>
          <Faq items={faq.items} renderIndex={(i) => <Tag>Q.0{i + 1}</Tag>} />
        </Wrap>
      </Sec>
    </div>
  );
}

const Hero = styled.section`
  position: relative;
  padding-top: calc(64px + clamp(1.5rem, 4vw, 3rem));
  padding-bottom: clamp(3rem, 6vw, 5rem);
  overflow: hidden;

  .meta {
    display: flex;
    justify-content: space-between;
    gap: 1rem;
    padding-bottom: 1rem;
    border-bottom: ${t.border};
    margin-bottom: clamp(1.5rem, 3vw, 2.5rem);

    @media (max-width: 700px) {
      .hide-s {
        display: none;
      }
    }
  }

  h1 {
    ${grotesk};
    font-size: clamp(2.3rem, 9.2vw, 11.5rem);
    display: grid;
    gap: 0.04em;
  }

  .line {
    display: flex;
    align-items: center;
    gap: 0.12em;
    flex-wrap: nowrap;
  }

  .line:nth-child(2) {
    justify-content: flex-end;
  }

  .m {
    display: inline-block;
    overflow: clip;
    padding-block: 0.04em;

    > span {
      display: inline-block;
    }
  }

  .inlay {
    position: relative;
    display: inline-block;
    flex-shrink: 0;
    width: 1.9em;
    height: 0.72em;
    border: ${t.border};
    overflow: hidden;
    border-radius: 0.36em;

    &.round {
      width: 1.2em;
    }
  }

  .star {
    flex-shrink: 0;
    width: 0.55em;
    height: 0.55em;
    color: ${t.accent};
  }

  .foot {
    margin-top: clamp(2rem, 4vw, 3.5rem);
    display: grid;
    grid-template-columns: 1fr auto;
    gap: 2rem;
    align-items: end;
  }

  .lede {
    max-width: 36rem;
    padding: 1.25rem 1.5rem;
    display: grid;
    gap: 0.75rem;
    font-size: 1.1rem;
    line-height: 1.55;
  }

  .ctas {
    display: flex;
    flex-wrap: wrap;
    gap: 1.25rem;
  }

  .corner {
    position: absolute;
    ${grotesk};
    font-size: clamp(6rem, 18vw, 18rem);
    color: transparent;
    -webkit-text-stroke: 2px rgba(17, 17, 17, 0.12);
    pointer-events: none;
    z-index: -1;
  }

  .tl {
    top: 4rem;
    left: -0.06em;
  }

  .br {
    bottom: -0.1em;
    right: -0.04em;
  }

  @media (max-width: 800px) {
    .foot {
      grid-template-columns: 1fr;
    }

    .line:nth-child(2) {
      justify-content: flex-start;
    }
  }
`;

const Band = styled.div`
  background: ${t.accent};
  border-block: ${t.border};
  padding-block: 0.9rem;

  .i {
    display: inline-flex;
    align-items: center;
    gap: 1.5rem;
    padding-right: 1.5rem;
    ${grotesk};
    font-size: clamp(2rem, 4.6vw, 4rem);
  }
`;

const Sec = styled.section`
  padding-block: clamp(4rem, 8vw, 7rem) 0;

  &.last {
    padding-bottom: clamp(4rem, 8vw, 7rem);
  }

  .wide {
    width: 100%;
    aspect-ratio: 21 / 9;
    min-height: 260px;
  }

  .stats {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    border: ${t.border};
    background: ${t.paper};

    > div {
      display: grid;
      gap: 0.6rem;
      padding: 1.5rem;
      min-height: 15rem;
      align-content: space-between;

      & + div {
        border-left: ${t.border};
      }
    }

    .hot {
      background: ${t.accent};
    }

    .v {
      ${grotesk};
      font-size: clamp(3.6rem, 7.6vw, 8rem);
    }

    .d {
      font-weight: 500;
    }

    @media (max-width: 900px) {
      grid-template-columns: 1fr 1fr;

      > div:nth-child(3) {
        border-left: 0;
      }

      > div:nth-child(n + 3) {
        border-top: ${t.border};
      }
    }
  }

  .values {
    list-style: none;
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    border: ${t.border};
    background: ${t.paper};

    li {
      display: grid;
      gap: 1rem;
      align-content: start;
      padding: 1.5rem;
      transition: background 0.1s;

      & + li {
        border-left: ${t.border};
      }

      &:hover {
        background: ${t.accent};
      }
    }

    h3 {
      ${grotesk};
      font-size: 1.7rem;
      line-height: 0.95;
    }

    @media (max-width: 900px) {
      grid-template-columns: 1fr 1fr;

      li:nth-child(3) {
        border-left: 0;
      }

      li:nth-child(n + 3) {
        border-top: ${t.border};
      }
    }

    @media (max-width: 520px) {
      grid-template-columns: 1fr;

      li + li {
        border-left: 0;
        border-top: ${t.border};
      }
    }
  }
`;

const Head = styled.header`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 1rem;
  margin-bottom: 2.5rem;

  h2 {
    ${grotesk};
    font-size: clamp(2.2rem, 8vw, 8.4rem);
  }

  p {
    max-width: 38rem;
    font-size: 1.1rem;
    line-height: 1.55;
  }
`;

const Index = styled.div`
  position: relative;

  ol {
    list-style: none;
    border-top: ${t.border};
  }

  li {
    position: relative;
    z-index: 2;
    border-bottom: ${t.border};
  }

  a {
    display: grid;
    grid-template-columns: 3.5rem 1fr auto auto;
    gap: 1.25rem;
    align-items: center;
    min-height: 104px;
    padding: 1rem;
    transition: background 0.1s;

    &:hover,
    &:focus-visible {
      background: ${t.accent};
    }

    &:hover .tag {
      background: #111;
      color: ${t.accent};
    }
  }

  .name {
    ${grotesk};
    font-size: clamp(1.6rem, 4vw, 4rem);
  }

  .tag {
    ${italic};
    font-size: 1.5rem;
    padding: 0.1em 0.5em;
    border: ${t.thin};
    border-radius: 999px;
  }

  .preview {
    position: absolute;
    top: 0;
    left: 0;
    z-index: 3;
    width: 300px;
    aspect-ratio: 4 / 5;
    margin: -200px 0 0 40px;
    pointer-events: none;
    border: ${t.border};
    box-shadow: 10px 10px 0 #111;
    opacity: 0;
    display: grid;

    &[data-on='true'] {
      opacity: 1;
    }
  }

  .layer {
    grid-area: 1 / 1;
    position: relative;
    overflow: hidden;
    visibility: hidden;

    &[data-on='true'] {
      visibility: visible;
    }
  }

  @media (max-width: 800px) {
    a {
      grid-template-columns: 2.5rem 1fr;
    }

    .tag,
    a > span:last-child {
      display: none;
    }

    .preview {
      display: none;
    }
  }
`;

const Quality = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.5rem;

  .ph {
    min-height: 32rem;
    box-shadow: 12px 12px 0 ${t.accent};
  }

  .stamp {
    position: absolute;
    left: 0;
    bottom: 0;
    padding: 0.6rem 0.9rem;
    background: ${t.bg};
    border-top: ${t.border};
    border-right: ${t.border};
  }

  .pts {
    list-style: none;
    display: grid;
    gap: 1rem;

    li {
      display: grid;
      grid-template-columns: auto minmax(0, 1fr) auto;
      gap: 0.5rem 1rem;
      align-items: start;
      padding: 1.5rem;
      border: ${t.border};
      background: ${t.paper};
    }

    h3 {
      ${grotesk};
      font-size: 1.8rem;
      line-height: 0.95;
    }

    p {
      grid-column: 2;
    }

    li > span:last-child {
      grid-row: 1 / 3;
      grid-column: 3;
    }
  }

  @media (max-width: 900px) {
    grid-template-columns: minmax(0, 1fr);

    .ph {
      min-height: 22rem;
    }
  }
`;

const Partner = styled.div`
  display: grid;
  grid-template-columns: 1.5fr 1fr;
  gap: 1.5rem;

  .q {
    display: grid;
    gap: 1.5rem;
    align-content: space-between;
    padding: clamp(1.5rem, 3vw, 2.5rem);
    background: ${t.accent};
    border: ${t.border};
  }

  blockquote {
    ${italic};
    font-size: clamp(2rem, 4.4vw, 4.4rem);
    line-height: 1.05;
  }

  .ph {
    min-height: 26rem;
  }

  .card {
    padding: 1.5rem;
    display: grid;
    gap: 0.75rem;

    h3 {
      ${grotesk};
      font-size: 1.8rem;
      line-height: 0.95;
    }
  }

  @media (max-width: 900px) {
    grid-template-columns: minmax(0, 1fr);
  }
`;

const Offices = styled.ul`
  list-style: none;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  border: ${t.border};
  border-top: 0;
  background: ${t.paper};

  li {
    display: grid;
    gap: 0.75rem;
    align-content: start;
    padding: 1.5rem;

    & + li {
      border-left: ${t.border};
    }
  }

  .top {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
    justify-content: space-between;
    align-items: baseline;
  }

  h3 {
    ${grotesk};
    font-size: clamp(2rem, 3.4vw, 3rem);
  }

  time {
    font-family: var(--font-mono), monospace;
    font-weight: 600;
    background: #111;
    color: ${t.bg};
    padding: 0.2rem 0.5rem;
  }

  @media (max-width: 900px) {
    grid-template-columns: minmax(0, 1fr);

    li + li {
      border-left: 0;
      border-top: ${t.border};
    }
  }

`;

const Faq = styled(Accordion)`
  border: ${t.border};
  background: ${t.paper};

  [data-item] + [data-item] {
    border-top: ${t.border};
  }

  h3 {
    margin: 0;
  }

  [data-trigger] {
    width: 100%;
    display: grid;
    grid-template-columns: 5rem 1fr auto;
    gap: 1rem;
    align-items: center;
    min-height: 84px;
    padding: 1.25rem 1.5rem;
    text-align: left;
    transition: background 0.1s;

    &:hover {
      background: ${t.bg};
    }
  }

  [data-open='true'] [data-trigger] {
    background: ${t.accent};
  }

  [data-question] {
    ${grotesk};
    font-size: clamp(1.2rem, 2.4vw, 2rem);
    line-height: 1;
  }

  [data-icon] {
    width: 40px;
    height: 40px;
    border: ${t.border};
    position: relative;
    background: ${t.bg};

    &::before,
    &::after {
      content: '';
      position: absolute;
      left: 9px;
      top: 15px;
      width: 16px;
      height: 3px;
      background: #111;
    }

    &::after {
      transform: rotate(90deg);
    }
  }

  [data-open='true'] [data-icon]::after {
    transform: rotate(0);
  }

  [data-panel] p {
    padding: 1.25rem 1.5rem 1.75rem 7.5rem;
    font-size: 1.1rem;
    max-width: 52rem;
    border-top: ${t.border};
  }

  @media (max-width: 700px) {
    [data-trigger] {
      grid-template-columns: 1fr auto;

      > span:first-child {
        display: none;
      }
    }

    [data-panel] p {
      padding-left: 1.5rem;
    }
  }
`;
