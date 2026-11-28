'use client';

import Image from 'next/image';
import { useRef } from 'react';
import { usePageScroll } from '@/components/Common/CreativePage/usePageScroll';
import {
  AccentLine,
  Hero,
  HeroCopy,
  HeroMedia,
  HeroShade,
  PageRoot,
  PillRow,
  ProductCopy,
  ProductMedia,
  ProductPanel,
  ProductRail,
} from '@/components/Common/CreativePage/styles';
import productsHero from '../../../public/images/pages/products_hero.jpg';
import productsApi from '../../../public/images/pages/products_api_panel.jpg';
import productsLab from '../../../public/images/pages/products_lab.jpg';
import productsPellets from '../../../public/images/pages/products_pellets.jpg';

const panels = [
  {
    id: 'apis',
    tag: 'APIs',
    title: 'Active Pharmaceutical Ingredients',
    copy: 'Essential therapeutic components sourced with responsive documentation and quality coordination for global markets.',
    image: productsApi,
    alt: 'Active pharmaceutical ingredients',
    pills: ['Abacavir Sulfate', 'Domperidone', 'Losartan Potassium', 'Pantoprazole Sodium'],
  },
  {
    id: 'intermediates',
    tag: 'Intermediates',
    title: 'Advanced Pharma Intermediates',
    copy: 'Key compounds formed during synthesis — supporting process chemistry, scale-up, and dependable pathway coverage.',
    image: productsLab,
    alt: 'Laboratory intermediates research',
    pills: ['Domperidone pathway', 'Loratadine', 'Olmesartan', 'Telmisartan'],
  },
  {
    id: 'pellets',
    tag: 'Pellets',
    title: 'Multiparticulate Pharma Pellets',
    copy: 'IR, SR, and EC formats designed for controlled release and flexible formulation across therapeutic categories.',
    image: productsPellets,
    alt: 'Pharmaceutical pellets and capsules',
    pills: ['Omeprazole EC', 'Atorvastatin IR', 'Metoprolol SR', 'Pregabalin IR'],
  },
];

export default function ProductsClient() {
  const rootRef = useRef<HTMLElement>(null);
  usePageScroll(rootRef);

  return (
    <PageRoot ref={rootRef}>
      <Hero>
        <HeroMedia data-parallax>
          <Image
            src={productsHero}
            alt="NHG Pharma product portfolio"
            fill
            priority
            sizes="100vw"
            quality={90}
          />
        </HeroMedia>
        <HeroShade />
        <HeroCopy data-reveal>
          <span>Portfolio</span>
          <h1>APIs, intermediates, and pellets — built for real supply needs.</h1>
          <AccentLine data-line />
          <p>
            Explore a focused pharmaceutical portfolio supported by research,
            quality coordination, and global market understanding.
          </p>
        </HeroCopy>
      </Hero>

      <ProductRail>
        {panels.map((panel) => (
          <ProductPanel key={panel.id} id={panel.id} data-card>
            <ProductMedia data-parallax>
              <Image
                src={panel.image}
                alt={panel.alt}
                fill
                sizes="(max-width: 900px) 100vw, 40vw"
                quality={90}
              />
            </ProductMedia>
            <ProductCopy data-pin-copy>
              <span>{panel.tag}</span>
              <h3>{panel.title}</h3>
              <p>{panel.copy}</p>
              <PillRow>
                {panel.pills.map((pill) => (
                  <li key={pill}>{pill}</li>
                ))}
              </PillRow>
            </ProductCopy>
          </ProductPanel>
        ))}
      </ProductRail>
    </PageRoot>
  );
}
