'use client';

import styled from 'styled-components';
import { images } from '@/content/images';
import { products } from '@/content/pages';
import LottieIcon from '@/motion/LottieIcon';
import Reveal from '@/motion/Reveal';
import { Photo, useVersionLinks } from '../shared';
import PageHero from './PageHero';
import { Block, Box, grotesk, Hi, italic, Pic, t, Tag, Wrap } from './ui';

const img = images.v4;
const photos = { apis: img.apis, intermediates: img.intermediates, pellets: img.pellets };

export default function Products() {
  const { href } = useVersionLinks('v4');
  return (
    <>
      <PageHero
        index="(Products)"
        title={
          <>
            APIs, intermediates <Hi>&amp;</Hi> pellets.
          </>
        }
        body={products.body}
        image={img.productsHero}
      >
        <Jump aria-label="Jump to category">
          {products.list.map((p, i) => (
            <a key={p.id} href={`#${p.id}`}>
              ({i + 1}) {p.tag}
            </a>
          ))}
        </Jump>
      </PageHero>

      {products.list.map((p, i) => (
        <Sec key={p.id} id={p.id} aria-labelledby={`v4-${p.id}`}>
          <Wrap>
            <div className="bar">
              <Tag>
                ({i + 1}/{products.list.length}) {p.tag}
              </Tag>
              <Tag aria-hidden="true">✳ ✳ ✳</Tag>
            </div>
            <div className={i % 2 ? 'grid flip' : 'grid'}>
              <Pic className="ph">
                <Photo img={photos[p.id]} sizes="(max-width: 900px) 96vw, 50vw" />
              </Pic>
              <Box className="txt" data-lottie-hover>
                <LottieIcon name={p.icon} tone="ink" size={64} />
                <h2 id={`v4-${p.id}`}>{p.title}</h2>
                <p>{p.body}</p>
                <Reveal as="ul" y={0} x={-20} stagger={0.04} duration={0.4}>
                  {p.items.map((it) => (
                    <li key={it}>{it}</li>
                  ))}
                </Reveal>
                <Block href={href('contact')}>Request {p.tag} →</Block>
              </Box>
            </div>
          </Wrap>
        </Sec>
      ))}

      <Sec aria-labelledby="v4-process" className="last">
        <Wrap>
          <h2 id="v4-process" className="big">
            How it <Hi>works.</Hi>
          </h2>
          <Reveal as="ol" className="steps" y={40} stagger={0.06} duration={0.6}>
            {products.process.map((s) => (
              <li key={s.step}>
                <span className="n">{s.step}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </Reveal>
        </Wrap>
      </Sec>
    </>
  );
}

const Jump = styled.nav`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;

  a {
    display: inline-flex;
    align-items: center;
    min-height: 44px;
    padding: 0 1rem;
    border: ${t.border};
    font-family: var(--font-mono), monospace;
    font-size: 0.8rem;
    text-transform: uppercase;
    background: ${t.bg};

    &:hover {
      background: ${t.accent};
    }
  }
`;

const Sec = styled.section`
  padding-top: clamp(3.5rem, 7vw, 6rem);
  scroll-margin-top: 64px;

  &.last {
    padding-bottom: clamp(4rem, 8vw, 7rem);
  }

  .bar {
    display: flex;
    justify-content: space-between;
    padding: 0.75rem 1rem;
    background: #111;
    color: ${t.bg};
    border: ${t.border};
  }

  .grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    border: ${t.border};
    border-top: 0;

    &.flip .ph {
      order: 2;
      border-left: ${t.border};
      border-right: 0;
    }
  }

  .ph {
    min-height: 34rem;
    border: 0;
    border-right: ${t.border};
  }

  .txt {
    border: 0;
    padding: clamp(1.5rem, 3vw, 2.5rem);
    display: grid;
    gap: 1.25rem;
    align-content: start;
    justify-items: start;

    h2 {
      ${grotesk};
      font-size: clamp(2.2rem, 4.4vw, 4.6rem);
    }

    p {
      font-size: 1.1rem;
      max-width: 34rem;
    }

    ul {
      list-style: none;
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
    }

    li {
      ${italic};
      font-size: 1.3rem;
      padding: 0.15em 0.8em;
      border: ${t.thin};
      border-radius: 999px;
      background: ${t.bg};
    }
  }

  .big {
    ${grotesk};
    font-size: clamp(2.8rem, 8vw, 8.4rem);
    margin-bottom: 2rem;
  }

  .steps {
    list-style: none;
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    border: ${t.border};
    background: ${t.paper};

    li {
      display: grid;
      gap: 0.75rem;
      align-content: start;
      padding: 1.5rem;

      & + li {
        border-left: ${t.border};
      }

      &:hover {
        background: ${t.accent};
      }
    }

    .n {
      ${grotesk};
      font-size: 4rem;
    }

    h3 {
      ${grotesk};
      font-size: 1.8rem;
    }
  }

  @media (max-width: 900px) {
    .grid {
      grid-template-columns: 1fr;

      &.flip .ph {
        order: 0;
        border-left: 0;
      }
    }

    .ph {
      min-height: 20rem;
      border-right: 0;
      border-bottom: ${t.border};
    }

    .grid.flip .ph {
      border-bottom: ${t.border};
    }

    .steps {
      grid-template-columns: 1fr 1fr;

      li:nth-child(3) {
        border-left: 0;
      }

      li:nth-child(n + 3) {
        border-top: ${t.border};
      }
    }
  }
`;
