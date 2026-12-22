'use client';

import styled from 'styled-components';
import { images } from '@/content/images';
import { products } from '@/content/pages';
import Reveal from '@/motion/Reveal';
import { Photo, useVersionLinks } from '../shared';
import Explorer from './Explorer';
import { PageHero } from './Sections';
import { Arrow, Eyebrow, Frame, H2, Head, head, Lead, mono, Section, t, Wrap } from './ui';

const img = images.v6;
const pics = { apis: img.apis, intermediates: img.intermediates, pellets: img.pellets };

export default function Products() {
  const { href } = useVersionLinks('v6');
  return (
    <>
      <PageHero eyebrow={products.eyebrow} title={products.title} body={products.body} img={img.productsHero} />

      <Section $tone="white" aria-label="Categories">
        <Wrap>
          <Cats forwardedAs="ul" y={30}>
            {products.list.map((p) => (
              <li key={p.id} id={p.id}>
                <Frame className="pic">
                  <Photo img={pics[p.id]} sizes="(max-width: 900px) 92vw, 30vw" />
                </Frame>
                <span className="tag">{p.tag}</span>
                <h2>{p.title}</h2>
                <p>{p.body}</p>
                <a href="#catalog" className="go">
                  View {p.tag.toLowerCase()} in the catalog <Arrow />
                </a>
              </li>
            ))}
          </Cats>
        </Wrap>
      </Section>

      <Section id="catalog" aria-labelledby="v6-cat">
        <Wrap>
          <Head>
            <div>
              <Eyebrow>Molecule catalog</Eyebrow>
              <H2 id="v6-cat">Every published molecule, with its CAS.</H2>
            </div>
            <Lead>
              Filter by therapeutic area, dosage form or regulatory status, then request the dossier. For intermediates, the CAS
              shown is the target API’s. Need something not listed?{' '}
              <a href={href('contact')} style={{ color: t.orangeInk, textDecoration: 'underline', textUnderlineOffset: 3 }}>
                Ask us
              </a>
              .
            </Lead>
          </Head>
          <Explorer anchors />
        </Wrap>
      </Section>

      <Section $tone="white" aria-labelledby="v6-process">
        <Wrap>
          <Head>
            <div>
              <Eyebrow>How sourcing works</Eyebrow>
              <H2 id="v6-process">Four steps, one accountable team.</H2>
            </div>
          </Head>
          <Process forwardedAs="ol" y={24}>
            {products.process.map((s) => (
              <li key={s.step}>
                <span className="n">{s.step}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </Process>
        </Wrap>
      </Section>
    </>
  );
}

const Cats = styled(Reveal)`
  list-style: none;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1rem;

  li {
    display: grid;
    align-content: start;
    gap: 0.9rem;
    padding: 0.75rem 0.75rem 1.5rem;
    border-radius: 28px;
    background: ${t.alabaster};
    box-shadow: inset 0 0 0 1px ${t.line};
    scroll-margin-top: 7rem;
  }

  .pic {
    aspect-ratio: 4 / 3;
    border-radius: 20px;
  }

  li:hover img {
    transform: scale(1.04);
  }

  .tag,
  h2,
  p,
  .go {
    margin-inline: 0.75rem;
  }

  .tag {
    ${mono};
    color: ${t.orangeInk};
    margin-top: 0.5rem;
  }

  h2 {
    ${head};
    font-size: 1.7rem;
  }

  p {
    color: ${t.slate};
    line-height: 1.6;
  }

  .go {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    min-height: 44px;
    font-weight: 600;
    font-size: 0.92rem;
    justify-self: start;

    &:hover {
      text-decoration: underline;
      text-underline-offset: 3px;
    }
  }

  @media (max-width: 900px) {
    grid-template-columns: minmax(0, 1fr);
  }
`;

const Process = styled(Reveal)`
  list-style: none;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 1px;
  border-radius: 24px;
  overflow: hidden;
  background: ${t.line};
  box-shadow: inset 0 0 0 1px ${t.line};

  li {
    display: grid;
    align-content: start;
    gap: 0.8rem;
    padding: clamp(1.25rem, 2.5vw, 2rem);
    background: ${t.white};
  }

  .n {
    font-family: var(--font-mono), monospace;
    font-size: 0.8rem;
    color: ${t.orangeInk};
  }

  h3 {
    ${head};
    font-size: 1.5rem;
  }

  p {
    color: ${t.slate};
    line-height: 1.6;
  }

  @media (max-width: 900px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: 480px) {
    grid-template-columns: minmax(0, 1fr);
  }
`;
