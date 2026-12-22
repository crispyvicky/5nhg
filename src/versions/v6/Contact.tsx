'use client';

import { useEffect, useState } from 'react';
import styled from 'styled-components';
import { company } from '@/brand/tokens';
import EnquiryForm from '@/components/shared/EnquiryForm';
import { images } from '@/content/images';
import { contact } from '@/content/pages';
import { offices } from '@/content/site';
import { LocalTime, Photo } from '../shared';
import { PageHero } from './Sections';
import { Chip, Dot, Frame, glass, head, mono, Section, t, Wrap } from './ui';

const img = images.v6;

type Prefill = { molecule: string; interest?: string } | null;

export default function Contact() {
  const [prefill, setPrefill] = useState<Prefill>(null);

  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    const molecule = p.get('molecule');
    if (!molecule) return;
    const interest = p.get('interest') || undefined;
    setPrefill({ molecule, interest: interest && contact.interests.includes(interest) ? interest : undefined });
  }, []);

  return (
    <>
      <PageHero eyebrow={contact.eyebrow} title={contact.title} body={contact.body} />
      <Section aria-label="Enquiry" style={{ paddingTop: 0 }}>
        <Wrap>
          <Layout>
            <div className="card">
              {prefill ? (
                <Chip className="pre">
                  <Dot />
                  Dossier request · {prefill.molecule}
                </Chip>
              ) : null}
              <h2>{prefill ? 'Request the dossier.' : 'Send an enquiry.'}</h2>
              <p className="sub">Opens your email app with everything pre-filled. Name, email and message are required.</p>
              <EnquiryForm
                key={prefill?.molecule ?? 'blank'}
                className="form"
                submitLabel={prefill ? 'Request dossier' : 'Send enquiry'}
                defaultInterest={prefill?.interest}
                defaultMessage={
                  prefill
                    ? `Please share the dossier and specification for ${prefill.molecule}. Target market, volume and timeline:`
                    : undefined
                }
              />
            </div>
            <div className="side">
              <Frame className="pic">
                <Photo img={img.contactHero} sizes="(max-width: 900px) 92vw, 40vw" />
              </Frame>
              <div className="direct">
                <p className="k">{contact.direct.title}</p>
                <p>{contact.direct.body}</p>
                <a href={`mailto:${company.email}`}>{company.email}</a>
              </div>
              <ul className="offices">
                {offices.map((o) => (
                  <li key={o.city}>
                    <div>
                      <h3>{o.city}</h3>
                      <p>{o.role}</p>
                    </div>
                    <LocalTime tz={o.tz} />
                  </li>
                ))}
              </ul>
            </div>
          </Layout>
        </Wrap>
      </Section>
    </>
  );
}

const Layout = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1.2fr) minmax(0, 0.8fr);
  gap: 1rem;
  align-items: start;

  .card {
    ${glass};
    background: ${t.white};
    display: grid;
    justify-items: start;
    padding: clamp(1.5rem, 4vw, 3rem);
    border-radius: 28px;
  }

  .pre {
    margin-bottom: 1.25rem;
    max-width: 100%;
    white-space: normal;
  }

  h2 {
    ${head};
    font-size: clamp(2.2rem, 4vw, 3.4rem);
  }

  .sub {
    margin: 0.75rem 0 2rem;
    color: ${t.slate};
  }

  .form {
    display: grid;
    gap: 1.25rem;
    width: 100%;
  }

  .form label {
    ${mono};
    font-size: 0.68rem;
    color: ${t.slate};
  }

  .form input,
  .form select,
  .form textarea {
    width: 100%;
    min-height: 52px;
    margin-top: 0.45rem;
    padding: 0.85rem 1rem;
    border-radius: 14px;
    background: ${t.alabaster};
    color: ${t.obsidian};
    border: 0;
    box-shadow: inset 0 0 0 1px ${t.line};
    font: inherit;
    transition: box-shadow 0.3s, background 0.3s;

    &:hover {
      box-shadow: inset 0 0 0 1px ${t.lineStrong};
    }

    &:focus-visible {
      outline: none;
      background: ${t.white};
      box-shadow: inset 0 0 0 1px ${t.orangeInk}, 0 0 0 4px ${t.tint};
    }
  }

  .form textarea {
    min-height: 9rem;
    resize: vertical;
  }

  [data-invalid='true'] input,
  [data-invalid='true'] textarea {
    box-shadow: inset 0 0 0 1.5px #b91c1c;
  }

  [data-error] {
    display: block;
    color: #b91c1c;
    font-size: 0.86rem;
    margin-top: 0.4rem;
  }

  [data-hint] {
    display: block;
    font-size: 0.84rem;
    color: ${t.slate};
    margin-top: 0.4rem;
  }

  [data-submit] {
    justify-self: start;
    min-height: 52px;
    padding: 0 1.6rem;
    border-radius: 999px;
    background: ${t.orange};
    color: ${t.obsidian};
    font-weight: 600;
    box-shadow: 0 10px 30px -12px rgba(255, 90, 31, 0.7);
    transition: background 0.3s;

    &:hover {
      background: #ff6d38;
    }
  }

  [data-status] {
    color: ${t.slate};
    font-size: 0.9rem;
  }

  .side {
    display: grid;
    gap: 1rem;
  }

  .pic {
    aspect-ratio: 4 / 3;
  }

  .direct {
    display: grid;
    gap: 0.6rem;
    padding: 1.5rem;
    border-radius: 24px;
    background: ${t.obsidian};
    color: ${t.alabaster};

    .k {
      ${mono};
      color: ${t.mist};
    }

    p {
      color: ${t.mist};
    }

    a {
      ${head};
      font-size: clamp(1.4rem, 2.2vw, 1.9rem);
      color: ${t.alabaster};
      overflow-wrap: anywhere;

      &:hover {
        color: ${t.orange};
      }
    }
  }

  .offices {
    list-style: none;
    display: grid;
    gap: 0.5rem;
  }

  .offices li {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 1rem;
    padding: 1rem 1.25rem;
    border-radius: 18px;
    background: ${t.white};
    box-shadow: inset 0 0 0 1px ${t.line};
  }

  h3 {
    ${head};
    font-size: 1.3rem;
  }

  .offices p {
    font-size: 0.85rem;
    color: ${t.slate};
  }

  time {
    font-family: var(--font-mono), monospace;
    color: ${t.obsidian};
  }

  @media (max-width: 900px) {
    grid-template-columns: minmax(0, 1fr);
  }
`;
