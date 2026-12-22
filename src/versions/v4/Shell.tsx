'use client';

import Link from 'next/link';
import { useRef, type ReactNode } from 'react';
import styled from 'styled-components';
import Logo from '@/components/Brand/Logo';
import { company } from '@/brand/tokens';
import { contactNav, footer, nav, offices } from '@/content/site';
import Cursor from '@/motion/Cursor';
import { gsap, reducedMotion, useGSAP } from '@/motion/gsap';
import Marquee from '@/motion/Marquee';
import PageCurtain from '@/motion/PageCurtain';
import SmoothScroll from '@/motion/SmoothScroll';
import { LocalTime, useMenu, useVersionLinks } from '../shared';
import { Block, grotesk, Hi, italic, Star, t, Tag, V4Global, Wrap } from './ui';

export default function Shell({ children }: { children: ReactNode }) {
  return (
    <>
      <V4Global />
      <SmoothScroll lerp={0.12} />
      <PageCurtain color="#F05A22" style="blocks" />
      <Cursor variant="block" color="#F05A22" />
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
  const { href, isActive } = useVersionLinks('v4');
  const menu = useMenu();
  const overlay = useRef<HTMLDivElement | null>(null);

  useGSAP(
    () => {
      if (!menu.open || !overlay.current || reducedMotion()) return;
      gsap.from(overlay.current.querySelectorAll('[data-row]'), {
        xPercent: -105,
        duration: 0.5,
        stagger: 0.05,
        ease: 'steps(5)',
      });
    },
    { dependencies: [menu.open] }
  );

  return (
    <>
      <Bar>
        <Link href={href()} className="logo" aria-label="NHG Pharma home">
          <Logo tone="ink" size={28} />
        </Link>
        <nav aria-label="Main" className="links">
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
        <Tag className="clock">
          DXB <LocalTime tz="Asia/Dubai" />
        </Tag>
        <button
          ref={menu.toggleRef}
          type="button"
          className="menu"
          aria-expanded={menu.open}
          aria-controls="v4-menu"
          onClick={menu.toggle}
        >
          {menu.open ? 'Close ✕' : 'Menu ✳'}
        </button>
      </Bar>
      <Overlay
        id="v4-menu"
        ref={(n) => {
          overlay.current = n;
          menu.panelRef.current = n;
        }}
        hidden={!menu.open}
      >
        <nav aria-label="Menu">
          <ol>
            {[{ label: 'Home', path: '' }, ...nav, contactNav].map((item, i) => (
              <li key={item.label} data-row>
                <Link href={href(item.path)} aria-current={(item.path ? isActive(item.path) : false) ? 'page' : undefined}>
                  <span aria-hidden="true">({i + 1})</span>
                  {item.label}
                </Link>
              </li>
            ))}
          </ol>
        </nav>
        <p className="mail">
          <a href={`mailto:${company.email}`}>{company.email}</a>
        </p>
      </Overlay>
    </>
  );
}

function Footer() {
  const { href } = useVersionLinks('v4');
  return (
    <Foot>
      <Marquee duration={22} reverse className="mq" label={footer.marquee.join(', ')}>
        {footer.marquee.map((w) => (
          <span key={w} className="mq-i">
            {w} <Star size={36} />
          </span>
        ))}
      </Marquee>
      <Wrap>
        <div className="cta">
          <h2>
            Let’s build your <Hi>supply</Hi> relationship.
          </h2>
          <div className="side">
            <p>{footer.ctaBody}</p>
            <Block href={href('contact')}>{footer.ctaButton} →</Block>
          </div>
        </div>
        <div className="grid">
          <div className="cell">
            <Tag as="h3">(A) Portfolio</Tag>
            <ul>
              {footer.portfolio.map((l) => (
                <li key={l.label}>
                  <Link href={href(l.path)}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="cell">
            <Tag as="h3">(B) Index</Tag>
            <ul>
              {[...nav, contactNav].map((l) => (
                <li key={l.path}>
                  <Link href={href(l.path)}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="cell">
            <Tag as="h3">(C) Offices</Tag>
            <ul>
              {offices.map((o) => (
                <li key={o.city} className="office">
                  {o.city} <LocalTime tz={o.tz} />
                </li>
              ))}
            </ul>
          </div>
          <div className="cell">
            <Tag as="h3">(D) Contact</Tag>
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
      <p className="giant" aria-hidden="true">
        NHG PHARMA
      </p>
      <Wrap className="bottom">
        <Tag>{footer.copyright}</Tag>
        <Tag>{footer.strap}</Tag>
      </Wrap>
    </Foot>
  );
}

const Bar = styled.header`
  position: fixed;
  inset: 0 0 auto;
  z-index: 200;
  display: flex;
  align-items: stretch;
  height: 64px;
  background: ${t.bg};
  border-bottom: ${t.border};

  > * {
    display: flex;
    align-items: center;
    padding-inline: clamp(0.9rem, 2vw, 1.5rem);
  }

  .logo {
    border-right: ${t.border};
  }

  .links {
    flex: 1;
    padding: 0;

    ul {
      display: flex;
      list-style: none;
      height: 100%;
    }

    li {
      height: 100%;
    }

    a {
      display: flex;
      align-items: center;
      height: 100%;
      padding-inline: 1.25rem;
      border-right: ${t.thin};
      font-family: var(--font-display), sans-serif;
      font-weight: 700;
      font-stretch: 115%;
      text-transform: uppercase;
      font-size: 0.85rem;
      transition: background 0.1s;

      &:hover,
      &[aria-current='page'] {
        background: ${t.accent};
      }
    }
  }

  .clock {
    border-left: ${t.border};
    gap: 0.4rem;
  }

  .menu {
    border-left: ${t.border};
    min-width: 130px;
    justify-content: center;
    background: #111;
    color: ${t.bg};
    font-family: var(--font-display), sans-serif;
    font-weight: 800;
    font-stretch: 115%;
    text-transform: uppercase;
    font-size: 0.85rem;

    &:hover {
      background: ${t.accent};
      color: #111;
    }
  }

  @media (max-width: 900px) {
    .links,
    .clock {
      display: none;
    }

    .menu {
      margin-left: auto;
    }
  }
`;

const Overlay = styled.div`
  position: fixed;
  inset: 64px 0 0;
  z-index: 190;
  background: ${t.accent};
  overflow: auto;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding-bottom: 6rem;

  &[hidden] {
    display: none;
  }

  ol {
    list-style: none;
  }

  li {
    border-bottom: ${t.border};
    overflow: clip;
  }

  a {
    display: flex;
    align-items: flex-start;
    gap: 1rem;
    padding: 0.6rem clamp(1rem, 3vw, 2rem);
    ${grotesk};
    font-size: clamp(2.6rem, 9vw, 8rem);
    color: #111;

    span {
      font-family: var(--font-mono), monospace;
      font-size: 0.9rem;
      font-weight: 500;
      letter-spacing: 0;
      padding-top: 0.6em;
    }

    &:hover,
    &[aria-current='page'] {
      background: #111;
      color: ${t.accent};
    }
  }

  .mail {
    padding: 2rem clamp(1rem, 3vw, 2rem);

    a {
      ${italic};
      font-size: clamp(1.6rem, 4vw, 3rem);
      padding: 0;
      text-decoration: underline;
      text-decoration-thickness: 3px;

      &:hover {
        background: none;
        color: #111;
      }
    }
  }
`;

const Foot = styled.footer`
  margin-top: 0;
  background: ${t.bg};
  border-top: ${t.border};
  padding-bottom: 6.5rem;
  overflow: hidden;

  .mq {
    background: #111;
    color: ${t.bg};
    padding-block: 1rem;
    border-bottom: ${t.border};
  }

  .mq-i {
    display: inline-flex;
    align-items: center;
    gap: 1.5rem;
    padding-right: 1.5rem;
    ${grotesk};
    font-size: clamp(2.2rem, 5vw, 4.4rem);

    svg {
      color: ${t.accent};
    }
  }

  .cta {
    display: grid;
    grid-template-columns: 1.4fr 1fr;
    gap: 2rem;
    align-items: end;
    padding-block: clamp(4rem, 8vw, 7rem);

    h2 {
      ${grotesk};
      font-size: clamp(2.8rem, 7vw, 7.4rem);
    }

    .side {
      display: grid;
      gap: 1.5rem;
      justify-items: start;

      p {
        font-size: 1.1rem;
        max-width: 30rem;
      }
    }

    @media (max-width: 900px) {
      grid-template-columns: 1fr;
    }
  }

  .grid {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    border: ${t.border};

    .cell {
      padding: 1.5rem;

      & + .cell {
        border-left: ${t.border};
      }
    }

    h3 {
      display: block;
      margin-bottom: 1rem;
    }

    ul {
      list-style: none;
      display: grid;
      gap: 0.15rem;
    }

    a {
      display: inline-flex;
      min-height: 36px;
      align-items: center;
      font-weight: 600;
      overflow-wrap: anywhere;

      &:hover {
        background: ${t.accent};
      }
    }

    .office {
      display: flex;
      justify-content: space-between;
      min-height: 36px;
      align-items: center;
      font-weight: 600;

      time {
        font-family: var(--font-mono), monospace;
      }
    }

    @media (max-width: 900px) {
      grid-template-columns: repeat(2, minmax(0, 1fr));

      .cell:nth-child(3) {
        border-left: 0;
      }

      .cell:nth-child(n + 3) {
        border-top: ${t.border};
      }
    }
  }

  .giant {
    ${grotesk};
    font-size: clamp(3.5rem, 16.8vw, 20rem);
    text-align: center;
    white-space: nowrap;
    line-height: 0.78;
    margin-top: 3rem;
    padding-top: 0.1em;
    border-top: ${t.border};
    border-bottom: ${t.border};
  }

  .bottom {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    gap: 1rem;
    padding-top: 1.25rem;
  }
`;
