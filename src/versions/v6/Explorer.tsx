'use client';

import Link from 'next/link';
import { useId, useMemo, useState } from 'react';
import styled from 'styled-components';
import { molecules, type Molecule } from '@/content/pages';
import { useVersionLinks } from '../shared';
import { Arrow, dossierHref, head, mono, slug, t } from './ui';

const uniq = (k: keyof Molecule) => Array.from(new Set(molecules.map((m) => String(m[k])))).sort();
const categories = ['All', 'API', 'Intermediate', 'Pellet'] as const;

/** Filterable molecule table. `limit` trims the list on the home page. */
export default function Explorer({ limit, anchors }: { limit?: number; anchors?: boolean }) {
  const { href } = useVersionLinks('v6');
  const uid = useId().replace(/:/g, '');
  const [q, setQ] = useState('');
  const [cat, setCat] = useState<(typeof categories)[number]>('All');
  const [area, setArea] = useState('');
  const [form, setForm] = useState('');
  const [status, setStatus] = useState('');

  const rows = useMemo(() => {
    const s = q.trim().toLowerCase();
    return molecules.filter(
      (m) =>
        (cat === 'All' || m.category === cat) &&
        (!area || m.area === area) &&
        (!form || m.form === form) &&
        (!status || m.status === status) &&
        (!s || `${m.name} ${m.cas}`.toLowerCase().includes(s))
    );
  }, [q, cat, area, form, status]);

  const shown = limit ? rows.slice(0, limit) : rows;
  const contact = href('contact');

  return (
    <Box>
      <div className="filters" role="group" aria-label="Filter molecules">
        <div className="seg" role="radiogroup" aria-label="Category">
          {categories.map((c) => (
            <button key={c} type="button" role="radio" aria-checked={cat === c} onClick={() => setCat(c)}>
              {c === 'All' ? 'All' : `${c}s`}
            </button>
          ))}
        </div>
        <label className="q">
          <span className="sr-only">Search by name or CAS</span>
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Name or CAS" spellCheck={false} />
        </label>
        <Select id={`${uid}-area`} label="Therapeutic area" value={area} onChange={setArea} options={uniq('area')} />
        <Select id={`${uid}-form`} label="Dosage form" value={form} onChange={setForm} options={uniq('form')} />
        <Select id={`${uid}-status`} label="Regulatory status" value={status} onChange={setStatus} options={uniq('status')} />
      </div>

      <p className="count" aria-live="polite">
        {rows.length} {rows.length === 1 ? 'molecule' : 'molecules'}
        {limit && rows.length > limit ? `, showing ${limit}` : ''}
      </p>

      <div className="scroll">
        <table>
          <thead>
            <tr>
              <th scope="col">Molecule</th>
              <th scope="col">CAS</th>
              <th scope="col">Form</th>
              <th scope="col">Therapeutic area</th>
              <th scope="col">Status</th>
              <th scope="col">
                <span className="sr-only">Action</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {shown.map((m) => (
              <tr key={`${m.name}-${m.category}`} id={anchors ? `m-${slug(m.name)}` : undefined}>
                <th scope="row">{m.name}</th>
                <td className="cas" data-label="CAS">
                  {m.cas}
                  {m.casOfTarget ? <small>target API</small> : null}
                </td>
                <td data-label="Form">{m.form}</td>
                <td data-label="Area">{m.area}</td>
                <td data-label="Status">
                  <span className="status">{m.status}</span>
                </td>
                <td className="act">
                  <Link href={dossierHref(contact, m.name, m.category)}>
                    Request dossier<span className="sr-only"> for {m.name}</span> <Arrow />
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {shown.length === 0 ? <p className="none">No match in the published list. We source beyond it: ask us.</p> : null}
      </div>
    </Box>
  );
}

function Select({
  id,
  label,
  value,
  onChange,
  options,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: string[];
}) {
  return (
    <div className="sel">
      <label htmlFor={id}>{label}</label>
      <select id={id} value={value} onChange={(e) => onChange(e.target.value)}>
        <option value="">All</option>
        {options.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
    </div>
  );
}

const Box = styled.div`
  border-radius: 24px;
  background: ${t.white};
  box-shadow: inset 0 0 0 1px ${t.line}, 0 30px 80px -60px rgba(11, 15, 23, 0.35);
  overflow: hidden;

  .filters {
    display: flex;
    flex-wrap: wrap;
    align-items: flex-end;
    gap: 0.75rem;
    padding: 1rem;
    border-bottom: 1px solid ${t.line};
    background: rgba(248, 250, 252, 0.7);
  }

  .seg {
    display: inline-flex;
    padding: 3px;
    border-radius: 999px;
    background: ${t.white};
    box-shadow: inset 0 0 0 1px ${t.line};

    button {
      min-height: 40px;
      padding: 0 0.95rem;
      border-radius: 999px;
      font-size: 0.86rem;
      font-weight: 500;
      color: ${t.slate};
      transition: background 0.3s, color 0.3s;

      &[aria-checked='true'] {
        background: ${t.obsidian};
        color: ${t.alabaster};
      }
    }
  }

  input,
  select {
    min-height: 46px;
    padding: 0 0.9rem;
    border-radius: 12px;
    border: 0;
    box-shadow: inset 0 0 0 1px ${t.line};
    background: ${t.white};
    font: inherit;
    font-size: 0.9rem;
    color: ${t.obsidian};

    &:hover {
      box-shadow: inset 0 0 0 1px ${t.lineStrong};
    }
  }

  .q {
    flex: 1 1 12rem;

    input {
      width: 100%;
      font-family: var(--font-mono), monospace;
    }
  }

  .sel {
    display: grid;
    gap: 0.3rem;
    flex: 0 1 11rem;

    label {
      ${mono};
      font-size: 0.64rem;
      color: ${t.slate};
    }

    select {
      width: 100%;
    }
  }

  .count {
    ${mono};
    font-size: 0.66rem;
    color: ${t.slate};
    padding: 0.85rem 1.25rem 0;
  }

  .scroll {
    padding: 0.25rem 0.5rem 0.75rem;
  }

  table {
    width: 100%;
    border-collapse: collapse;
    text-align: left;
  }

  thead th {
    ${mono};
    font-size: 0.64rem;
    color: ${t.slate};
    padding: 0.75rem;
    border-bottom: 1px solid ${t.line};
  }

  tbody tr {
    transition: background 0.3s;
    scroll-margin-top: 7rem;

    &:hover {
      background: ${t.alabaster};
    }

    &:target {
      background: ${t.tint};
      box-shadow: inset 2px 0 0 ${t.orange};
    }
  }

  tbody th,
  tbody td {
    padding: 0.85rem 0.75rem;
    border-bottom: 1px solid ${t.line};
    font-size: 0.9rem;
    vertical-align: middle;
  }

  tbody tr:last-child > * {
    border-bottom: 0;
  }

  tbody th {
    ${head};
    font-size: 1.02rem;
    letter-spacing: -0.01em;
  }

  td {
    color: ${t.slate};
  }

  .cas {
    font-family: var(--font-mono), monospace;
    font-size: 0.84rem;
    color: ${t.obsidian};
    white-space: nowrap;

    small {
      display: block;
      font-size: 0.66rem;
      color: ${t.slate};
    }
  }

  .status {
    ${mono};
    font-size: 0.64rem;
    display: inline-flex;
    padding: 0.3rem 0.55rem;
    border-radius: 6px;
    background: ${t.alabaster};
    box-shadow: inset 0 0 0 1px ${t.line};
    color: ${t.obsidian};
    white-space: nowrap;
  }

  .act {
    text-align: right;

    a {
      display: inline-flex;
      align-items: center;
      gap: 0.45rem;
      min-height: 40px;
      padding: 0 0.85rem;
      border-radius: 999px;
      font-size: 0.84rem;
      font-weight: 600;
      color: ${t.obsidian};
      white-space: nowrap;
      box-shadow: inset 0 0 0 1px ${t.lineStrong};
      transition: background 0.3s, box-shadow 0.3s;

      &:hover {
        background: ${t.orange};
        box-shadow: none;
      }
    }
  }

  .none {
    padding: 2rem 0.75rem;
    color: ${t.slate};
  }

  @media (max-width: 860px) {
    .seg {
      width: 100%;
      overflow-x: auto;
    }

    .sel {
      flex: 1 1 calc(50% - 0.5rem);
    }

    thead {
      position: absolute;
      width: 1px;
      height: 1px;
      overflow: hidden;
      clip: rect(0 0 0 0);
    }

    tbody tr {
      display: grid;
      grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
      gap: 0.35rem 1rem;
      padding: 1rem 0.5rem;
      border-bottom: 1px solid ${t.line};
    }

    tbody th,
    tbody td {
      padding: 0;
      border: 0;
    }

    tbody th,
    .act {
      grid-column: 1 / -1;
    }

    td[data-label]::before {
      content: attr(data-label);
      display: block;
      ${mono};
      font-size: 0.6rem;
      color: ${t.slate};
      margin-bottom: 0.15rem;
    }

    .act {
      text-align: left;
      margin-top: 0.4rem;
    }
  }
`;
