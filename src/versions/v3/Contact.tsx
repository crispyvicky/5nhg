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
import { Eyebrow, Hi, mono, Panel, Section, t, tech, Wrap } from './ui';

const img = images.v3;

export default function Contact() {
  return (
    <>
      <PageHero
        crumb="Contact"
        eyebrow={contact.eyebrow}
        lines={['Start', <em key="e">sourcing.</em>]}
        body={contact.body}
      />
      <Section aria-label="Enquiry" $tone="graphite">
        <Wrap>
          <Layout>
            <Panel className="form-box">
              <div className="bar" aria-hidden="true">
                <span>Enquiry form</span>
                <span>REF / NHG-ENQ</span>
              </div>
              <div className="inner">
                <h2>
                  Send an <Hi>enquiry.</Hi>
                </h2>
                <p className="sub">Opens your email app with everything pre-filled. Required fields are marked.</p>
                <EnquiryForm className="form" submitLabel="Send enquiry" />
              </div>
            </Panel>
            <div className="side">
              <Panel className="pic">
                <Parallax speed={6} style={{ position: 'absolute', inset: 0 }}>
                  <Photo img={img.contactHero} sizes="(max-width: 900px) 92vw, 40vw" />
                </Parallax>
              </Panel>
              <div className="direct">
                <Eyebrow>{contact.direct.title}</Eyebrow>
                <p>{contact.direct.body}</p>
                <a href={`mailto:${company.email}`}>{company.email}</a>
              </div>
              <ul className="offices">
                {offices.map((o, i) => (
                  <li key={o.city}>
                    <span className="n">0{i + 1}</span>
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
  gap: clamp(1.5rem, 3vw, 2.5rem);
  align-items: start;

  .form-box {
    background: ${t.carbon};
  }

  .bar {
    display: flex;
    justify-content: space-between;
    padding: 0.8rem 1.25rem;
    border-bottom: 1px solid ${t.line};
    ${mono};
    color: ${t.muted};
  }

  .inner {
    padding: clamp(1.5rem, 4vw, 3rem);
  }

  h2 {
    ${tech};
    font-weight: 700;
    font-size: clamp(2.6rem, 5vw, 4.6rem);
    line-height: 0.9;
  }

  .sub {
    margin: 1rem 0 2rem;
    color: ${t.muted};
  }

  .form {
    display: grid;
    gap: 1.25rem;
  }

  .form label {
    ${mono};
    color: ${t.titanium};
  }

  .form input,
  .form select,
  .form textarea {
    width: 100%;
    min-height: 52px;
    margin-top: 0.5rem;
    padding: 0.8rem 1rem;
    background: ${t.graphite};
    color: ${t.white};
    border: 1px solid ${t.lineStrong};
    border-radius: 0;
    font: inherit;
    transition: border-color 0.3s;

    &:hover {
      border-color: ${t.titanium};
    }

    &:focus-visible {
      outline: 2px solid ${t.orange};
      outline-offset: 2px;
    }
  }

  .form textarea {
    min-height: 9rem;
    resize: vertical;
  }

  [data-invalid='true'] input,
  [data-invalid='true'] select,
  [data-invalid='true'] textarea {
    border-color: #ff8a8a;
  }

  [data-error] {
    color: #ff9c9c;
    font-size: 0.88rem;
    margin-top: 0.4rem;
  }

  [data-hint] {
    color: ${t.muted};
    font-size: 0.85rem;
    margin-top: 0.4rem;
  }

  [data-submit] {
    justify-self: start;
    min-height: 52px;
    padding: 0 1.6rem;
    background: ${t.orange};
    color: ${t.carbon};
    ${mono};
    font-size: 0.82rem;
    font-weight: 700;
    transition: background 0.3s;

    &:hover {
      background: ${t.white};
    }
  }

  [data-status] {
    color: ${t.titanium};
  }

  .side {
    display: grid;
    gap: 1.5rem;
  }

  .pic {
    width: 100%;
    aspect-ratio: 4 / 3;
    overflow: hidden;
  }

  .direct {
    display: grid;
    gap: 0.75rem;
    padding-bottom: 1.5rem;
    border-bottom: 1px solid ${t.line};

    p {
      color: ${t.muted};
    }

    a {
      ${tech};
      font-weight: 700;
      font-size: clamp(1.5rem, 2.4vw, 2.1rem);
      color: ${t.orange};
      overflow-wrap: anywhere;

      &:hover {
        text-decoration: underline;
        text-underline-offset: 4px;
      }
    }
  }

  .offices {
    list-style: none;
  }

  .offices li {
    display: grid;
    grid-template-columns: 2.5rem minmax(0, 1fr) auto;
    gap: 0.75rem;
    align-items: center;
    padding: 1rem 0;
    border-bottom: 1px solid ${t.line};
  }

  .n {
    ${mono};
    color: ${t.orange};
  }

  .offices h3 {
    ${tech};
    font-weight: 700;
    font-size: 1.6rem;
    line-height: 1;
  }

  .offices p {
    color: ${t.muted};
    font-size: 0.9rem;
  }

  .offices time {
    ${mono};
    font-size: 0.9rem;
  }

  @media (max-width: 900px) {
    grid-template-columns: minmax(0, 1fr);
  }
`;
