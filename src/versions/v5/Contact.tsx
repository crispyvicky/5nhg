'use client';

import styled from 'styled-components';
import { company } from '@/brand/tokens';
import EnquiryForm from '@/components/shared/EnquiryForm';
import { images } from '@/content/images';
import { contact } from '@/content/pages';
import { offices } from '@/content/site';
import Parallax from '@/motion/Parallax';
import { LocalTime, Photo } from '../shared';
import PageHero from './PageHero';
import { Frame, grotesk, Label, Mark, mono, Section, t, Wrap } from './ui';

const img = images.v5;

export default function Contact() {
  return (
    <>
      <PageHero label={contact.eyebrow} lines={['Say hello,', <Mark key="m">we’re listening.</Mark>]} body={contact.body} />
      <Section aria-label="Enquiry" style={{ paddingTop: 0 }}>
        <Wrap>
          <Layout>
            <div className="card">
              <h2>
                Send an <Mark $c="mint">enquiry.</Mark>
              </h2>
              <p className="sub">Opens your email app with everything pre-filled. Required fields are marked.</p>
              <EnquiryForm className="form" submitLabel="Send enquiry" />
            </div>
            <div className="side">
              <Frame className="pic">
                <Parallax speed={6} style={{ position: 'absolute', inset: 0 }}>
                  <Photo img={img.contactHero} sizes="(max-width: 900px) 92vw, 40vw" />
                </Parallax>
              </Frame>
              <div className="direct">
                <Label $on="mint">{contact.direct.title}</Label>
                <p>{contact.direct.body}</p>
                <a href={`mailto:${company.email}`}>{company.email}</a>
              </div>
              <ul className="offices">
                {offices.map((o, i) => (
                  <li key={o.city} style={{ background: [t.lilac, t.mint, t.paper][i % 3] }}>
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
    padding: clamp(1.5rem, 4vw, 3rem);
    border-radius: clamp(28px, 4vw, 44px);
    background: ${t.paper};
    box-shadow: 0 30px 80px -50px rgba(15, 15, 18, 0.45);
  }

  h2 {
    ${grotesk};
    font-size: clamp(2.6rem, 5vw, 4.6rem);
  }

  .sub {
    margin: 1rem 0 2rem;
    opacity: 0.75;
  }

  .form {
    display: grid;
    gap: 1.25rem;
  }

  .form label {
    font-weight: 600;
  }

  .form input,
  .form select,
  .form textarea {
    width: 100%;
    min-height: 54px;
    margin-top: 0.5rem;
    padding: 0.85rem 1.15rem;
    border-radius: 18px;
    background: ${t.cream};
    color: ${t.ink};
    border: 1.5px solid transparent;
    font: inherit;
    transition: border-color 0.3s, background 0.3s;

    &:hover {
      border-color: ${t.lilac};
    }

    &:focus-visible {
      outline: none;
      border-color: ${t.violet};
      background: ${t.paper};
      box-shadow: 0 0 0 4px ${t.lilacSoft};
    }
  }

  .form textarea {
    min-height: 9rem;
    resize: vertical;
  }

  [data-invalid='true'] input,
  [data-invalid='true'] select,
  [data-invalid='true'] textarea {
    border-color: #c4302b;
  }

  [data-error] {
    color: #b3261e;
    font-size: 0.88rem;
    margin-top: 0.4rem;
  }

  [data-hint] {
    font-size: 0.85rem;
    opacity: 0.7;
    margin-top: 0.4rem;
  }

  [data-submit] {
    justify-self: start;
    min-height: 56px;
    padding: 0 1.75rem;
    border-radius: 999px;
    background: ${t.ink};
    color: ${t.cream};
    font-weight: 700;
    transition: background 0.3s, color 0.3s;

    &:hover {
      background: ${t.lilac};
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
    gap: 0.75rem;
    padding: 1.5rem;
    border-radius: 28px;
    background: ${t.paper};

    a {
      ${grotesk};
      font-size: clamp(1.7rem, 2.6vw, 2.3rem);
      color: ${t.violet};
      overflow-wrap: anywhere;

      &:hover {
        text-decoration: underline;
        text-underline-offset: 4px;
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
    padding: 1.1rem 1.4rem;
    border-radius: 24px;
  }

  h3 {
    ${grotesk};
    font-size: 1.8rem;
  }

  .offices p {
    font-size: 0.9rem;
    opacity: 0.75;
  }

  time {
    ${mono};
    font-size: 0.95rem;
    font-weight: 700;
  }

  @media (max-width: 900px) {
    grid-template-columns: minmax(0, 1fr);
  }
`;
