'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRef } from 'react';
import styled from 'styled-components';
import Logo from '@/components/Brand/Logo';
import LogoMark from '@/components/Brand/LogoMark';
import { images, landingImage } from '@/content/images';
import { gsap, reducedMotion, useGSAP } from '@/motion/gsap';
import Parallax from '@/motion/Parallax';
import Reveal from '@/motion/Reveal';
import SmoothScroll from '@/motion/SmoothScroll';
import SplitReveal from '@/motion/SplitReveal';
import Tilt from '@/motion/Tilt';
import { versions } from './meta';

export default function Landing() {
  const hero = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (reducedMotion()) return;
      const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
      tl.from('[data-piece="tl"]', { x: -160, y: -120, rotate: -25, opacity: 0, duration: 1.4 })
        .from('[data-piece="tr"]', { x: 160, y: -120, rotate: 25, opacity: 0, duration: 1.4 }, '<0.08')
        .from('[data-piece="bl"]', { x: -160, y: 120, rotate: 25, opacity: 0, duration: 1.4 }, '<0.08')
        .from('[data-piece="br"]', { x: 160, y: 120, rotate: -25, opacity: 0, duration: 1.4 }, '<0.08')
        .from('[data-fade]', { y: 24, opacity: 0, stagger: 0.08, duration: 1.2 }, '-=0.9');
      gsap.to('[data-hero-mark]', {
        yPercent: -40,
        scale: 0.8,
        opacity: 0,
        ease: 'none',
        scrollTrigger: { trigger: hero.current, start: 'top top', end: 'bottom top', scrub: true },
      });
    },
    { scope: hero }
  );

  return (
    <Page>
      <SmoothScroll />
      <a className="skip-link" href="#versions">
        Skip to versions
      </a>
      <Top>
        <Logo tone="white" size={30} />
        <span data-mono>Design directions · 2027</span>
      </Top>

      <Hero ref={hero} aria-labelledby="landing-title">
        <Parallax speed={8} zoom={1.2} style={{ position: 'absolute', inset: 0 }}>
          <Image src={landingImage.src} alt="" fill priority sizes="100vw" placeholder="blur" style={{ objectFit: 'cover' }} />
        </Parallax>
        <Shade aria-hidden="true" />
        <HeroInner>
          <div data-hero-mark>
            <LogoMark size={120} />
          </div>
          <p data-fade data-mono>
            NHG Pharma · New Horizon Global Pharma
          </p>
          <SplitReveal as="h1" id="landing-title" trigger="load" delay={0.6} type="words">
            One brand. <em>Six futures.</em>
          </SplitReveal>
          <p data-fade className="lede">
            Six complete, premium directions for the NHG Pharma website — each with every page, the new brand colours and
            its own motion language. Choose one to explore, then switch at any time with the dock or the keys 1–6.
          </p>
          <a data-fade href="#versions" className="cue">
            Explore the versions <span aria-hidden="true">↓</span>
          </a>
        </HeroInner>
      </Hero>

      <Versions id="versions" aria-labelledby="versions-title">
        <header>
          <span data-mono>{String(versions.length).padStart(2, '0')} directions</span>
          <SplitReveal as="h2" id="versions-title">
            Pick a direction.
          </SplitReveal>
        </header>
        <Reveal as="ol" y={80} stagger={0.12}>
          {versions.map((v) => (
            <li key={v.id}>
              <Tilt max={5}>
                <Card href={`/${v.id}`} style={{ '--bg': v.bg, '--fg': v.fg, '--ac': v.ink ?? v.accent } as React.CSSProperties}>
                  <Thumb>
                    <Image
                      src={images[v.id].homeHero.src}
                      alt=""
                      fill
                      sizes="(max-width: 900px) 92vw, 46vw"
                      placeholder="blur"
                      style={{ objectFit: 'cover' }}
                    />
                    <Badge aria-hidden="true">{v.number}</Badge>
                  </Thumb>
                  <Body>
                    <div>
                      <h3>{v.name}</h3>
                      <p className="tag">{v.tagline}</p>
                    </div>
                    <p>{v.description}</p>
                    <Swatches aria-hidden="true">
                      <i style={{ background: v.bg }} />
                      <i style={{ background: v.fg }} />
                      <i style={{ background: v.accent }} />
                    </Swatches>
                    <span className="open">
                      Open version {v.number.replace(/^0/, '')} <span aria-hidden="true">→</span>
                    </span>
                  </Body>
                </Card>
              </Tilt>
            </li>
          ))}
        </Reveal>
      </Versions>

      <Foot>
        <Logo tone="white" size={28} showTagline />
        <p>© {new Date().getFullYear()} New Horizon Global Pharma</p>
      </Foot>
    </Page>
  );
}

const Page = styled.div`
  background: #05070d;
  color: #eef1f6;
  min-height: 100vh;

  [data-mono] {
    font-family: var(--font-mono), monospace;
    font-size: 0.72rem;
    letter-spacing: 0.18em;
    text-transform: uppercase;
    color: rgba(238, 241, 246, 0.78);
  }
`;

const Top = styled.header`
  position: absolute;
  inset: 0 0 auto;
  z-index: 5;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.6rem clamp(1.25rem, 4vw, 3rem);

  @media (max-width: 640px) {
    [data-mono] {
      display: none;
    }
  }
`;

const Hero = styled.section`
  position: relative;
  min-height: 100svh;
  display: grid;
  place-items: center;
  overflow: hidden;
  isolation: isolate;
`;

const Shade = styled.div`
  position: absolute;
  inset: 0;
  background: radial-gradient(ellipse at 50% 40%, rgba(5, 7, 13, 0.35), rgba(5, 7, 13, 0.92) 70%),
    linear-gradient(180deg, rgba(5, 7, 13, 0.2), #05070d 96%);
`;

const HeroInner = styled.div`
  position: relative;
  z-index: 2;
  display: grid;
  justify-items: center;
  gap: 1.5rem;
  text-align: center;
  padding: 8rem 1.25rem 6rem;
  max-width: 62rem;

  h1 {
    font-family: var(--font-sans), sans-serif;
    font-weight: 500;
    font-size: clamp(3rem, 9vw, 8.5rem);
    line-height: 0.95;
    letter-spacing: -0.045em;

    em {
      font-family: var(--font-serif), serif;
      font-style: italic;
      font-weight: 400;
      letter-spacing: -0.02em;
      color: #f5821f;
      padding-right: 0.06em;
    }
  }

  .lede {
    max-width: 40rem;
    font-size: clamp(1rem, 1.4vw, 1.2rem);
    line-height: 1.6;
    color: rgba(238, 241, 246, 0.82);
  }

  .cue {
    display: inline-flex;
    gap: 0.6rem;
    align-items: center;
    min-height: 48px;
    padding: 0 1.4rem;
    border-radius: 999px;
    background: #fff;
    color: #0b1830;
    font-weight: 600;
    transition: transform 0.4s cubic-bezier(0.22, 1, 0.36, 1);

    &:hover {
      transform: translateY(-2px);
    }
  }
`;

const Versions = styled.section`
  padding: clamp(5rem, 10vw, 9rem) clamp(1.25rem, 4vw, 3rem) 8rem;
  max-width: 96rem;
  margin: 0 auto;

  header {
    display: grid;
    gap: 1rem;
    margin-bottom: clamp(2.5rem, 5vw, 4.5rem);
  }

  h2 {
    font-weight: 500;
    font-size: clamp(2.6rem, 6vw, 5.5rem);
    letter-spacing: -0.04em;
    line-height: 1;
  }

  ol {
    list-style: none;
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: clamp(1rem, 2vw, 1.75rem);

    li:first-child,
    li:last-child:nth-child(even) {
      grid-column: 1 / -1;
    }

    @media (max-width: 900px) {
      grid-template-columns: 1fr;
    }
  }
`;

const Thumb = styled.div`
  position: relative;
  aspect-ratio: 16 / 9;
  overflow: hidden;

  img {
    transition: transform 1.4s cubic-bezier(0.22, 1, 0.36, 1);
  }
`;

const Badge = styled.span`
  position: absolute;
  top: 1rem;
  left: 1rem;
  padding: 0.4rem 0.75rem;
  border-radius: 999px;
  background: var(--bg);
  color: var(--fg);
  font-family: var(--font-mono), monospace;
  font-size: 0.75rem;
  letter-spacing: 0.1em;
`;

const Body = styled.div`
  display: grid;
  gap: 1rem;
  padding: clamp(1.25rem, 2.5vw, 2rem);

  h3 {
    font-size: clamp(1.6rem, 2.6vw, 2.4rem);
    font-weight: 600;
    letter-spacing: -0.03em;
  }

  .tag {
    color: var(--ac);
    font-weight: 500;
  }

  p {
    line-height: 1.55;
    opacity: 0.86;
  }

  .open {
    font-weight: 600;
    display: inline-flex;
    gap: 0.5rem;

    span {
      transition: transform 0.4s cubic-bezier(0.22, 1, 0.36, 1);
    }
  }
`;

const Card = styled(Link)`
  display: block;
  border-radius: 28px;
  overflow: hidden;
  background: var(--bg);
  color: var(--fg);
  border: 1px solid rgba(255, 255, 255, 0.1);
  box-shadow: 0 30px 80px rgba(0, 0, 0, 0.45);

  &:hover ${Thumb} img {
    transform: scale(1.06);
  }

  &:hover .open span {
    transform: translateX(6px);
  }

  &:focus-visible {
    border-radius: 28px;
  }
`;

const Swatches = styled.div`
  display: flex;
  gap: 6px;

  i {
    width: 22px;
    height: 22px;
    border-radius: 50%;
    box-shadow: 0 0 0 1px rgba(128, 128, 128, 0.4);
  }
`;

const Foot = styled.footer`
  display: flex;
  flex-wrap: wrap;
  gap: 1.5rem;
  justify-content: space-between;
  align-items: center;
  padding: 2.5rem clamp(1.25rem, 4vw, 3rem) 3rem;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  color: rgba(238, 241, 246, 0.75);
  font-size: 0.9rem;
`;
