'use client';

import { useRef, type ReactNode } from 'react';
import styled from 'styled-components';
import type { Img } from '@/content/images';
import { gsap, reducedMotion, SplitText, useGSAP } from '@/motion/gsap';
import { Photo } from '../shared';
import { Box, grotesk, Pic, Star, t, Tag, Wrap } from './ui';

type Props = {
  index: string;
  title: ReactNode;
  body: string;
  image?: Img;
  children?: ReactNode;
};

export default function PageHero({ index, title, body, image, children }: Props) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const h1 = ref.current?.querySelector<HTMLElement>('h1');
      if (!h1) return;
      gsap.set(h1, { visibility: 'visible' });
      if (reducedMotion()) return;
      const split = SplitText.create(h1, { type: 'lines,words', mask: 'lines' });
      gsap.from(split.words, { yPercent: 110, duration: 0.7, stagger: 0.06, ease: 'power4.out', delay: 0.15 });
      gsap.from('[data-cut]', { clipPath: 'inset(0 100% 0 0)', duration: 0.6, ease: 'steps(6)', delay: 0.45 });
      return () => split.revert();
    },
    { scope: ref }
  );

  return (
    <Hero ref={ref} aria-labelledby="page-title">
      <Wrap>
        <div className="meta">
          <Tag>{index}</Tag>
          <Tag>NHG Pharma — An HRV Company</Tag>
        </div>
        <div className="row">
          <h1 id="page-title" data-split-reveal>
            {title}
          </h1>
          <Star size={88} className="star" />
        </div>
        <div className={image ? 'grid' : 'grid solo'}>
          <Box className="lede" data-cut>
            <p>{body}</p>
            {children}
          </Box>
          {image ? (
            <Pic className="ph" data-cut>
              <Photo img={image} priority sizes="(max-width: 900px) 96vw, 60vw" />
            </Pic>
          ) : null}
        </div>
      </Wrap>
    </Hero>
  );
}

const Hero = styled.section`
  padding-top: calc(64px + clamp(1.5rem, 4vw, 3rem));
  padding-bottom: clamp(2rem, 4vw, 3rem);

  .meta {
    display: flex;
    justify-content: space-between;
    gap: 1rem;
    padding-bottom: 1rem;
    border-bottom: ${t.border};
    margin-bottom: clamp(1.5rem, 3vw, 2.5rem);
  }

  .row {
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
    gap: 1.5rem;
  }

  h1 {
    ${grotesk};
    font-size: clamp(2.6rem, 8.4vw, 9.6rem);
    max-width: 15ch;
  }

  .star {
    flex-shrink: 0;
    color: ${t.accent};

    @media (max-width: 700px) {
      display: none;
    }
  }

  .grid {
    margin-top: clamp(2rem, 4vw, 3rem);
    display: grid;
    grid-template-columns: 0.8fr 1.2fr;
    gap: 1.5rem;

    &.solo {
      grid-template-columns: minmax(0, 40rem);
    }
  }

  .lede {
    padding: 1.5rem;
    display: grid;
    gap: 1.25rem;
    align-content: start;
    font-size: 1.15rem;
    line-height: 1.55;
  }

  .ph {
    min-height: clamp(18rem, 36vw, 34rem);
    box-shadow: 12px 12px 0 #111;
  }

  @media (max-width: 900px) {
    .grid {
      grid-template-columns: 1fr;
    }
  }
`;
