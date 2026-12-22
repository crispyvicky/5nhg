'use client';

import Link from 'next/link';
import { useRef, type ReactNode } from 'react';
import styled from 'styled-components';
import Logo from '@/components/Brand/Logo';
import LogoMark from '@/components/Brand/LogoMark';
import { company } from '@/brand/tokens';
import { contactNav, footer, nav, offices } from '@/content/site';
import CircularText from '@/motion/CircularText';
import Cursor from '@/motion/Cursor';
import { gsap, reducedMotion, ScrollTrigger, useGSAP } from '@/motion/gsap';
import PageCurtain from '@/motion/PageCurtain';
import SmoothScroll from '@/motion/SmoothScroll';
import { LocalTime, useMenu, useVersionLinks } from '../shared';
import { It, Pill, PillInner, poster, t, V2Global, Wrap } from './ui';

export default function Shell({ children }: { children: ReactNode }) {
  return (
    <>
      <V2Global />
      <SmoothScroll lerp={0.12} />
      <PageCurtain color={t.cobalt} style="blocks" />
      <Cursor variant="block" color={t.orange} />
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main" tabIndex={-1}>
        {children}
      </main>
      <Footer />
    </>
  );
}

function Header() {
  const { href, isActive } = useVersionLinks('v2');
  const menu = useMenu();
  const bar = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = bar.current;
      if (!el) return;
      gsap.from(el, { yPercent: -100, duration: 1, delay: 0.1, ease: 'expo.out' });
      if (reducedMotion()) return;
      const show = gsap.quickTo(el, 'yPercent', { duration: 0.5, ease: 'power3.out' });
      ScrollTrigger.create({
        start: 0,
        end: 'max',
        onUpdate: (self) => {
          el.dataset.scrolled = self.scroll() > 30 ? 'true' : 'false';
          show(self.direction === 1 && self.scroll() > 300 ? -120 : 0);
        },
      });
    },
    { scope: bar }
  );

  return (
    <>
      <Bar ref={bar} data-scrolled="false">
        <Link href={href()} aria-label="NHG Pharma home" className="logo">
          <Logo tone="ink" size={28} />
        </Link>
        <Nav aria-label="Main">
          <ul>
            {nav.map((item) => (
              <li key={item.path}>
                <Link href={href(item.path)} aria-current={isActive(item.path) ? 'page' : undefined}>
                  <span className="a">{item.label}</span>
                  <span className="b" aria-hidden="true">
                    {item.label}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Nav>
        <Pill href={href(contactNav.path)} $on="cobalt" className="cta">
          <PillInner>Let’s talk</PillInner>
        </Pill>
        <MenuBtn
          ref={menu.toggleRef}
          type="button"
          aria-expanded={menu.open}
          aria-controls="v2-menu"
          onClick={menu.toggle}
          data-open={menu.open}
        >
          <span className="sr-only">{menu.open ? 'Close menu' : 'Open menu'}</span>
          <i aria-hidden="true" />
          <i aria-hidden="true" />
        </MenuBtn>
      </Bar>
      <Sheet id="v2-menu" ref={menu.panelRef} hidden={!menu.open}>
        <nav aria-label="Mobile">
          <ul>
            {[...nav, contactNav].map((item, i) => (
              <li key={item.path}>
                <Link href={href(item.path)} aria-current={isActive(item.path) ? 'page' : undefined}>
                  {item.label}
                  <sup aria-hidden="true">{i + 1}/5</sup>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <a href={`mailto:${company.email}`} className="mail">
          {company.email}
        </a>
      </Sheet>
    </>
  );
}

function Footer() {
  const { href } = useVersionLinks('v2');
  return (
    <Foot>
      <Wrap>
        <div className="top">
          <h2>
            Ready to <It>source</It>
            <br />
            something good?
          </h2>
          <CircularText text="Let’s talk ✺ Let’s talk ✺ Let’s talk ✺ " size={150} className="badge">
            <LogoMark size={46} />
          </CircularText>
        </div>
        <div className="row">
          <p>{footer.ctaBody}</p>
          <Pill href={href('contact')} $on="orange">
            <PillInner>{footer.ctaButton}</PillInner>
          </Pill>
        </div>
        <div className="grid">
          <nav aria-label="Portfolio">
            <h3>Portfolio</h3>
            <ul>
              {footer.portfolio.map((l) => (
                <li key={l.label}>
                  <Link href={href(l.path)}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Company">
            <h3>Company</h3>
            <ul>
              {[...nav, contactNav].map((l) => (
                <li key={l.path}>
                  <Link href={href(l.path)}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <h3>Hubs</h3>
            <ul>
              {offices.map((o) => (
                <li key={o.city} className="office">
                  <span>{o.city}</span>
                  <LocalTime tz={o.tz} />
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3>Say hi</h3>
            <ul>
              <li>
                <a href={`mailto:${company.email}`}>{company.email}</a>
              </li>
              <li>
                <a href={company.linkedin} target="_blank" rel="noreferrer">
                  LinkedIn<span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            </ul>
          </div>
        </div>
      </Wrap>
      <p className="word" aria-hidden="true">
        NHG Pharma
      </p>
      <Wrap className="bottom">
        <Logo tone="white" size={24} />
        <p>{footer.copyright}</p>
      </Wrap>
    </Foot>
  );
}

const Bar = styled.header`
  position: fixed;
  inset: 0 0 auto;
  z-index: 100;
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 14px clamp(1rem, 2.5vw, 2rem);
  transition: background 0.4s, box-shadow 0.4s;

  &[data-scrolled='true'] {
    background: rgba(244, 241, 234, 0.9);
    backdrop-filter: blur(14px);
    -webkit-backdrop-filter: blur(14px);
    box-shadow: inset 0 -1px 0 ${t.line};
  }

  .logo {
    display: inline-flex;
    align-items: center;
    min-height: 44px;
  }

  .cta {
    margin-left: auto;
  }

  @media (max-width: 900px) {
    .cta {
      display: none;
    }
  }
`;

const Nav = styled.nav`
  margin-left: auto;

  ul {
    display: flex;
    gap: 0.35rem;
    list-style: none;
  }

  a {
    position: relative;
    display: inline-grid;
    min-height: 44px;
    align-items: center;
    padding: 0 1.1rem;
    border-radius: 999px;
    overflow: hidden;
    font-weight: 600;
    font-size: 0.92rem;
    box-shadow: inset 0 0 0 1px ${t.line};
    transition: background 0.35s, color 0.35s, box-shadow 0.35s;

    span {
      grid-area: 1 / 1;
      transition: transform 0.5s ${t.out};
    }

    .b {
      transform: translateY(44px);
    }

    &:hover .a {
      transform: translateY(-44px);
    }

    &:hover .b {
      transform: translateY(0);
    }

    &[aria-current='page'] {
      background: ${t.ink};
      color: ${t.paper};
      box-shadow: none;
    }
  }

  @media (max-width: 900px) {
    display: none;
  }
`;

const MenuBtn = styled.button`
  display: none;
  position: relative;
  width: 52px;
  height: 52px;
  margin-left: auto;
  border-radius: 50%;
  background: ${t.cobalt};

  i {
    position: absolute;
    left: 16px;
    width: 20px;
    height: 2px;
    background: #fff;
    transition: transform 0.45s ${t.out};
  }

  i:first-of-type {
    top: 22px;
  }

  i:last-of-type {
    top: 29px;
  }

  &[data-open='true'] i:first-of-type {
    transform: translateY(3.5px) rotate(45deg);
  }

  &[data-open='true'] i:last-of-type {
    transform: translateY(-3.5px) rotate(-45deg);
  }

  @media (max-width: 900px) {
    display: block;
  }
`;

const Sheet = styled.div`
  position: fixed;
  inset: 0;
  z-index: 99;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 6.5rem 1.25rem 2.5rem;
  background: ${t.cobalt};
  color: #fff;
  overflow-y: auto;

  &[hidden] {
    display: none;
  }

  ul {
    list-style: none;
  }

  nav a {
    display: flex;
    align-items: flex-start;
    gap: 0.5rem;
    ${poster};
    font-size: clamp(3.4rem, 17vw, 6rem);
    line-height: 1;

    sup {
      font-family: var(--font-sans), sans-serif;
      font-size: 0.8rem;
      margin-top: 0.6rem;
      letter-spacing: 0.04em;
    }

    &[aria-current='page'] {
      color: ${t.orange};
    }
  }

  .mail {
    font-weight: 600;
    text-decoration: underline;
    text-underline-offset: 4px;
  }
`;

const Foot = styled.footer`
  position: relative;
  z-index: 2;
  margin-top: -2.5rem;
  padding-top: clamp(5rem, 9vw, 8rem);
  border-radius: clamp(1.5rem, 3vw, 2.75rem) clamp(1.5rem, 3vw, 2.75rem) 0 0;
  background: ${t.cobalt};
  color: #fff;
  overflow: hidden;

  .top {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    gap: 2rem;
  }

  h2 {
    ${poster};
    font-size: clamp(3.4rem, 10vw, 10rem);
  }

  h2 em {
    color: ${t.orange};
  }

  .badge {
    flex-shrink: 0;
    color: #fff;
  }

  .row {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: center;
    gap: 1.5rem;
    margin-top: 2.5rem;
    padding-block: 2rem;
    border-block: 1px solid rgba(255, 255, 255, 0.3);

    p {
      max-width: 36rem;
      font-size: 1.1rem;
    }
  }

  .grid {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 2rem;
    padding-block: 3rem;

    h3 {
      font-size: 0.8rem;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      opacity: 0.75;
      margin-bottom: 0.9rem;
    }

    ul {
      list-style: none;
    }

    a {
      display: inline-flex;
      min-height: 36px;
      align-items: center;
      font-weight: 500;
      overflow-wrap: anywhere;

      &:hover {
        text-decoration: underline;
        text-underline-offset: 4px;
      }
    }

    .office {
      display: flex;
      justify-content: space-between;
      max-width: 12rem;
      min-height: 36px;
      align-items: center;

      time {
        font-variant-numeric: tabular-nums;
        opacity: 0.8;
      }
    }
  }

  .word {
    ${poster};
    font-size: 20.4vw;
    line-height: 0.8;
    text-align: center;
    white-space: nowrap;
    color: ${t.orange};
    margin-bottom: -0.04em;
  }

  .bottom {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: center;
    gap: 1rem;
    padding-block: 1.5rem;
    font-size: 0.88rem;
  }

  @media (max-width: 860px) {
    .grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    .badge {
      display: none !important;
    }
  }
`;
