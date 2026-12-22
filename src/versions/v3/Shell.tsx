'use client';

import Link from 'next/link';
import { type ReactNode } from 'react';
import styled from 'styled-components';
import Logo from '@/components/Brand/Logo';
import { company } from '@/brand/tokens';
import { contactNav, footer, nav, offices } from '@/content/site';
import PageCurtain from '@/motion/PageCurtain';
import SmoothScroll from '@/motion/SmoothScroll';
import { LocalTime, useMenu, useVersionLinks } from '../shared';
import { Arrow, Btn, check, mono, t, tech, V3Global, Wrap } from './ui';

export default function Shell({ children }: { children: ReactNode }) {
  return (
    <>
      <V3Global />
      <SmoothScroll duration={1.4} easing="expo" anchorOffset={120} />
      <PageCurtain color={t.carbon} style="iris" />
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
  const { href, isActive } = useVersionLinks('v3');
  const menu = useMenu();

  return (
    <>
      <Bar>
        <Link href={href()} aria-label="NHG Pharma home" className="logo">
          <Logo tone="white" size={24} />
        </Link>
        <Nav aria-label="Main">
          <ul>
            {nav.map((item) => (
              <li key={item.path}>
                <Link href={href(item.path)} aria-current={isActive(item.path) ? 'page' : undefined}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </Nav>
        <Btn href={href(contactNav.path)} className="cta">
          Enquire <Arrow />
        </Btn>
        <MenuBtn
          ref={menu.toggleRef}
          type="button"
          aria-expanded={menu.open}
          aria-controls="v3-menu"
          onClick={menu.toggle}
        >
          <span className="sr-only">{menu.open ? 'Close menu' : 'Open menu'}</span>
          <span aria-hidden="true">{menu.open ? 'Close' : 'Menu'}</span>
        </MenuBtn>
      </Bar>
      <Sheet id="v3-menu" ref={menu.panelRef} hidden={!menu.open}>
        <nav aria-label="Mobile">
          <ul>
            {[...nav, contactNav].map((item, i) => (
              <li key={item.path}>
                <Link href={href(item.path)} aria-current={isActive(item.path) ? 'page' : undefined}>
                  <span className="n" aria-hidden="true">
                    0{i + 1}
                  </span>
                  {item.label}
                  <Arrow />
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <a href={`mailto:${company.email}`}>{company.email}</a>
      </Sheet>
    </>
  );
}

function Footer() {
  const { href } = useVersionLinks('v3');
  return (
    <Foot>
      <Wrap>
        <div className="cta">
          <div>
            <p className="k">Next step</p>
            <h2>
              Specify it. <span>We source it.</span>
            </h2>
          </div>
          <Btn href={href('contact')}>
            {footer.ctaButton} <Arrow />
          </Btn>
        </div>
        <div className="grid">
          <div className="cell brand">
            <Logo tone="white" size={28} showTagline />
            <p>{footer.blurb}</p>
          </div>
          <nav aria-label="Portfolio" className="cell">
            <h3>Portfolio</h3>
            <ul>
              {footer.portfolio.map((l) => (
                <li key={l.label}>
                  <Link href={href(l.path)}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Company" className="cell">
            <h3>Company</h3>
            <ul>
              {[...nav, contactNav].map((l) => (
                <li key={l.path}>
                  <Link href={href(l.path)}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="cell">
            <h3>Hub time</h3>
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
      <div className="flag" aria-hidden="true" />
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
  height: 60px;
  padding: 0 clamp(1rem, 2.5vw, 2rem);
  background: rgba(11, 12, 14, 0.78);
  backdrop-filter: blur(18px) saturate(140%);
  -webkit-backdrop-filter: blur(18px) saturate(140%);
  border-bottom: 1px solid ${t.line};

  .logo {
    display: inline-flex;
    align-items: center;
    min-height: 44px;
  }

  .cta {
    min-height: 40px;
    padding: 0 1rem;
  }

  @media (max-width: 860px) {
    .cta {
      display: none;
    }
  }
`;

const Nav = styled.nav`
  margin-left: auto;

  ul {
    display: flex;
    gap: 0.25rem;
    list-style: none;
  }

  a {
    display: inline-flex;
    align-items: center;
    min-height: 44px;
    padding: 0 0.9rem;
    font-size: 0.85rem;
    font-weight: 500;
    color: ${t.muted};
    transition: color 0.3s;

    &:hover,
    &[aria-current='page'] {
      color: ${t.white};
    }

    &[aria-current='page'] {
      box-shadow: inset 0 -2px 0 ${t.orange};
    }
  }

  @media (max-width: 860px) {
    display: none;
  }
`;

const MenuBtn = styled.button`
  display: none;
  margin-left: auto;
  min-height: 44px;
  padding: 0 1rem;
  ${mono};
  font-size: 0.8rem;
  box-shadow: inset 0 0 0 1px ${t.lineStrong};

  @media (max-width: 860px) {
    display: inline-flex;
    align-items: center;
  }
`;

const Sheet = styled.div`
  position: fixed;
  inset: 60px 0 0;
  z-index: 99;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 1.5rem 1rem 2.5rem;
  background: ${t.carbon};
  overflow-y: auto;

  &[hidden] {
    display: none;
  }

  ul {
    list-style: none;
    border-top: 1px solid ${t.line};
  }

  nav a {
    display: flex;
    align-items: center;
    gap: 1rem;
    padding: 1.1rem 0;
    border-bottom: 1px solid ${t.line};
    ${tech};
    font-weight: 700;
    font-size: 2.4rem;

    svg {
      margin-left: auto;
      width: 18px;
      height: 18px;
    }

    &[aria-current='page'] {
      color: ${t.orange};
    }
  }

  .n {
    ${mono};
    color: ${t.muted};
  }

  > a {
    ${mono};
    color: ${t.orange};
  }
`;

const Foot = styled.footer`
  position: relative;
  border-top: 1px solid ${t.line};
  background: ${t.carbon};
  padding-top: clamp(4rem, 8vw, 7rem);

  .cta {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: flex-end;
    gap: 2rem;
    padding-bottom: clamp(3rem, 6vw, 5rem);
  }

  .k {
    ${mono};
    color: ${t.orange};
    margin-bottom: 1rem;
  }

  h2 {
    ${tech};
    font-weight: 700;
    font-size: clamp(2.8rem, 7vw, 7rem);
    line-height: 0.9;

    span {
      display: block;
      color: ${t.titanium};
      font-weight: 300;
    }
  }

  .grid {
    display: grid;
    grid-template-columns: minmax(0, 1.5fr) repeat(3, minmax(0, 1fr));
    border: 1px solid ${t.line};
  }

  .cell {
    padding: 2rem 1.5rem;
    border-right: 1px solid ${t.line};
  }

  .cell:last-child {
    border-right: 0;
  }

  .brand p {
    margin-top: 1.25rem;
    color: ${t.muted};
    max-width: 22rem;
    font-size: 0.95rem;
  }

  h3 {
    ${mono};
    color: ${t.muted};
    margin-bottom: 1rem;
    font-weight: 500;
  }

  ul {
    list-style: none;
  }

  .cell a {
    display: inline-flex;
    align-items: center;
    min-height: 36px;
    font-size: 0.95rem;
    transition: color 0.3s;

    &:hover {
      color: ${t.orange};
    }
  }

  .office {
    display: flex;
    justify-content: space-between;
    max-width: 12rem;
    min-height: 36px;
    align-items: center;

    time {
      ${mono};
      color: ${t.orange};
    }
  }

  .bottom {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    gap: 1rem;
    padding-block: 1.5rem;
    ${mono};
    color: ${t.muted};

    p:last-child {
      display: flex;
      gap: 1.5rem;
    }

    a {
      display: inline-flex;
      align-items: center;
      min-height: 36px;

      &:hover {
        color: ${t.white};
      }
    }
  }

  .flag {
    height: 40px;
    ${check(10, 'rgba(200, 204, 209, 0.14)')};
    border-top: 1px solid ${t.line};
  }

  @media (max-width: 860px) {
    .grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    .cell {
      border-bottom: 1px solid ${t.line};
    }

    .brand {
      grid-column: 1 / -1;
      border-right: 0;
    }

    .cell:nth-child(3) {
      border-right: 0;
    }
  }
`;
