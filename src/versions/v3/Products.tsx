'use client';

import { useRef, useState } from 'react';
import styled from 'styled-components';
import { images } from '@/content/images';
import { products } from '@/content/pages';
import { gsap, ScrollTrigger, useGSAP } from '@/motion/gsap';
import LottieIcon from '@/motion/LottieIcon';
import Parallax from '@/motion/Parallax';
import Reveal from '@/motion/Reveal';
import { Photo, useVersionLinks } from '../shared';
import PageHero from './PageHero';
import { Arrow, Btn, Display, Eyebrow, Hi, Lead, mono, Panel, Section, t, tech, Wrap } from './ui';

const img = images.v3;
const pics = { apis: img.apis, intermediates: img.intermediates, pellets: img.pellets };

const compare = [
  { k: 'Role', v: ['Therapeutic active', 'Synthesis building block', 'Finished release format'] },
  { k: 'Stage', v: ['Formulation', 'Process chemistry', 'Encapsulation'] },
  { k: 'Formats', v: ['Powder · crystalline', 'Key steps & pathways', 'IR · SR · EC'] },
  { k: 'Documentation', v: ['CoA · specifications', 'CoA · route data', 'CoA · release profile'] },
];

export default function Products() {
  return (
    <>
      <PageHero
        crumb="Products"
        eyebrow={products.eyebrow}
        lines={['Three', <em key="e">categories.</em>]}
        body={products.body}
        img={img.productsHero}
        caption="FIG. 01 — Raw material to release format"
        specs={[
          { k: 'APIs', v: `${products.list[0].items.length}+` },
          { k: 'Intermediates', v: `${products.list[1].items.length}+` },
          { k: 'Pellet formats', v: 'IR · SR · EC' },
          { k: 'Docs', v: 'Up front' },
        ]}
      />
      <Catalogue />
      <Compare />
      <Process />
    </>
  );
}

function Catalogue() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState<string>(products.list[0].id);
  const { href } = useVersionLinks('v3');

  useGSAP(
    () => {
      products.list.forEach((p) => {
        const el = document.getElementById(p.id);
        if (!el) return;
        ScrollTrigger.create({
          trigger: el,
          start: 'top 55%',
          end: 'bottom 55%',
          onToggle: (self) => self.isActive && setActive(p.id),
        });
      });
    },
    { scope: root }
  );

  return (
    <Section ref={root} aria-label="Product catalogue" $tone="graphite">
      <Wrap>
        <Layout>
          <nav aria-label="Categories" className="index">
            <p className="k">Index</p>
            <ol>
              {products.list.map((p, i) => (
                <li key={p.id}>
                  <a href={`#${p.id}`} aria-current={active === p.id ? 'location' : undefined}>
                    <span>0{i + 1}</span>
                    {p.tag}
                  </a>
                </li>
              ))}
            </ol>
            <Btn href={href('contact')}>
              Request a quote <Arrow />
            </Btn>
          </nav>
          <div className="list">
            {products.list.map((p, i) => (
              <article key={p.id} id={p.id} aria-labelledby={`${p.id}-h`} className="item" data-lottie-hover>
                <Panel className="pic">
                  <Parallax speed={6} style={{ position: 'absolute', inset: 0 }}>
                    <Photo img={pics[p.id]} sizes="(max-width: 900px) 92vw, 62vw" />
                  </Parallax>
                  <span className="fig">FIG. 0{i + 2}</span>
                </Panel>
                <div className="head">
                  <LottieIcon name={p.icon} tone="titanium" size={56} />
                  <div>
                    <p className="k">
                      0{i + 1} — {p.tag}
                    </p>
                    <h2 id={`${p.id}-h`}>{p.title}</h2>
                  </div>
                </div>
                <Lead>{p.body}</Lead>
                <table className="sheet">
                  <caption className="sr-only">{p.tag} — representative products</caption>
                  <thead>
                    <tr>
                      <th scope="col">No.</th>
                      <th scope="col">Product</th>
                      <th scope="col">Documentation</th>
                    </tr>
                  </thead>
                  <tbody>
                    {p.items.map((it, k) => (
                      <tr key={it}>
                        <td className="n">{String(k + 1).padStart(2, '0')}</td>
                        <th scope="row">{it}</th>
                        <td className="d">On request</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </article>
            ))}
          </div>
        </Layout>
      </Wrap>
    </Section>
  );
}

function Compare() {
  return (
    <Section aria-labelledby="v3-compare">
      <Wrap>
        <Eyebrow>Compare</Eyebrow>
        <Display id="v3-compare" style={{ margin: '1.25rem 0 clamp(2rem, 4vw, 3.5rem)' }}>
          Side by <Hi>side.</Hi>
        </Display>
        <div className="scroll" tabIndex={0} role="region" aria-label="Comparison table" style={{ overflowX: 'auto' }}>
          <Table>
            <caption className="sr-only">Comparison of product categories</caption>
            <thead>
              <tr>
                <td />
                {products.list.map((p) => (
                  <th key={p.id} scope="col">
                    {p.tag}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {compare.map((row) => (
                <tr key={row.k}>
                  <th scope="row">{row.k}</th>
                  {row.v.map((v) => (
                    <td key={v}>{v}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </Table>
        </div>
      </Wrap>
    </Section>
  );
}

function Process() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const line = root.current?.querySelector('[data-line]');
      if (!line) return;
      gsap.fromTo(
        line,
        { scaleX: 0 },
        { scaleX: 1, ease: 'none', scrollTrigger: { trigger: line, start: 'top 85%', end: 'top 35%', scrub: true } }
      );
    },
    { scope: root }
  );

  return (
    <Section ref={root} aria-labelledby="v3-proc" $tone="graphite">
      <Wrap>
        <Eyebrow>How sourcing works</Eyebrow>
        <Display id="v3-proc" style={{ margin: '1.25rem 0 clamp(2.5rem, 5vw, 4rem)' }}>
          Four <Hi>checkpoints.</Hi>
        </Display>
        <Steps>
          <div className="line" aria-hidden="true">
            <span data-line />
          </div>
          <Reveal as="ol" className="row" y={40}>
            {products.process.map((s) => (
              <li key={s.step}>
                <span className="dot" aria-hidden="true" />
                <span className="n">{s.step}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </Reveal>
        </Steps>
      </Wrap>
    </Section>
  );
}

const Layout = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 0.32fr) minmax(0, 1fr);
  gap: clamp(2rem, 5vw, 4rem);

  .index {
    position: sticky;
    top: 100px;
    align-self: start;
    display: grid;
    gap: 1.25rem;
    justify-items: start;
  }

  .k {
    ${mono};
    color: ${t.muted};
  }

  .index ol {
    list-style: none;
    width: 100%;
    border-top: 1px solid ${t.line};
  }

  .index ol a {
    display: flex;
    gap: 0.75rem;
    align-items: baseline;
    padding: 0.9rem 0;
    border-bottom: 1px solid ${t.line};
    ${tech};
    font-weight: 700;
    font-size: 1.8rem;
    color: ${t.muted};
    transition: color 0.3s, padding 0.4s ${t.ease};

    span {
      ${mono};
    }

    &:hover {
      color: ${t.white};
    }

    &[aria-current] {
      color: ${t.white};
      padding-left: 0.6rem;
      box-shadow: inset 3px 0 0 ${t.orange};
    }
  }

  .list {
    display: grid;
    gap: clamp(4rem, 8vw, 7rem);
  }

  .item {
    display: grid;
    gap: 1.5rem;
    scroll-margin-top: 90px;
  }

  .pic {
    width: 100%;
    aspect-ratio: 16 / 9;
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

  .head {
    display: flex;
    gap: 1.25rem;
    align-items: center;
  }

  .head .k {
    color: ${t.orange};
  }

  h2 {
    ${tech};
    font-weight: 700;
    font-size: clamp(2.2rem, 4vw, 3.8rem);
    line-height: 0.95;
  }

  .sheet {
    width: 100%;
    border-collapse: collapse;
    border: 1px solid ${t.line};
  }

  .sheet th,
  .sheet td {
    padding: 0.9rem 1rem;
    text-align: left;
    border-bottom: 1px solid ${t.line};
  }

  thead th {
    ${mono};
    font-weight: 500;
    color: ${t.muted};
  }

  tbody th {
    font-weight: 600;
  }

  .n,
  .d {
    ${mono};
    color: ${t.muted};
  }

  .n {
    color: ${t.orange};
    width: 4rem;
  }

  tbody tr {
    transition: background 0.3s;
  }

  tbody tr:hover {
    background: ${t.steel};
  }

  @media (max-width: 900px) {
    grid-template-columns: minmax(0, 1fr);

    .index {
      position: relative;
      top: 0;
    }
  }
`;

const Table = styled.table`
  width: 100%;
  min-width: 40rem;
  border-collapse: collapse;
  border: 1px solid ${t.line};

  th,
  td {
    padding: 1.2rem 1.25rem;
    text-align: left;
    border: 1px solid ${t.line};
  }

  thead th {
    ${tech};
    font-weight: 700;
    font-size: clamp(1.6rem, 2.6vw, 2.4rem);
    color: ${t.orange};
  }

  tbody th {
    ${mono};
    font-weight: 500;
    color: ${t.muted};
    width: 12rem;
  }

  td {
    font-size: 1.02rem;
  }
`;

const Steps = styled.div`
  position: relative;

  .line {
    position: absolute;
    top: 7px;
    left: 0;
    right: 0;
    height: 1px;
    background: ${t.line};

    span {
      display: block;
      height: 100%;
      background: ${t.orange};
      transform-origin: 0 50%;
    }
  }

  .row {
    list-style: none;
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 1rem;
  }

  li {
    display: grid;
    gap: 0.75rem;
    align-content: start;
  }

  .dot {
    width: 15px;
    height: 15px;
    border-radius: 50%;
    background: ${t.carbon};
    border: 2px solid ${t.orange};
    margin-bottom: 1.25rem;
  }

  .n {
    ${mono};
    color: ${t.orange};
  }

  h3 {
    ${tech};
    font-weight: 700;
    font-size: clamp(2.2rem, 3.6vw, 3.4rem);
    line-height: 0.9;
  }

  p {
    color: ${t.muted};
    max-width: 18rem;
  }

  @media (max-width: 860px) {
    .line {
      display: none;
    }

    .row {
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 2.5rem 1rem;
    }
  }

  @media (max-width: 520px) {
    .row {
      grid-template-columns: minmax(0, 1fr);
    }
  }
`;
