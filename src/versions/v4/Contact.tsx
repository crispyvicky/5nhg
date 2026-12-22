'use client';

import styled from 'styled-components';
import { company } from '@/brand/tokens';
import EnquiryForm from '@/components/shared/EnquiryForm';
import { images } from '@/content/images';
import { contact } from '@/content/pages';
import { offices } from '@/content/site';
import { LocalTime, Photo } from '../shared';
import PageHero from './PageHero';
import { Box, grotesk, Hi, italic, Pic, t, Tag, Wrap } from './ui';

const img = images.v4;

export default function Contact() {
  return (
    <>
      <PageHero
        index="(Contact)"
        title={
          <>
            Tell us what you <Hi>need.</Hi>
          </>
        }
        body={contact.body}
      />
      <Sec aria-label="Enquiry">
        <Wrap className="grid">
          <Box className="formBox">
            <Tag as="h2">(Form) Send an enquiry</Tag>
            <EnquiryForm className="form" submitLabel="Send enquiry →" />
          </Box>
          <div className="side">
            <Pic className="ph">
              <Photo img={img.contactHero} sizes="(max-width: 900px) 96vw, 40vw" />
            </Pic>
            <Box className="direct">
              <Tag as="h2">{contact.direct.title}</Tag>
              <p>{contact.direct.body}</p>
              <a href={`mailto:${company.email}`}>{company.email}</a>
            </Box>
            <ul className="offices">
              {offices.map((o) => (
                <li key={o.city}>
                  <span className="c">{o.city}</span>
                  <LocalTime tz={o.tz} />
                </li>
              ))}
            </ul>
          </div>
        </Wrap>
      </Sec>
    </>
  );
}

const Sec = styled.section`
  padding-bottom: clamp(4rem, 8vw, 7rem);

  .grid {
    display: grid;
    grid-template-columns: 1.15fr 0.85fr;
    gap: 1.5rem;
    align-items: start;
  }

  .formBox {
    padding: clamp(1.5rem, 3vw, 2.5rem);
    box-shadow: 12px 12px 0 #111;

    h2 {
      display: block;
      margin-bottom: 1.5rem;
    }
  }

  .form {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 1.25rem;
  }

  [data-field] {
    display: grid;
    gap: 0.4rem;
  }

  [data-field]:nth-of-type(4),
  [data-field]:nth-of-type(5),
  [data-submit],
  [data-status] {
    grid-column: 1 / -1;
  }

  label {
    font-family: var(--font-display), sans-serif;
    font-weight: 800;
    font-stretch: 115%;
    text-transform: uppercase;
    font-size: 0.85rem;
  }

  input,
  select,
  textarea {
    width: 100%;
    min-height: 54px;
    padding: 0.8rem 1rem;
    border: ${t.border};
    border-radius: 0;
    background: #fff;
    font-size: 1.05rem;

    &:focus {
      outline: none;
      background: #fff8f3;
      box-shadow: 5px 5px 0 ${t.accent};
    }
  }

  textarea {
    resize: vertical;
  }

  [data-invalid='true'] :is(input, textarea) {
    background: #ffe9e3;
  }

  [data-hint] {
    font-size: 0.88rem;
    color: ${t.muted};
  }

  [data-error] {
    justify-self: start;
    padding: 0.2rem 0.5rem;
    background: #111;
    color: #fff;
    font-weight: 600;
    font-size: 0.88rem;
  }

  [data-submit] {
    justify-self: start;
    min-height: 58px;
    padding: 0 2rem;
    border: ${t.border};
    background: ${t.accent};
    font-family: var(--font-display), sans-serif;
    font-weight: 800;
    font-stretch: 115%;
    text-transform: uppercase;
    box-shadow: 6px 6px 0 #111;
    transition: transform 0.15s steps(2), box-shadow 0.15s steps(2);

    &:hover {
      transform: translate(6px, 6px);
      box-shadow: 0 0 0 #111;
    }
  }

  [data-status] {
    font-weight: 600;
  }

  .side {
    display: grid;
    gap: 1.5rem;
  }

  .ph {
    aspect-ratio: 4 / 3;
  }

  .direct {
    padding: 1.5rem;
    display: grid;
    gap: 0.75rem;
    background: ${t.accent};

    a {
      ${italic};
      font-size: clamp(1.5rem, 2.6vw, 2.2rem);
      text-decoration: underline;
      text-decoration-thickness: 2px;
      word-break: break-all;
    }
  }

  .offices {
    list-style: none;
    border: ${t.border};
    background: ${t.paper};

    li {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 1rem 1.25rem;

      & + li {
        border-top: ${t.border};
      }
    }

    .c {
      ${grotesk};
      font-size: 1.6rem;
    }

    time {
      font-family: var(--font-mono), monospace;
      background: #111;
      color: ${t.bg};
      padding: 0.2rem 0.5rem;
    }
  }

  @media (max-width: 900px) {
    .grid {
      grid-template-columns: 1fr;
    }

    .form {
      grid-template-columns: 1fr;
    }
  }
`;
