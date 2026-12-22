'use client';

import Link from 'next/link';
import { useEffect, useId, useMemo, useRef, useState, type KeyboardEvent } from 'react';
import styled from 'styled-components';
import { molecules } from '@/content/pages';
import { getLenis } from '@/motion/SmoothScroll';
import { useVersionLinks } from '../shared';
import { glass, head, mono, slug, t } from './ui';

/** Cmd/Ctrl+K command palette over the molecule list, searchable by name, CAS or area. */
export default function Search({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { href } = useVersionLinks('v6');
  const [q, setQ] = useState('');
  const [active, setActive] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const uid = useId().replace(/:/g, '');

  const results = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return molecules;
    return molecules.filter((m) => `${m.name} ${m.cas} ${m.area} ${m.category} ${m.form}`.toLowerCase().includes(s));
  }, [q]);

  useEffect(() => setActive(0), [q]);

  useEffect(() => {
    if (!open) return;
    const prev = document.activeElement as HTMLElement | null;
    getLenis()?.stop();
    document.documentElement.style.overflow = 'hidden';
    input.current?.focus();
    return () => {
      getLenis()?.start();
      document.documentElement.style.overflow = '';
      setQ('');
      prev?.focus?.();
    };
  }, [open]);

  if (!open) return null;

  const go = (i: number) => {
    const a = list.current?.querySelectorAll<HTMLAnchorElement>('a')[i];
    a?.click();
  };

  const onKey = (e: KeyboardEvent) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      onClose();
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActive((a) => Math.min(a + 1, results.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActive((a) => Math.max(a - 1, 0));
    } else if (e.key === 'Enter' && results.length) {
      e.preventDefault();
      go(active);
    } else if (e.key === 'Tab') {
      e.preventDefault();
      input.current?.focus();
    }
  };

  return (
    <Overlay onMouseDown={(e) => e.target === e.currentTarget && onClose()} onKeyDown={onKey}>
      <Panel role="dialog" aria-modal="true" aria-label="Search molecules">
        <div className="field">
          <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
            <circle cx="8" cy="8" r="6" fill="none" stroke="currentColor" strokeWidth="1.6" />
            <path d="m12.5 12.5 4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
          <input
            ref={input}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search a molecule or CAS number"
            role="combobox"
            aria-expanded="true"
            aria-controls={`${uid}-list`}
            aria-activedescendant={results.length ? `${uid}-${active}` : undefined}
            aria-autocomplete="list"
            spellCheck={false}
          />
          <button type="button" className="esc" onClick={onClose}>
            Esc
          </button>
        </div>
        <ul ref={list} id={`${uid}-list`} role="listbox" aria-label="Molecules">
          {results.map((m, i) => (
            <li key={`${m.name}-${m.category}`} id={`${uid}-${i}`} role="option" aria-selected={i === active}>
              <Link href={`${href('products')}#m-${slug(m.name)}`} onClick={onClose} onMouseEnter={() => setActive(i)} tabIndex={-1}>
                <span className="name">{m.name}</span>
                <span className="cas">
                  CAS {m.cas}
                  {m.casOfTarget ? ' (target API)' : ''}
                </span>
                <span className="cat">{m.category}</span>
              </Link>
            </li>
          ))}
        </ul>
        {results.length === 0 ? <p className="none">No match. Ask us: we source beyond this list.</p> : null}
        <p className="foot" aria-live="polite">
          {results.length} of {molecules.length} molecules · ↑↓ to move · Enter to open
        </p>
      </Panel>
    </Overlay>
  );
}

const Overlay = styled.div`
  position: fixed;
  inset: 0;
  z-index: 200;
  display: grid;
  justify-items: center;
  align-items: start;
  padding: clamp(5rem, 14vh, 9rem) 1rem 1rem;
  background: rgba(11, 15, 23, 0.32);
  backdrop-filter: blur(6px);
  -webkit-backdrop-filter: blur(6px);
`;

const Panel = styled.div`
  ${glass};
  background: rgba(255, 255, 255, 0.92);
  width: min(100%, 40rem);
  max-height: min(70vh, 36rem);
  display: grid;
  grid-template-rows: auto minmax(0, 1fr) auto;
  border-radius: 20px;
  overflow: hidden;

  .field {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    padding: 0 0.75rem 0 1.1rem;
    border-bottom: 1px solid ${t.line};
    color: ${t.slate};
  }

  input {
    flex: 1;
    min-width: 0;
    min-height: 60px;
    border: 0;
    background: none;
    font: inherit;
    font-size: 1.05rem;
    color: ${t.obsidian};

    &:focus {
      outline: none;
    }

    &::placeholder {
      color: ${t.slate};
    }
  }

  .esc {
    ${mono};
    min-height: 32px;
    padding: 0 0.6rem;
    border-radius: 8px;
    box-shadow: inset 0 0 0 1px ${t.lineStrong};
    color: ${t.slate};
  }

  ul {
    list-style: none;
    overflow-y: auto;
    padding: 0.4rem;
    overscroll-behavior: contain;
  }

  li a {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto auto;
    align-items: center;
    gap: 1rem;
    min-height: 48px;
    padding: 0 0.85rem;
    border-radius: 12px;
  }

  li[aria-selected='true'] a {
    background: ${t.tint};
    box-shadow: inset 2px 0 0 ${t.orange};
  }

  .name {
    ${head};
    font-size: 1.02rem;
    letter-spacing: -0.01em;
  }

  .cas {
    font-family: var(--font-mono), monospace;
    font-size: 0.78rem;
    color: ${t.slate};
  }

  .cat {
    ${mono};
    font-size: 0.66rem;
    color: ${t.slate};
    min-width: 6.5rem;
    text-align: right;
  }

  .none {
    padding: 1.25rem;
    color: ${t.slate};
  }

  .foot {
    ${mono};
    font-size: 0.66rem;
    padding: 0.75rem 1.1rem;
    border-top: 1px solid ${t.line};
    color: ${t.slate};
  }

  @media (max-width: 600px) {
    li a {
      grid-template-columns: minmax(0, 1fr) auto;
    }

    .cat {
      display: none;
    }
  }
`;
