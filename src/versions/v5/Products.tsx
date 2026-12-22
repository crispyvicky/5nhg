'use client';

import styled from 'styled-components';
import { images } from '@/content/images';
import { products } from '@/content/pages';
import LottieIcon from '@/motion/LottieIcon';
import Parallax from '@/motion/Parallax';
import Reveal from '@/motion/Reveal';
import { Photo, useVersionLinks } from '../shared';
import Catalogue from './Catalogue';
import PageHero from './PageHero';
import { Arrow, Btn, Display, Frame, grotesk, Label, Lead, Mark, mono, Section, Soft, t, Wrap } from './ui';

const img = images.v5;
const pics = { apis: img.apis, intermediates: img.intermediates, pellets: img.pellets };
const tones = { apis: t.lilac, intermediates: t.mint, pellets: t.paper };
const shapes = ['999px 999px 32px 32px', '32px', '32px 32px 999px 999px'];

export default function Products() {
  const { href } = useVersionLinks('v5');
  return (
    <>
      <PageHero
        label={products.eyebrow}
        lines={['Three ways', <Mark key="m">to formulate.</Mark>]}
        body={products.body}
        img={img.productsHero}
      >
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
          <Btn href={href('contact')}>
            Request a quote <Arrow />
          </Btn>
          <Soft href="#finder">Browse all products</Soft>
        </div>
      </PageHero>
      <Wrap>
        <List>
          {products.list.map((p, i) => (
            <article
              key={p.id}
              id={p.id}
              aria-labelledby={`${p.id}-h`}
              className="cat"
              style={{ background: tones[p.id] }}
              data-lottie-hover
            >
              <Frame className="pic" style={{ borderRadius: shapes[i] }}>
                <Parallax speed={6} style={{ position: 'absolute', inset: 0 }}>
                  <Photo img={pics[p.id]} sizes="(max-width: 900px) 88vw, 40vw" />
                </Parallax>
              </Frame>
              <div className="copy">
                <div className="top">
                  <span className="n">0{i + 1}</span>
                  <LottieIcon name={p.icon} tone="ink" size={60} />
                </div>
                <p className="tag">{p.tag}</p>
                <h2 id={`${p.id}-h`}>{p.title}</h2>
                <Lead>{p.body}</Lead>
                <ul className="items">
                  {p.items.map((it) => (
                    <li key={it}>{it}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </List>
      </Wrap>
      <Section id="finder" $tone="paper" $card aria-labelledby="v5-finder" style={{ marginTop: 'clamp(4rem, 8vw, 7rem)' }}>
        <Wrap>
          <div style={{ display: 'grid', gap: '1.25rem', marginBottom: 'clamp(2rem, 4vw, 3rem)' }}>
            <Label $on="mint">Product finder</Label>
            <Display id="v5-finder">
              Everything, <Mark $c="mint">filtered.</Mark>
            </Display>
          </div>
          <Catalogue />
        </Wrap>
      </Section>
      <Section aria-labelledby="v5-proc">
        <Wrap>
          <Label>How sourcing works</Label>
          <Display id="v5-proc" style={{ margin: '1.25rem 0 clamp(2.5rem, 5vw, 4rem)' }}>
            Four easy <Mark $c="orange">steps.</Mark>
          </Display>
          <Steps forwardedAs="ol" y={50}>
            {products.process.map((s, i) => (
              <li key={s.step} style={{ background: [t.lilac, t.mint, t.paper, t.orange][i] }}>
                <span className="n">{s.step}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </Steps>
        </Wrap>
      </Section>
    </>
  );
}

const List = styled.div`
  display: grid;
  gap: 1rem;

  .cat {
    display: grid;
    grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
    gap: clamp(1.5rem, 4vw, 3.5rem);
    align-items: center;
    padding: clamp(1.25rem, 3vw, 2.5rem);
    border-radius: clamp(28px, 4vw, 48px);
    scroll-margin-top: 100px;
  }

  .cat:nth-child(even) .pic {
    order: 2;
  }

  .pic {
    width: 100%;
    aspect-ratio: 4 / 5;
  }

  .copy {
    display: grid;
    gap: 1rem;
  }

  .top {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .n {
    ${grotesk};
    font-size: clamp(3.4rem, 6vw, 5.5rem);
    line-height: 0.8;
  }

  .tag {
    ${mono};
    font-weight: 600;
  }

  h2 {
    ${grotesk};
    font-size: clamp(2.6rem, 4.6vw, 4.6rem);
  }

  .items {
    list-style: none;
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
    margin-top: 0.5rem;
  }

  .items li {
    padding: 0.55rem 1rem;
    border-radius: 999px;
    background: rgba(255, 255, 255, 0.6);
    box-shadow: inset 0 0 0 1.5px ${t.ink};
    font-weight: 600;
    font-size: 0.95rem;
  }

  @media (max-width: 860px) {
    .cat {
      grid-template-columns: minmax(0, 1fr);
    }

    .cat:nth-child(even) .pic {
      order: 0;
    }

    .pic {
      aspect-ratio: 4 / 3;
    }
  }
`;

const Steps = styled(Reveal)`
  list-style: none;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 0.9rem;

  li {
    display: grid;
    align-content: start;
    gap: 0.75rem;
    min-height: 18rem;
    padding: 1.75rem;
    border-radius: 32px;
    box-shadow: inset 0 0 0 1.5px ${t.ink};
  }

  .n {
    ${mono};
    font-weight: 700;
  }

  h3 {
    ${grotesk};
    font-size: clamp(2.4rem, 3.4vw, 3.2rem);
    margin-top: auto;
  }

  @media (max-width: 900px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: 520px) {
    grid-template-columns: minmax(0, 1fr);

    li {
      min-height: 0;
    }
  }
`;
