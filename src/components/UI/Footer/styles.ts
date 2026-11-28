'use client';

import Link from 'next/link';
import { styled, keyframes } from 'styled-components';

const scroll = keyframes`
  from { transform: translateX(0); }
  to { transform: translateX(-50%); }
`;

export const Wrapper = styled.footer`
  position: relative;
  margin-top: 5rem;
  overflow: hidden;
  background:
    radial-gradient(
      circle at 12% 0%,
      color-mix(in srgb, var(--emerald) 12%, transparent),
      transparent 34%
    ),
    var(--Background);
  border-top: 1px solid var(--border);
`;

export const MarqueeTrack = styled.div`
  overflow: hidden;
  width: 100%;
  border-bottom: 1px solid var(--border);
  mask-image: linear-gradient(
    90deg,
    transparent 0%,
    #000 8%,
    #000 92%,
    transparent 100%
  );
`;

export const Marquee = styled.div`
  display: flex;
  width: max-content;
  gap: 0;
  padding: 1rem 0;
  color: color-mix(in srgb, var(--link-color) 70%, transparent);
  font-size: 0.82rem;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  white-space: nowrap;
  will-change: transform;
  animation: ${scroll} 28s linear infinite;

  span {
    flex: none;
    padding-right: 2.5rem;
  }

  @media (max-width: 700px) {
    font-size: 0.72rem;
    letter-spacing: 0.12em;
    animation-duration: 22s;
  }
`;

export const Cta = styled.div`
  width: min(92%, 90rem);
  margin: 2.5rem auto 0;
  padding: clamp(2.25rem, 5vw, 3.5rem);
  display: grid;
  grid-template-columns: 1.5fr 0.9fr;
  gap: 2rem;
  align-items: end;
  border-radius: 1.75rem;
  border: 1px solid var(--soft-border);
  background:
    linear-gradient(
      120deg,
      color-mix(in srgb, var(--surface) 92%, var(--emerald) 8%),
      var(--surface)
    );

  @media (max-width: 860px) {
    grid-template-columns: 1fr;
  }
`;

export const CtaCopy = styled.div`
  h2 {
    font-size: clamp(1.85rem, 5vw, 3.6rem);
    font-weight: 400;
    line-height: 1.05;
    letter-spacing: -0.035em;
  }

  p {
    max-width: 34rem;
    margin-top: 1rem;
    color: var(--link-color);
    line-height: 1.65;
  }
`;

export const Eyebrow = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  margin-bottom: 1rem;
  color: var(--green);
  font-size: 0.74rem;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;

  &::before {
    content: '';
    width: 0.45rem;
    height: 0.45rem;
    border-radius: 50%;
    background: var(--emerald);
  }
`;

export const ContactStrip = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  align-items: flex-start;
`;

export const PrimaryLink = styled(Link)`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.95rem 1.45rem;
  border-radius: 999px;
  background: var(--green);
  color: var(--button-text);
  font-weight: 600;
  transition: transform 0.3s ease;

  &:hover {
    transform: translateY(-2px);
  }
`;

export const SecondaryLink = styled.a`
  color: var(--link-color);
  font-size: 0.95rem;

  &:hover {
    color: var(--emerald);
  }
`;

export const Main = styled.div`
  width: min(92%, 90rem);
  margin: 0 auto;
  padding: 3.5rem 0 2rem;

  @media (max-width: 700px) {
    padding: 2.5rem 0 1.5rem;
  }
`;

export const FooterGrid = styled.div`
  display: grid;
  grid-template-columns: 1.5fr 0.7fr 0.7fr 0.8fr;
  gap: 2rem;

  @media (max-width: 980px) {
    grid-template-columns: 1fr 1fr;
  }

  @media (max-width: 640px) {
    grid-template-columns: 1fr;
  }
`;

export const BrandBlock = styled.div`
  img {
    width: clamp(8.5rem, 12vw, 11rem);
    height: auto;
    display: block;
  }

  p {
    max-width: 26rem;
    margin-top: 1.1rem;
    color: var(--link-color);
    line-height: 1.6;
    font-size: 0.95rem;
  }
`;

export const OfficeRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.55rem;
  margin-top: 1.25rem;
`;

export const OfficeChip = styled.span`
  padding: 0.4rem 0.75rem;
  border-radius: 999px;
  border: 1px solid color-mix(in srgb, var(--emerald) 35%, var(--border));
  color: var(--emerald);
  font-size: 0.78rem;
  font-weight: 600;
  letter-spacing: 0.04em;
`;

export const LinkCol = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.7rem;

  h4 {
    margin-bottom: 0.25rem;
    color: var(--white);
    font-size: 0.78rem;
    font-weight: 700;
    letter-spacing: 0.1em;
    text-transform: uppercase;
  }

  a {
    width: fit-content;
    color: var(--link-color);
    font-size: 0.95rem;
    transition: color 0.25s ease;

    &:hover {
      color: var(--emerald);
    }
  }
`;

export const BottomBar = styled.div`
  width: min(92%, 90rem);
  margin: 0 auto;
  padding: 1.2rem 0 1.6rem;
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  border-top: 1px solid var(--border);
  color: var(--link-color);
  font-size: 0.84rem;

  @media (max-width: 700px) {
    flex-direction: column;
  }
`;
