'use client';

import styled from 'styled-components';
import { company } from '@/brand/tokens';
import EnquiryForm from '@/components/shared/EnquiryForm';
import { images } from '@/content/images';
import { contact } from '@/content/pages';
import { offices } from '@/content/site';
import Parallax from '@/motion/Parallax';
import Reveal from '@/motion/Reveal';
import { LocalTime, Photo } from '../shared';
import PageHero from './PageHero';
import { cond, Frame, Label, Serif, t, Wrap } from './ui';

const img = images.v1;

export default function Contact() {
  return (
    <>
      <PageHero
        index="05"
        eyebrow={contact.eyebrow}
        lines={['Tell us what', <Serif key="s">you need.</Serif>]}
        body={contact.body}
      />
      <Body aria-label="Enquiry">
        <Wrap className="grid">
          <div className="form-wrap">
            <h2>
              Send an <Serif>enquiry</Serif>
            </h2>
            <p className="sub">Opens your email app with the enquiry pre-filled. Required fields are marked.</p>
            <EnquiryForm className="form" submitLabel="Send enquiry →" />
          </div>
          <Reveal className="side" y={40}>
            <Frame className="pic">
              <Parallax speed={6} style={{ position: 'absolute', inset: 0 }}>
                <Photo img={img.contactHero} sizes="(max-width: 900px) 92vw, 40vw" />
              </Parallax>
            </Frame>
            <div className="direct">
              <Label>{contact.direct.title}</Label>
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
          </Reveal>
        </Wrap>
      </Body>
    </>
  );
}

const Body = styled.section`
  padding-block: clamp(3rem, 6vw, 5rem) clamp(5rem, 10vw, 9rem);

  .grid {
    display: grid;
    grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.85fr);
    gap: clamp(2rem, 5vw, 5rem);
    align-items: start;
  }

  .form-wrap h2 {
    ${cond};
    font-weight: 700;
    font-size: clamp(2.6rem, 5vw, 4.6rem);
    line-height: 0.9;
  }

  .form-wrap h2 em {
    color: ${t.accentInk};
  }

  .sub {
    color: ${t.muted};
    margin: 0.75rem 0 2.5rem;
  }

  .form {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1.75rem 2rem;
  }

  [data-field] {
    display: grid;
    gap: 0.35rem;
  }

  [data-field]:nth-of-type(4),
  [data-field]:nth-of-type(5),
  [data-submit],
  [data-status] {
    grid-column: 1 / -1;
  }

  label {
    font-family: var(--font-mono), monospace;
    font-size: 0.75rem;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: ${t.muted};
  }

  input,
  select,
  textarea {
    width: 100%;
    min-height: 52px;
    padding: 0.6rem 0;
    border: 0;
    border-bottom: 1px solid ${t.ink};
    border-radius: 0;
    background: transparent;
    font-size: 1.15rem;
    transition: border-color 0.3s, box-shadow 0.3s;

    &:focus {
      outline: none;
      border-color: ${t.accentInk};
      box-shadow: 0 2px 0 ${t.accentInk};
    }
  }

  select {
    appearance: none;
    background: linear-gradient(45deg, transparent 50%, ${t.ink} 50%) right 6px center / 7px 7px no-repeat;
  }

  textarea {
    resize: vertical;
  }

  [data-invalid='true'] :is(input, textarea) {
    border-color: #b3261e;
  }

  [data-hint] {
    font-size: 0.85rem;
    color: ${t.muted};
  }

  [data-error] {
    color: #a3221a;
    font-size: 0.9rem;
    font-weight: 600;
  }

  [data-submit] {
    justify-self: start;
    min-height: 56px;
    padding: 0 2rem;
    border-radius: 999px;
    background: ${t.accent};
    color: ${t.ink};
    font-weight: 700;
    transition: background 0.4s, color 0.4s;

    &:hover {
      background: ${t.ink};
      color: ${t.paper};
    }
  }

  [data-status] {
    font-weight: 500;
  }

  .side {
    display: grid;
    gap: 1.5rem;
  }

  .pic {
    width: 100%;
    aspect-ratio: 4 / 3;
  }

  .direct {
    display: grid;
    gap: 0.6rem;
    padding: 1.75rem;
    border-radius: 24px;
    background: ${t.paper};

    p {
      color: ${t.muted};
    }

    a {
      ${cond};
      font-weight: 700;
      font-size: clamp(1.6rem, 2.6vw, 2.2rem);
      overflow-wrap: anywhere;
      text-decoration: underline;
      text-decoration-thickness: 1px;
      text-underline-offset: 6px;
    }
  }

  .offices {
    list-style: none;
    border-top: 1px solid ${t.ink};

    li {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 1rem 0;
      border-bottom: 1px solid ${t.line};
    }

    h3 {
      ${cond};
      font-weight: 700;
      font-size: 1.9rem;
      line-height: 1;
    }

    p {
      color: ${t.muted};
      font-size: 0.9rem;
    }

    time {
      font-family: var(--font-mono), monospace;
      color: ${t.accentInk};
    }
  }

  @media (max-width: 900px) {
    .grid {
      grid-template-columns: minmax(0, 1fr);
    }
  }

  @media (max-width: 600px) {
    .form {
      grid-template-columns: minmax(0, 1fr);
    }
  }
`;
