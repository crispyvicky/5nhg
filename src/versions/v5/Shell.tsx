'use client';

import Link from 'next/link';
import { useRef, type ReactNode } from 'react';
import styled from 'styled-components';
import Logo from '@/components/Brand/Logo';
import { company } from '@/brand/tokens';
import { contactNav, footer, nav, offices } from '@/content/site';
import PageCurtain from '@/motion/PageCurtain';
import SmoothScroll, { useLenis } from '@/motion/SmoothScroll';
import { LocalTime, useMenu, useVersionLinks } from '../shared';
import Molecule from './Molecule';
import { Arrow, Btn, grotesk, mono, t, V5Global, Wrap } from './ui';

export default function Shell({ children }: { children: ReactNode }) {
  return (
    <>
      <V5Global />
      <SmoothScroll lerp={0.085} anchorOffset={110} />
      <PageCurtain color={t.lilac} />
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
  const { href, isActive } = useVersionLinks('v5');
  const menu = useMenu();
  const bar = useRef<HTMLElement>(null);

  useLenis((l) => {
    const el = bar.current;
    if (!el) return;
    const hide = l.direction === 1 && l.scroll > 240 && !menu.open;
    if (l.direction !== 0) el.dataset.hidden = String(hide);
    el.dataset.scrolled = String(l.scroll > 40);
  });

  return (
    <>
      <Bar ref={bar}>
        <div className="inner">
          <Link href={href()} aria-label="NHG Pharma home" className="logo">
            <Logo tone="ink" size={26} />
          </Link>
          <p className="status">
            <span className="live" aria-hidden="true" />
            Sourcing desk open
            <span className="sep" aria-hidden="true">
              ·
            </span>
            <span className="sr-only">Dubai time </span>
            <LocalTime tz="Asia/Dubai" />
          </p>
          <nav aria-label="Main" className="nav">
            <ul>
              {nav.map((item) => (
                <li key={item.path}>
                  <Link href={href(item.path)} aria-current={isActive(item.path) ? 'page' : undefined}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <Btn href={href(contactNav.path)} className="cta">
            Enquire <Arrow />
          </Btn>
          <button
            ref={menu.toggleRef}
            type="button"
            className="menu"
            aria-expanded={menu.open}
            aria-controls="v5-menu"
            onClick={menu.toggle}
          >
            <span className="sr-only">{menu.open ? 'Close menu' : 'Open menu'}</span>
            <span className="bars" aria-hidden="true" data-open={menu.open}>
              <i />
              <i />
            </span>
          </button>
        </div>
      </Bar>
      <Sheet id="v5-menu" ref={menu.panelRef} hidden={!menu.open}>
        <nav aria-label="Mobile">
          <ul>
            {[...nav, contactNav].map((item) => (
              <li key={item.path}>
                <Link href={href(item.path)} aria-current={isActive(item.path) ? 'page' : undefined}>
                  {item.label}
                  <Arrow />
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <Molecule className="mol" />
        <a href={`mailto:${company.email}`} className="mail">
          {company.email}
        </a>
      </Sheet>
    </>
  );
}

function Footer() {
  const { href } = useVersionLinks('v5');
  return (
    <Foot>
      <Wrap>
        <div className="top">
          <div className="say">
            <p className="k">Say hello</p>
            <h2>
              Let’s talk <span>molecules.</span>
            </h2>
            <div className="actions">
              <Link href={href('contact')} className="big">
                {footer.ctaButton} <Arrow />
              </Link>
              <a href={`mailto:${company.email}`} className="mail">
                {company.email}
              </a>
            </div>
          </div>
          <div className="mascot">
            <Molecule eyes stroke={t.cream} />
            <p className="bubble" aria-hidden="true">
              psst — we’re watching your supply chain
            </p>
          </div>
        </div>
        <div className="cols">
          <div className="brand">
            <Logo tone="white" size={28} showTagline />
            <p>{footer.blurb}</p>
          </div>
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
            <h3>Offices</h3>
            <ul>
              {offices.map((o) => (
                <li key={o.city} className="office">
                  <span>{o.city}</span>
                  <LocalTime tz={o.tz} />
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="bottom">
          <p>{footer.copyright}</p>
          <a href={company.linkedin} target="_blank" rel="noreferrer">
            LinkedIn<span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
      </Wrap>
    </Foot>
  );
}

const Bar = styled.header`
  position: fixed;
  inset: 0.75rem 0 auto;
  z-index: 100;
  padding-inline: clamp(0.5rem, 1.5vw, 1.25rem);
  transition: transform 0.6s ${t.ease};

  &[data-hidden='true']:not(:focus-within) {
    transform: translateY(-140%);
  }

  .inner {
    display: flex;
    align-items: center;
    gap: 1rem;
    max-width: 92rem;
    margin-inline: auto;
    padding: 0.45rem 0.45rem 0.45rem 1.25rem;
    border-radius: 999px;
    background: rgba(246, 243, 238, 0.72);
    backdrop-filter: blur(18px) saturate(160%);
    -webkit-backdrop-filter: blur(18px) saturate(160%);
    box-shadow: inset 0 0 0 1px ${t.line};
    transition: background 0.4s, box-shadow 0.4s;
  }

  &[data-scrolled='true'] .inner {
    background: rgba(255, 255, 255, 0.86);
    box-shadow: inset 0 0 0 1px ${t.line}, 0 12px 40px -20px rgba(15, 15, 18, 0.35);
  }

  .logo {
    display: inline-flex;
    align-items: center;
    min-height: 44px;
  }

  .status {
    ${mono};
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.45rem 0.8rem;
    border-radius: 999px;
    background: ${t.mintSoft};
    font-size: 0.68rem;
    white-space: nowrap;
  }

  .live {
    position: relative;
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: ${t.forest};

    &::after {
      content: '';
      position: absolute;
      inset: -4px;
      border-radius: 50%;
      border: 1.5px solid ${t.forest};
      animation: v5ping 2s ease-out infinite;
    }
  }

  @keyframes v5ping {
    from {
      opacity: 0.9;
      transform: scale(0.6);
    }
    to {
      opacity: 0;
      transform: scale(1.8);
    }
  }

  .sep {
    opacity: 0.5;
  }

  .nav {
    margin-left: auto;

    ul {
      display: flex;
      list-style: none;
    }

    a {
      display: inline-flex;
      align-items: center;
      min-height: 44px;
      padding: 0 0.95rem;
      border-radius: 999px;
      font-weight: 500;
      transition: background 0.3s;

      &:hover {
        background: ${t.lilacSoft};
      }

      &[aria-current='page'] {
        background: ${t.lilac};
      }
    }
  }

  .cta {
    min-height: 46px;
  }

  .menu {
    display: none;
    width: 46px;
    height: 46px;
    border-radius: 50%;
    background: ${t.ink};
    place-items: center;
  }

  .bars {
    display: grid;
    gap: 5px;

    i {
      display: block;
      width: 18px;
      height: 2px;
      border-radius: 2px;
      background: ${t.cream};
      transition: transform 0.4s ${t.ease};
    }

    &[data-open='true'] i:first-child {
      transform: translateY(3.5px) rotate(45deg);
    }

    &[data-open='true'] i:last-child {
      transform: translateY(-3.5px) rotate(-45deg);
    }
  }

  @media (max-width: 1100px) {
    .status {
      display: none;
    }
  }

  @media (max-width: 860px) {
    .nav,
    .cta {
      display: none;
    }

    .menu {
      display: grid;
      margin-left: auto;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    &[data-hidden='true'] {
      transform: none;
    }

    .live::after {
      animation: none;
    }
  }
`;

const Sheet = styled.div`
  position: fixed;
  inset: 0;
  z-index: 99;
  display: flex;
  flex-direction: column;
  padding: 6.5rem 1.25rem 2rem;
  background: ${t.lilac};
  overflow-y: auto;

  &[hidden] {
    display: none;
  }

  ul {
    list-style: none;
  }

  nav a {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0.7rem 0;
    border-bottom: 1.5px solid rgba(15, 15, 18, 0.2);
    ${grotesk};
    font-size: clamp(2.6rem, 11vw, 3.6rem);

    &[aria-current='page'] {
      color: ${t.violet};
    }
  }

  .mol {
    width: 150px;
    margin: 2rem 0 1rem auto;
  }

  .mail {
    margin-top: auto;
    font-weight: 600;
    text-decoration: underline;
    text-underline-offset: 4px;
  }
`;

const Foot = styled.footer`
  margin: clamp(0.5rem, 1.2vw, 1rem);
  border-radius: clamp(28px, 4vw, 48px);
  background: ${t.ink};
  color: ${t.cream};
  padding-block: clamp(4rem, 8vw, 6.5rem) 1.5rem;
  overflow: hidden;

  .top {
    display: grid;
    grid-template-columns: minmax(0, 1.4fr) minmax(0, 0.6fr);
    gap: 2rem;
    align-items: center;
    padding-bottom: clamp(3rem, 6vw, 5rem);
    border-bottom: 1px solid rgba(246, 243, 238, 0.14);
  }

  .k {
    ${mono};
    color: ${t.mint};
    margin-bottom: 1.25rem;
  }

  h2 {
    ${grotesk};
    font-size: clamp(3.4rem, 10vw, 10rem);

    span {
      color: ${t.lilac};
    }
  }

  .actions {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 1rem 1.75rem;
    margin-top: 2rem;
  }

  .big {
    display: inline-flex;
    align-items: center;
    gap: 0.6rem;
    min-height: 56px;
    padding: 0 1.75rem;
    border-radius: 999px;
    background: ${t.orange};
    color: ${t.ink};
    font-weight: 700;
    transition: background 0.3s;

    &:hover {
      background: ${t.mint};
    }
  }

  .mail {
    font-weight: 600;
    text-decoration: underline;
    text-underline-offset: 4px;

    &:hover {
      color: ${t.mint};
    }
  }

  .mascot {
    position: relative;
    justify-self: center;
    width: min(100%, 22rem);

    svg {
      width: 100%;
      height: auto;
      overflow: visible;
    }
  }

  .bubble {
    position: absolute;
    top: -0.5rem;
    right: -0.5rem;
    max-width: 11rem;
    padding: 0.6rem 0.85rem;
    border-radius: 18px 18px 4px 18px;
    background: ${t.cream};
    color: ${t.ink};
    font-size: 0.8rem;
    font-weight: 600;
    line-height: 1.3;
  }

  .cols {
    display: grid;
    grid-template-columns: minmax(0, 1.4fr) repeat(3, minmax(0, 1fr));
    gap: 2rem;
    padding-block: 3rem;
  }

  .brand p {
    margin-top: 1.25rem;
    max-width: 22rem;
    opacity: 0.7;
    font-size: 0.95rem;
  }

  h3 {
    ${mono};
    color: ${t.mint};
    font-weight: 500;
    margin-bottom: 0.9rem;
  }

  ul {
    list-style: none;
  }

  .cols a {
    display: inline-flex;
    align-items: center;
    min-height: 36px;
    transition: color 0.3s;

    &:hover {
      color: ${t.lilac};
    }
  }

  .office {
    display: flex;
    justify-content: space-between;
    align-items: center;
    max-width: 12rem;
    min-height: 36px;

    time {
      ${mono};
      color: ${t.lilac};
    }
  }

  .bottom {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    gap: 1rem;
    padding-top: 1.5rem;
    border-top: 1px solid rgba(246, 243, 238, 0.14);
    font-size: 0.85rem;
    opacity: 0.75;

    a {
      display: inline-flex;
      min-height: 36px;
      align-items: center;

      &:hover {
        color: ${t.mint};
      }
    }
  }

  @media (max-width: 860px) {
    .top {
      grid-template-columns: minmax(0, 1fr);
    }

    .mascot {
      width: 14rem;
    }

    .cols {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    .brand {
      grid-column: 1 / -1;
    }
  }
`;
