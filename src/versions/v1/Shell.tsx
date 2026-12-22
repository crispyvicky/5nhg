'use client';

import Link from 'next/link';
import { useRef, type ReactNode } from 'react';
import styled from 'styled-components';
import Logo from '@/components/Brand/Logo';
import { company } from '@/brand/tokens';
import { contactNav, footer, nav, offices } from '@/content/site';
import Cursor from '@/motion/Cursor';
import { gsap, reducedMotion, ScrollTrigger, useGSAP } from '@/motion/gsap';
import PageCurtain from '@/motion/PageCurtain';
import SmoothScroll from '@/motion/SmoothScroll';
import { LocalTime, useMenu, useVersionLinks } from '../shared';
import { Arrow, Btn, cond, Serif, t, V1Global, Wrap } from './ui';

export default function Shell({ children }: { children: ReactNode }) {
  return (
    <>
      <V1Global />
      <SmoothScroll lerp={0.07} wheelMultiplier={0.9} />
      <PageCurtain color={t.ink} />
      <Cursor variant="ring" color={t.accent} />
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
  const { href, isActive } = useVersionLinks('v1');
  const menu = useMenu();
  const bar = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = bar.current;
      if (!el) return;
      gsap.from(el.querySelectorAll('[data-in]'), { y: -24, opacity: 0, stagger: 0.06, duration: 1.2, delay: 0.2 });
      if (reducedMotion()) return;
      const show = gsap.quickTo(el, 'yPercent', { duration: 0.7, ease: 'expo.out' });
      ScrollTrigger.create({
        start: 0,
        end: 'max',
        onUpdate: (self) => {
          el.dataset.scrolled = self.scroll() > 40 ? 'true' : 'false';
          show(self.direction === 1 && self.scroll() > 500 ? -110 : 0);
        },
      });
    },
    { scope: bar }
  );

  return (
    <>
      <Bar ref={bar} data-scrolled="false">
        <Link href={href()} aria-label="NHG Pharma home" className="logo" data-in>
          <Logo tone="espresso" size={28} />
        </Link>
        <Nav aria-label="Main" data-in>
          <ul>
            {nav.map((item, i) => (
              <li key={item.path}>
                <Link href={href(item.path)} aria-current={isActive(item.path) ? 'page' : undefined}>
                  <sup aria-hidden="true">0{i + 1}</sup>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </Nav>
        <p className="clock" data-in>
          <span>DXB</span> <LocalTime tz="Asia/Dubai" />
        </p>
        <Btn href={href(contactNav.path)} className="cta" data-in>
          Enquire
          <span className="dot">
            <Arrow />
          </span>
        </Btn>
        <MenuBtn
          ref={menu.toggleRef}
          type="button"
          aria-expanded={menu.open}
          aria-controls="v1-menu"
          onClick={menu.toggle}
          data-open={menu.open}
          data-in
        >
          <span className="sr-only">{menu.open ? 'Close menu' : 'Open menu'}</span>
          <span aria-hidden="true" className="word">
            {menu.open ? 'Close' : 'Menu'}
          </span>
        </MenuBtn>
      </Bar>
      <Sheet id="v1-menu" ref={menu.panelRef} data-open={menu.open} hidden={!menu.open}>
        <nav aria-label="Mobile">
          <ul>
            {[...nav, contactNav].map((item, i) => (
              <li key={item.path}>
                <Link href={href(item.path)} aria-current={isActive(item.path) ? 'page' : undefined}>
                  <span className="n" aria-hidden="true">
                    0{i + 1}
                  </span>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="foot">
          <a href={`mailto:${company.email}`}>{company.email}</a>
          <ul>
            {offices.map((o) => (
              <li key={o.city}>
                {o.city} <LocalTime tz={o.tz} />
              </li>
            ))}
          </ul>
        </div>
      </Sheet>
    </>
  );
}

function Footer() {
  const { href } = useVersionLinks('v1');
  const word = useRef<HTMLParagraphElement>(null);

  useGSAP(
    () => {
      if (!word.current || reducedMotion()) return;
      gsap.from(word.current.querySelectorAll('span'), {
        yPercent: 100,
        stagger: 0.04,
        ease: 'none',
        scrollTrigger: { trigger: word.current, start: 'top bottom', end: 'bottom bottom', scrub: 0.6 },
      });
    },
    { scope: word }
  );

  return (
    <Foot>
      <Wrap>
        <div className="cta">
          <h2>
            Let’s build your <Serif>supply relationship.</Serif>
          </h2>
          <div className="side">
            <p>{footer.ctaBody}</p>
            <Btn href={href('contact')}>
              {footer.ctaButton}
              <span className="dot">
                <Arrow />
              </span>
            </Btn>
          </div>
        </div>
        <div className="grid">
          <div className="brand">
            <Logo tone="white" size={30} showTagline />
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
            <h3>Local time</h3>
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
          <p>
            <a href={`mailto:${company.email}`}>{company.email}</a>
            <a href={company.linkedin} target="_blank" rel="noreferrer">
              LinkedIn<span className="sr-only"> (opens in a new tab)</span>
            </a>
          </p>
        </div>
      </Wrap>
      <p className="word" ref={word} aria-hidden="true">
        {'NHG PHARMA'.split('').map((c, i) => (
          <span key={i}>{c === ' ' ? '\u00A0' : c}</span>
        ))}
      </p>
    </Foot>
  );
}

const Bar = styled.header`
  position: fixed;
  inset: 0 0 auto;
  z-index: 100;
  display: flex;
  align-items: center;
  gap: 1.5rem;
  height: 76px;
  padding: 0 clamp(1rem, 3vw, 2.5rem);
  transition: background 0.5s ${t.ease}, box-shadow 0.5s ${t.ease};

  &[data-scrolled='true'] {
    background: rgba(233, 227, 216, 0.82);
    backdrop-filter: blur(18px);
    -webkit-backdrop-filter: blur(18px);
    box-shadow: inset 0 -1px 0 ${t.line};
  }

  .logo {
    display: inline-flex;
    align-items: center;
    min-height: 44px;
  }

  .clock {
    margin-left: auto;
    font-family: var(--font-mono), monospace;
    font-size: 0.78rem;
    color: ${t.muted};

    span {
      color: ${t.ink};
    }
  }

  .cta {
    min-height: 48px;
  }

  .cta .dot {
    width: 36px;
    height: 36px;
  }

  @media (max-width: 960px) {
    .clock,
    .cta {
      display: none;
    }
  }
`;

const Nav = styled.nav`
  margin-left: clamp(1rem, 5vw, 6rem);

  ul {
    display: flex;
    gap: clamp(0.5rem, 2vw, 2rem);
    list-style: none;
  }

  a {
    position: relative;
    display: inline-flex;
    align-items: center;
    min-height: 44px;
    font-weight: 500;
    font-size: 0.95rem;

    sup {
      font-family: var(--font-mono), monospace;
      font-size: 0.62rem;
      margin-right: 0.3rem;
      color: ${t.muted};
      align-self: flex-start;
      margin-top: 0.75rem;
    }

    &::after {
      content: '';
      position: absolute;
      left: 0;
      right: 0;
      bottom: 8px;
      height: 1px;
      background: currentColor;
      transform: scaleX(0);
      transform-origin: right;
      transition: transform 0.6s ${t.ease};
    }

    &:hover::after,
    &[aria-current='page']::after {
      transform: scaleX(1);
      transform-origin: left;
    }
  }

  @media (max-width: 960px) {
    display: none;
  }
`;

const MenuBtn = styled.button`
  display: none;
  margin-left: auto;
  min-width: 88px;
  min-height: 44px;
  padding: 0 1.25rem;
  border-radius: 999px;
  background: ${t.ink};
  color: ${t.paper};
  font-weight: 600;

  &[data-open='true'] {
    background: ${t.accent};
    color: ${t.ink};
  }

  @media (max-width: 960px) {
    display: inline-flex;
    align-items: center;
    justify-content: center;
  }
`;

const Sheet = styled.div`
  position: fixed;
  inset: 0;
  z-index: 99;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 2rem;
  padding: 6.5rem clamp(1rem, 5vw, 2.5rem) 2.5rem;
  background: ${t.ink};
  color: ${t.paper};
  overflow-y: auto;

  &[hidden] {
    display: none;
  }

  ul {
    list-style: none;
  }

  nav a {
    display: flex;
    align-items: baseline;
    gap: 1rem;
    padding: 0.35rem 0;
    border-bottom: 1px solid rgba(243, 239, 231, 0.14);
    ${cond};
    font-weight: 700;
    font-size: clamp(3rem, 15vw, 5.5rem);
    line-height: 0.95;

    .n {
      font-family: var(--font-mono), monospace;
      font-size: 0.8rem;
      color: ${t.accent};
    }

    &[aria-current='page'] {
      color: ${t.accent};
    }
  }

  .foot {
    display: grid;
    gap: 1rem;
    font-size: 0.95rem;

    > a {
      font-weight: 600;
      color: ${t.accent};
    }

    li {
      display: flex;
      justify-content: space-between;
      padding: 0.35rem 0;
      color: rgba(243, 239, 231, 0.75);

      time {
        font-family: var(--font-mono), monospace;
      }
    }
  }
`;

const Foot = styled.footer`
  position: relative;
  background: ${t.ink};
  color: ${t.paper};
  padding-top: clamp(5rem, 10vw, 9rem);
  overflow: hidden;

  .cta {
    display: grid;
    grid-template-columns: minmax(0, 1.4fr) minmax(0, 1fr);
    gap: 2.5rem;
    align-items: end;
    padding-bottom: clamp(3.5rem, 7vw, 6rem);
    border-bottom: 1px solid rgba(243, 239, 231, 0.16);

    h2 {
      ${cond};
      font-weight: 700;
      font-size: clamp(3rem, 8vw, 8rem);
      line-height: 0.86;
    }

    h2 em {
      color: ${t.accent};
      display: block;
      font-size: 0.82em;
      line-height: 1.05;
    }

    .side {
      display: grid;
      gap: 1.75rem;
      justify-items: start;

      p {
        color: rgba(243, 239, 231, 0.72);
        max-width: 28rem;
      }
    }
  }

  .grid {
    display: grid;
    grid-template-columns: minmax(0, 1.5fr) repeat(3, minmax(0, 1fr));
    gap: 2.5rem;
    padding-block: 3.5rem;

    .brand p {
      margin-top: 1.25rem;
      max-width: 22rem;
      color: rgba(243, 239, 231, 0.65);
    }

    h3 {
      font-family: var(--font-mono), monospace;
      font-size: 0.75rem;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      font-weight: 500;
      color: ${t.accent};
      margin-bottom: 1rem;
    }

    ul {
      list-style: none;
    }

    a {
      display: inline-flex;
      align-items: center;
      min-height: 36px;
      transition: color 0.3s;

      &:hover {
        color: ${t.accent};
      }
    }

    .office {
      display: flex;
      justify-content: space-between;
      max-width: 12rem;
      min-height: 36px;
      align-items: center;

      time {
        font-family: var(--font-mono), monospace;
        font-size: 0.85rem;
        color: rgba(243, 239, 231, 0.65);
      }
    }
  }

  .bottom {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    gap: 1rem;
    padding-block: 1.75rem;
    border-top: 1px solid rgba(243, 239, 231, 0.16);
    font-size: 0.88rem;
    color: rgba(243, 239, 231, 0.65);

    p:last-child {
      display: flex;
      gap: 1.5rem;
    }

    a {
      display: inline-flex;
      align-items: center;
      min-height: 36px;

      &:hover {
        color: ${t.accent};
      }
    }
  }

  .word {
    display: flex;
    justify-content: center;
    overflow: hidden;
    ${cond};
    font-weight: 800;
    font-size: 19.6vw;
    line-height: 0.78;
    color: ${t.accent};
    white-space: nowrap;
    margin-top: 1rem;
    padding-top: 0.04em;

    span {
      display: inline-block;
    }
  }

  @media (max-width: 860px) {
    .cta,
    .grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    .cta > *,
    .grid .brand {
      grid-column: 1 / -1;
    }
  }
`;
