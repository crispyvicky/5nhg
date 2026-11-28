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
  Split,
  SplitCopy,
  SplitMedia,
} from '@/components/Common/CreativePage/styles';
import capabilitiesHero from '../../../public/images/pages/capabilities_hero.jpg';
import capabilitiesSide from '../../../public/images/pages/capabilities_side.jpg';

const capabilities = [
  {
    title: 'Quality-led sourcing',
    detail:
      'Capable manufacturing partners, clear specifications, and dependable documentation across every category.',
  },
  {
    title: 'Global perspective',
    detail:
      'Teams in the UAE, United States, and Europe help us read diverse market and regulatory needs.',
  },
  {
    title: 'Responsive supply',
    detail:
      'Practical coordination keeps communication clear from first enquiry through final delivery.',
  },
];

export default function CapabilitiesClient() {
  const rootRef = useRef<HTMLElement>(null);
  usePageScroll(rootRef);

  return (
    <PageRoot ref={rootRef}>
      <Hero>
        <HeroMedia data-parallax>
          <Image
            src={capabilitiesHero}
            alt="Global pharmaceutical partnership"
            fill
            priority
            sizes="100vw"
            quality={90}
          />
        </HeroMedia>
        <HeroShade />
        <HeroCopy data-reveal>
          <span>Capabilities</span>
          <h1>Quality, coordination, and accessible innovation.</h1>
          <AccentLine data-line />
          <p>
            From molecule to market, NHG Pharma connects manufacturing strength
            with commercial clarity.
          </p>
        </HeroCopy>
      </Hero>

      <CardGrid>
        {capabilities.map((item) => (
          <FeatureCard key={item.title} data-card>
            <h3>{item.title}</h3>
            <p>{item.detail}</p>
          </FeatureCard>
        ))}
      </CardGrid>

      <Split className="reverse">
        <SplitCopy data-pin-copy>
          <h2>Creating long-term value</h2>
          <AccentLine data-line />
          <p>
            As healthcare systems move from volume-based to value-based care,
            NHG helps forge partnerships that support people, profit, and the
            planet — without unnecessary complexity.
          </p>
          <p style={{ marginTop: '1rem' }}>
            Innovation was once reserved for the largest players. We bridge that
            gap by bringing accessible innovation to customers worldwide.
          </p>
        </SplitCopy>
        <SplitMedia data-parallax>
          <Image
            src={capabilitiesSide}
            alt="Scientific expertise at NHG Pharma"
            fill
            sizes="(max-width: 900px) 100vw, 45vw"
            quality={90}
          />
        </SplitMedia>
      </Split>

      <Band data-pin-copy>
        <h2>Social responsibility is part of how we operate.</h2>
        <p>
          We are committed to a healthy, safe, and sustainable environment for
          all stakeholders — advocating comprehensive growth through an
          innovative approach to healthcare.
        </p>
      </Band>
    </PageRoot>
  );
}
