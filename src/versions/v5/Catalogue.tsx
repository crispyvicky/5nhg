'use client';

import { useRef, useState } from 'react';
import styled from 'styled-components';
import { products, type Product } from '@/content/pages';
import { Flip, gsap, reducedMotion, useIsoLayoutEffect } from '@/motion/gsap';
import { grotesk, mono, t } from './ui';

type Cat = Product['id'] | 'all';

const tone: Record<Product['id'], string> = {
  apis: t.lilac,
  intermediates: t.mint,
  pellets: t.paper,
};

const items = products.list.flatMap((p) => p.items.map((name) => ({ name, id: p.id, tag: p.tag })));

/** Filterable product finder; cards reflow with GSAP Flip. */
export default function Catalogue({ className }: { className?: string }) {
  const [cat, setCat] = useState<Cat>('all');
  const grid = useRef<HTMLUListElement>(null);
  const state = useRef<Flip.FlipState | null>(null);

  const choose = (next: Cat) => {
    if (next === cat) return;
    if (grid.current && !reducedMotion()) state.current = Flip.getState(grid.current.querySelectorAll('[data-card]'));
    setCat(next);
  };

  useIsoLayoutEffect(() => {
    const s = state.current;
    if (!s) return;
    state.current = null;
    Flip.from(s, {
      duration: 0.75,
      ease: 'power3.inOut',
      absolute: true,
      scale: true,
      onEnter: (els) => gsap.fromTo(els, { opacity: 0, scale: 0.7 }, { opacity: 1, scale: 1, duration: 0.55, delay: 0.2 }),
      onLeave: (els) => gsap.to(els, { opacity: 0, scale: 0.7, duration: 0.4 }),
    });
  }, [cat]);

  const count = cat === 'all' ? items.length : items.filter((i) => i.id === cat).length;
  const filters: { id: Cat; label: string }[] = [
    { id: 'all', label: 'Everything' },
    ...products.list.map((p) => ({ id: p.id as Cat, label: p.tag })),
  ];

  return (
    <Box className={className}>
      <div className="bar">
        <div className="chips" role="group" aria-label="Filter products">
          {filters.map((f) => (
            <button key={f.id} type="button" aria-pressed={cat === f.id} onClick={() => choose(f.id)}>
              {f.label}
            </button>
          ))}
        </div>
        <p className="count" aria-live="polite">
          Showing {count} of {items.length}
        </p>
      </div>
      <ul ref={grid} className="grid">
        {items.map((it, i) => (
          <li
            key={it.name}
            data-card
            className="card"
            style={{ background: tone[it.id], display: cat === 'all' || cat === it.id ? undefined : 'none' }}
          >
            <span className="n">{String(i + 1).padStart(2, '0')}</span>
            <span className="name">{it.name}</span>
            <span className="tag">{it.tag}</span>
          </li>
        ))}
      </ul>
    </Box>
  );
}

const Box = styled.div`
  .bar {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: center;
    gap: 1rem;
    margin-bottom: 1.5rem;
  }

  .chips {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
  }

  button {
    min-height: 46px;
    padding: 0 1.2rem;
    border-radius: 999px;
    font-weight: 600;
    box-shadow: inset 0 0 0 1.5px ${t.ink};
    transition: background 0.3s, color 0.3s;

    &:hover {
      background: ${t.lilacSoft};
    }

    &[aria-pressed='true'] {
      background: ${t.ink};
      color: ${t.cream};
    }
  }

  .count {
    ${mono};
    opacity: 0.7;
  }

  .grid {
    list-style: none;
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(min(100%, 15rem), 1fr));
    gap: 0.75rem;
  }

  .card {
    display: grid;
    grid-template-rows: auto 1fr auto;
    gap: 1.25rem;
    min-height: 11rem;
    padding: 1.25rem;
    border-radius: 24px;
    box-shadow: inset 0 0 0 1px ${t.line};
    transition: transform 0.4s ${t.ease};

    &:hover {
      transform: translateY(-4px) rotate(-0.6deg);
    }
  }

  .n {
    ${mono};
    opacity: 0.6;
  }

  .name {
    ${grotesk};
    font-size: clamp(1.7rem, 2.3vw, 2.2rem);
    align-self: end;
  }

  .tag {
    ${mono};
    justify-self: start;
    padding: 0.35rem 0.65rem;
    border-radius: 999px;
    background: rgba(15, 15, 18, 0.08);
  }

  @media (max-width: 600px) {
    .grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 0.5rem;
    }

    .card {
      min-height: 8.5rem;
      gap: 0.75rem;
      padding: 1rem;
      border-radius: 20px;
    }

    .name {
      font-size: 1.35rem;
    }

    .tag {
      font-size: 0.6rem;
    }
  }
`;
