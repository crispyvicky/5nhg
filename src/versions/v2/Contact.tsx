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
import { Frame, It, Kicker, poster, Section, t, Wrap } from './ui';

const img = images.v2;

export default function Contact() {
  return (
    <>
      <PageHero
        index={5}
        eyebrow={contact.eyebrow}
        lines={['Let’s', 'talk', <It key="i">supply</It>]}
        body={contact.body}
        pill={img.contactHero}
      />
      <Section $tone="cream" $lift aria-label="Enquiry" style={{ paddingBottom: 'clamp(6rem, 12vw, 11rem)' }}>
        <Wrap>
          <Layout>
            <div className="card">
              <h2>
                Send an <It>enquiry</It>
              </h2>
              <p className="sub">Opens your email app with everything pre-filled. Required fields are marked.</p>
              <EnquiryForm className="form" submitLabel="Send enquiry" />
            </div>
            <Reveal className="side" y={40}>
              <Frame className="pic">
                <Parallax speed={6} style={{ position: 'absolute', inset: 0 }}>
                  <Photo img={img.contactHero} sizes="(max-width: 900px) 92vw, 40vw" />
                </Parallax>
              </Frame>
              <div className="direct">
                <Kicker className="k">{contact.direct.title}</Kicker>
                <p>{contact.direct.body}</p>
                <a href={`mailto:${company.email}`}>{company.email}</a>
              </div>
              <ul className="offices">
                {offices.map((o, i) => (
                  <li key={o.city}>
                    <span className="count">
                      {i + 1}/{offices.length}
                    </span>
                    <div>
                      <h3>{o.city}</h3>
                      <p>{o.role}</p>
                    </div>
                    <LocalTime tz={o.tz} />
                  </li>
                ))}
              </ul>
            </Reveal>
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
    padding: clamp(1.5rem, 4vw, 3rem);
    border-radius: 32px;
    background: ${t.paper};
  }

  h2 {
    ${poster};
    font-size: clamp(2.8rem, 6vw, 5.6rem);
  }

  h2 em {
    color: ${t.cobalt};
  }

  .sub {
    color: ${t.muted};
    margin: 0.75rem 0 2rem;
  }

  .form {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1.1rem;
  }

  [data-field] {
    display: grid;
    gap: 0.45rem;
  }

  [data-field]:nth-of-type(4),
  [data-field]:nth-of-type(5),
  [data-submit],
  [data-status] {
    grid-column: 1 / -1;
  }

  label {
    font-weight: 600;
    font-size: 0.85rem;
    text-transform: uppercase;
    letter-spacing: 0.04em;
  }

  input,
  select,
  textarea {
    width: 100%;
    min-height: 56px;
    padding: 0.9rem 1.25rem;
    border-radius: 999px;
    border: 1.5px solid ${t.ink};
    background: #fff;
    font-size: 1.02rem;
    transition: box-shadow 0.3s, border-color 0.3s;

    &:focus {
      outline: none;
      border-color: ${t.cobalt};
      box-shadow: 0 0 0 4px rgba(36, 51, 255, 0.2);
    }
  }

  textarea {
    border-radius: 24px;
    resize: vertical;
  }

  [data-invalid='true'] :is(input, textarea) {
    border-color: #c0261c;
  }

  [data-hint] {
    font-size: 0.85rem;
    color: ${t.muted};
  }

  [data-error] {
    color: #b3221a;
    font-weight: 600;
    font-size: 0.9rem;
  }

  [data-submit] {
    justify-self: start;
    min-height: 58px;
    padding: 0 2.2rem;
    border-radius: 999px;
    background: ${t.cobalt};
    color: #fff;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.04em;
    transition: background 0.35s, color 0.35s;

    &:hover {
      background: ${t.orange};
      color: ${t.ink};
    }
  }

  .side {
    display: grid;
    gap: 1rem;
  }

  .pic {
    width: 100%;
    aspect-ratio: 4 / 3;
  }

  .direct {
    display: grid;
    gap: 0.6rem;
    padding: 1.75rem;
    border-radius: 28px;
    background: ${t.cobalt};
    color: #fff;

    a {
      ${poster};
      font-size: clamp(1.8rem, 3vw, 2.6rem);
      overflow-wrap: anywhere;
      color: ${t.orange};
    }
  }

  .k::before {
    background: ${t.orange};
  }

  .offices {
    list-style: none;
    display: grid;
    gap: 0.5rem;
  }

  .offices li {
    display: grid;
    grid-template-columns: 2.5rem minmax(0, 1fr) auto;
    align-items: center;
    gap: 0.75rem;
    padding: 1rem 1.25rem;
    border-radius: 20px;
    background: ${t.paper};
  }

  .count {
    font-weight: 600;
    font-size: 0.8rem;
  }

  h3 {
    ${poster};
    font-size: 1.8rem;
  }

  .offices p {
    color: ${t.muted};
    font-size: 0.9rem;
  }

  time {
    font-weight: 700;
    color: ${t.cobalt};
  }

  @media (max-width: 900px) {
    grid-template-columns: minmax(0, 1fr);
  }

  @media (max-width: 600px) {
    .form {
      grid-template-columns: minmax(0, 1fr);
    }
  }
`;
