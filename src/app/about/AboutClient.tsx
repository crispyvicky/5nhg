'use client';

import Image from 'next/image';
import { useRef } from 'react';
import { usePageScroll } from '@/components/Common/CreativePage/usePageScroll';
import {
  AccentLine,
  Band,
  CardGrid,
  FeatureCard,
  Hero,
  HeroCopy,
  HeroMedia,
  HeroShade,
  PageRoot,
  PillRow,
  RevealCopy,
  RevealFrame,
  RevealShade,
  RevealStage,
  RevealSticky,
  Split,
  SplitCopy,
  SplitMedia,
} from '@/components/Common/CreativePage/styles';
import aboutHero from '../../../public/images/pages/about_hero.jpg';
import aboutOpen from '../../../public/images/pages/about_open.jpg';
import aboutStory from '../../../public/images/pages/about_story.jpg';

const values = [
  {
    title: 'People First',
    detail:
      'Patients, partners, and communities sit at the center of every decision we make.',
  },
  {
    title: 'Always A Step Ahead',
    detail:
      'We stay ahead of market needs and convert emerging opportunities into practical supply.',
  },
  {
    title: 'Superior Research',
    detail:
      'Careful evaluation, clear documentation, and rigorous insight guide every partnership.',
  },
];

export default function AboutClient() {
  const rootRef = useRef<HTMLElement>(null);
  usePageScroll(rootRef);

  return (
    <PageRoot ref={rootRef}>
      <Hero>
        <HeroMedia data-parallax>
          <Image
            src={aboutHero}
            alt="NHG Pharma research collaboration"
            fill
            priority
            sizes="100vw"
            quality={90}
          />
        </HeroMedia>
        <HeroShade />
        <HeroCopy data-reveal>
          <span>About NHG</span>
          <h1>A true partnership for global pharmaceutical supply.</h1>
          <AccentLine data-line />
          <p>
            New Horizon Global Pharma bridges capable manufacturers and
            discerning healthcare businesses across Dubai, the United States,
            and Europe.
          </p>
        </HeroCopy>
      </Hero>

      <Split>
        <SplitMedia data-parallax>
          <Image
            src={aboutStory}
            alt="Care and partnership across generations"
            fill
            sizes="(max-width: 900px) 100vw, 45vw"
            quality={90}
          />
        </SplitMedia>
        <SplitCopy data-pin-copy>
          <h2>Who we are</h2>
          <AccentLine data-line />
          <p>
            NH Global is a leading manufacturer, seller, and exporter of Active
            Pharmaceutical Ingredients, advanced pharma intermediates, pellets,
            and food-grade ingredients worldwide.
          </p>
          <p style={{ marginTop: '1rem' }}>
            Long-standing relationships with major manufacturers in India,
            combined with regulatory-compliant quality and responsive
            coordination, strengthen our competitive position with clientele
            across markets.
          </p>
          <PillRow>
            <li>Dubai HQ</li>
            <li>United States</li>
            <li>Lithuania</li>
            <li>India network</li>
          </PillRow>
        </SplitCopy>
      </Split>

      <RevealStage data-open-stage>
        <RevealSticky data-open-sticky>
          <RevealFrame data-open-frame>
            <Image
              src={aboutOpen}
              alt="Partnership handshake representing NHG collaboration"
              fill
              sizes="100vw"
              quality={92}
              priority={false}
            />
            <RevealShade />
            <RevealCopy data-open-copy>
              <span>Built on trust</span>
              <h2>Relationships that open markets.</h2>
              <p>
                From manufacturer floors to healthcare partners worldwide —
                NHG opens the path with quality, clarity, and long-term care.
              </p>
            </RevealCopy>
          </RevealFrame>
        </RevealSticky>
      </RevealStage>

      <CardGrid>
        {values.map((item) => (
          <FeatureCard key={item.title} data-card>
            <h3>{item.title}</h3>
            <p>{item.detail}</p>
          </FeatureCard>
        ))}
      </CardGrid>

      <Band data-pin-copy>
        <h2>Our mission is to empower customers everywhere.</h2>
        <p>
          We work with and for our partners — delivering profitable, usable
          best practices and capabilities that maintain quality and continually
          improve product offerings.
        </p>
      </Band>
    </PageRoot>
  );
}
