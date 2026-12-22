'use client';

import Link from 'next/link';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import styled from 'styled-components';
import Logo from '@/components/Brand/Logo';
import { company } from '@/brand/tokens';
import { footer, group, nav as siteNav, offices } from '@/content/site';
import PageCurtain from '@/motion/PageCurtain';
import SmoothScroll, { useLenis } from '@/motion/SmoothScroll';
import { LocalTime, useMenu, useVersionLinks } from '../shared';
import Search from './Search';
import { Arrow, Btn, glass, head, mono, t, V6Global, Wrap } from './ui';

export const nav = [
  { label: 'Capabilities', path: 'capabilities', match: 'capabilities' },
  { label: 'Molecule Catalog', path: 'products', match: 'products' },
  { label: 'R&D & Automation', path: 'capabilities#rd', match: '' },
  { label: 'Compliance', path: 'capabilities#compliance', match: '' },
  { label: 'Global Network', path: 'about#network', match: 'about' },
];

export default function Shell({ children }: { children: ReactNode }) {
  const [search, setSearch] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearch((s) => !s);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <>
      <V6Global />
      <SmoothScroll lerp={0.09} anchorOffset={96} />
      <PageCurtain color={t.alabaster} style="iris" />
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header onSearch={() => setSearch(true)} />
      <main id="main" tabIndex={-1}>
        {children}
      </main>
      <Footer />
      <Search open={search} onClose={() => setSearch(false)} />
    </>
  );
}

function Header({ onSearch }: { onSearch: () => void }) {
  const { href, isActive } = useVersionLinks('v6');
  const menu = useMenu();
  const bar = useRef<HTMLElement>(null);
  const [mac, setMac] = useState(true);

  useEffect(() => setMac(/Mac|iPhone|iPad/.test(navigator.platform)), []);

  useLenis((l) => {
    const el = bar.current;
    if (!el) return;
    const hide = l.direction === 1 && l.scroll > 320 && !menu.open;
    if (l.direction !== 0) el.dataset.hidden = String(hide);
    el.dataset.scrolled = String(l.scroll > 24);
  });

  return (
    <>
      <Bar ref={bar}>
        <div className="inner">
          <Link href={href()} aria-label="NHG Pharma home" className="logo">
            <Logo tone="ink" size={24} />
          </Link>
          <nav aria-label="Main" className="nav">
            <ul>
              {nav.map((item) => (
                <li key={item.label}>
                  <Link href={href(item.path)} aria-current={item.match && isActive(item.match) ? 'page' : undefined}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <button type="button" className="search" onClick={onSearch} aria-label="Search molecules and CAS numbers">
            <svg width="15" height="15" viewBox="0 0 18 18" aria-hidden="true">
              <circle cx="8" cy="8" r="6" fill="none" stroke="currentColor" strokeWidth="1.8" />
              <path d="m12.5 12.5 4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
            <span className="txt">CAS search</span>
            <kbd aria-hidden="true">{mac ? '⌘K' : 'Ctrl K'}</kbd>
          </button>
          <Btn href={href('contact')} className="cta">
            Partner With Us <Arrow />
          </Btn>
          <button
            ref={menu.toggleRef}
            type="button"
            className="menu"
            aria-expanded={menu.open}
            aria-controls="v6-menu"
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
      <Sheet id="v6-menu" ref={menu.panelRef} hidden={!menu.open}>
        <nav aria-label="Mobile">
          <ul>
            {[...nav, { label: 'Insights', path: 'blog', match: 'blog' }].map((item, i) => (
              <li key={item.label}>
                <Link href={href(item.path)} onClick={() => menu.setOpen(false)}>
                  <span className="n">{String(i + 1).padStart(2, '0')}</span>
                  {item.label}
                  <Arrow />
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <Btn href={href('contact')} className="sheet-cta">
          Partner With Us <Arrow />
        </Btn>
        <a href={`mailto:${company.email}`} className="mail">
          {company.email}
        </a>
      </Sheet>
    </>
  );
}

function Footer() {
  const { href } = useVersionLinks('v6');
  return (
    <Foot>
      <Wrap>
        <div className="top">
          <div>
            <p className="k">{footer.ctaEyebrow}</p>
            <h2>{footer.ctaTitle}</h2>
            <p className="body">{footer.ctaBody}</p>
          </div>
          <Btn href={href('contact')}>
            {footer.ctaButton} <Arrow />
          </Btn>
        </div>
        <div className="cols">
          <div className="brand">
            <Logo tone="white" size={26} showTagline />
            <p>{footer.blurb}</p>
            <p className="motto">{group.motto}</p>
          </div>
          <nav aria-label="Footer">
            <h3>Explore</h3>
            <ul>
              {[...nav.slice(0, 2), ...siteNav.filter((n) => n.path === 'about' || n.path === 'blog')].map((l) => (
                <li key={l.label}>
                  <Link href={href(l.path)}>{l.label}</Link>
                </li>
              ))}
              <li>
                <Link href={href('contact')}>Contact</Link>
              </li>
            </ul>
          </nav>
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
  inset: 0.85rem 0 auto;
  z-index: 100;
  padding-inline: clamp(0.5rem, 1.5vw, 1.25rem);
  transition: transform 0.6s ${t.ease};
  pointer-events: none;

  &[data-hidden='true']:not(:focus-within) {
    transform: translateY(-150%);
  }

  .inner {
    ${glass};
    pointer-events: auto;
    display: flex;
    align-items: center;
    gap: 0.5rem;
    max-width: 80rem;
    margin-inline: auto;
    padding: 0.35rem 0.35rem 0.35rem 1.1rem;
    border-radius: 999px;
    transition: background 0.4s;
  }

  &[data-scrolled='true'] .inner {
    background: rgba(255, 255, 255, 0.86);
  }

  .logo {
    display: inline-flex;
    align-items: center;
    min-height: 44px;
    margin-right: auto;
  }

  .nav ul {
    display: flex;
    list-style: none;
  }

  .nav a {
    display: inline-flex;
    align-items: center;
    min-height: 44px;
    padding: 0 0.8rem;
    border-radius: 999px;
    font-size: 0.88rem;
    font-weight: 500;
    color: ${t.slate};
    white-space: nowrap;
    transition: color 0.3s, background 0.3s;

    &:hover {
      color: ${t.obsidian};
      background: rgba(11, 15, 23, 0.04);
    }

    &[aria-current='page'] {
      color: ${t.obsidian};
      background: ${t.tint};
    }
  }

  .search {
    display: inline-flex;
    align-items: center;
    gap: 0.55rem;
    min-height: 44px;
    padding: 0 0.6rem 0 0.9rem;
    border-radius: 999px;
    box-shadow: inset 0 0 0 1px ${t.line};
    background: rgba(248, 250, 252, 0.8);
    color: ${t.slate};
    font-size: 0.85rem;
    transition: box-shadow 0.3s;

    &:hover {
      box-shadow: inset 0 0 0 1px ${t.lineStrong};
      color: ${t.obsidian};
    }
  }

  kbd {
    ${mono};
    font-size: 0.66rem;
    padding: 0.2rem 0.45rem;
    border-radius: 6px;
    background: ${t.white};
    box-shadow: inset 0 0 0 1px ${t.line};
  }

  .menu {
    display: none;
    width: 44px;
    height: 44px;
    border-radius: 50%;
    background: ${t.obsidian};
    place-items: center;
  }

  .bars {
    display: grid;
    gap: 5px;

    i {
      display: block;
      width: 16px;
      height: 1.5px;
      background: ${t.alabaster};
      transition: transform 0.4s ${t.ease};
    }

    &[data-open='true'] i:first-child {
      transform: translateY(3.25px) rotate(45deg);
    }

    &[data-open='true'] i:last-child {
      transform: translateY(-3.25px) rotate(-45deg);
    }
  }

  @media (max-width: 1240px) {
    .search .txt {
      display: none;
    }
  }

  @media (max-width: 1080px) {
    .nav,
    .cta {
      display: none;
    }

    .menu {
      display: grid;
    }
  }

  @media (max-width: 420px) {
    kbd {
      display: none;
    }

    .search {
      padding: 0 0.85rem;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    &[data-hidden='true'] {
      transform: none;
    }
  }
`;

const Sheet = styled.div`
  position: fixed;
  inset: 0;
  z-index: 99;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  padding: 6.5rem 1.25rem 2rem;
  background: ${t.alabaster};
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
    gap: 1rem;
    padding: 1rem 0;
    border-bottom: 1px solid ${t.line};
    ${head};
    font-size: clamp(1.6rem, 7vw, 2.4rem);

    svg {
      margin-left: auto;
      color: ${t.slate};
    }
  }

  .n {
    font-family: var(--font-mono), monospace;
    font-size: 0.75rem;
    letter-spacing: 0;
    color: ${t.orangeInk};
  }

  .sheet-cta {
    align-self: flex-start;
  }

  .mail {
    margin-top: auto;
    font-family: var(--font-mono), monospace;
    font-size: 0.9rem;
    color: ${t.slate};
  }
`;

const Foot = styled.footer`
  background: ${t.obsidian};
  color: ${t.alabaster};
  padding-block: clamp(4rem, 8vw, 6rem) 1.5rem;

  .top {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: flex-end;
    gap: 2rem;
    padding-bottom: clamp(3rem, 6vw, 4.5rem);
    border-bottom: 1px solid ${t.lineDark};
  }

  .k {
    ${mono};
    color: ${t.mist};
    margin-bottom: 1rem;
  }

  h2 {
    ${head};
    font-size: clamp(2.4rem, 6vw, 5.5rem);
  }

  .body {
    margin-top: 1.25rem;
    max-width: 36rem;
    color: ${t.mist};
    line-height: 1.6;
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
    color: ${t.mist};
    font-size: 0.92rem;
    line-height: 1.6;
  }

  .brand .motto {
    ${mono};
    color: ${t.alabaster};
  }

  h3 {
    ${mono};
    color: ${t.mist};
    margin-bottom: 0.9rem;
  }

  ul {
    list-style: none;
  }

  .cols a {
    display: inline-flex;
    align-items: center;
    min-height: 36px;
    font-size: 0.92rem;
    transition: color 0.3s;

    &:hover {
      color: ${t.orange};
    }
  }

  .office {
    display: flex;
    justify-content: space-between;
    align-items: center;
    max-width: 12rem;
    min-height: 36px;
    font-size: 0.92rem;

    time {
      font-family: var(--font-mono), monospace;
      color: ${t.orange};
    }
  }

  .bottom {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    gap: 1rem;
    padding-top: 1.5rem;
    border-top: 1px solid ${t.lineDark};
    font-size: 0.82rem;
    color: ${t.mist};

    a {
      display: inline-flex;
      min-height: 36px;
      align-items: center;

      &:hover {
        color: ${t.alabaster};
      }
    }
  }

  @media (max-width: 860px) {
    .cols {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    .brand {
      grid-column: 1 / -1;
    }
  }
`;
