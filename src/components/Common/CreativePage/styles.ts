'use client';

import { styled } from 'styled-components';

export const PageRoot = styled.main`
  overflow-x: clip;
  padding-bottom: 4rem;
`;

export const Hero = styled.section`
  position: relative;
  width: min(94%, 94rem);
  min-height: clamp(28rem, 72vh, 42rem);
  margin: 6.5rem auto 0;
  border-radius: 1.75rem;
  overflow: hidden;
  border: 1px solid var(--soft-border);

  @media (max-width: 768px) {
    min-height: 26rem;
    margin-top: 5.5rem;
  }
`;

export const HeroMedia = styled.div`
  position: absolute;
  inset: 0;
  overflow: hidden;

  img {
    object-fit: cover;
  }
`;

export const HeroShade = styled.div`
  position: absolute;
  inset: 0;
  background: linear-gradient(
    115deg,
    rgba(7, 6, 6, 0.88) 0%,
    rgba(7, 6, 6, 0.55) 48%,
    rgba(7, 22, 14, 0.28) 100%
  );
`;

export const HeroCopy = styled.div`
  position: relative;
  z-index: 2;
  max-width: 42rem;
  padding: clamp(2rem, 6vw, 5rem);

  span {
    display: inline-flex;
    align-items: center;
    gap: 0.55rem;
    margin-bottom: 1.1rem;
    color: var(--emerald);
    font-size: 0.78rem;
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
  }

  h1 {
    color: #fff;
    font-size: clamp(2rem, 6vw, 4.6rem);
    font-weight: 400;
    line-height: 1.05;
    letter-spacing: -0.035em;
  }

  p {
    max-width: 34rem;
    margin-top: 1.2rem;
    color: rgba(255, 255, 255, 0.78);
    font-size: clamp(0.95rem, 1.4vw, 1.2rem);
    line-height: 1.65;
  }

  @media (max-width: 768px) {
    padding: 1.75rem 1.35rem 2rem;
  }
`;

export const AccentLine = styled.div`
  width: min(8rem, 30%);
  height: 2px;
  margin: 1.5rem 0 0;
  background: var(--emerald);
  transform-origin: left center;
`;

export const Split = styled.section`
  width: min(92%, 90rem);
  margin: clamp(4rem, 8vw, 7rem) auto 0;
  display: grid;
  grid-template-columns: 1.05fr 0.95fr;
  gap: clamp(1.5rem, 4vw, 3.5rem);
  align-items: center;

  &.reverse {
    grid-template-columns: 0.95fr 1.05fr;
  }

  @media (max-width: 900px) {
    grid-template-columns: 1fr;

    &.reverse {
      grid-template-columns: 1fr;
    }
  }
`;

export const SplitCopy = styled.div`
  h2 {
    font-size: clamp(1.8rem, 3.5vw, 3rem);
    font-weight: 400;
    line-height: 1.1;
    letter-spacing: -0.03em;
  }

  p {
    margin-top: 1rem;
    color: var(--link-color);
    font-size: 1.05rem;
    line-height: 1.7;
    max-width: 36rem;
  }
`;

export const SplitMedia = styled.div`
  position: relative;
  min-height: clamp(22rem, 48vw, 34rem);
  border-radius: 1.5rem;
  overflow: hidden;
  border: 1px solid var(--soft-border);

  img {
    object-fit: cover;
  }

  @media (max-width: 900px) {
    min-height: 18rem;
    order: -1;
  }
`;

export const CardGrid = styled.div`
  width: min(92%, 90rem);
  margin: clamp(3.5rem, 7vw, 6rem) auto 0;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1rem;
  perspective: 1000px;

  @media (max-width: 960px) {
    grid-template-columns: 1fr;
  }
`;

export const FeatureCard = styled.article`
  padding: 1.6rem;
  border-radius: 1.25rem;
  border: 1px solid var(--soft-border);
  background: color-mix(in srgb, var(--surface) 94%, var(--emerald) 6%);
  min-height: 14rem;
  transform-style: preserve-3d;

  h3 {
    font-size: 1.25rem;
    font-weight: 600;
    margin-bottom: 0.7rem;
  }

  p {
    color: var(--link-color);
    line-height: 1.6;
    font-size: 0.95rem;
  }
`;

export const PillRow = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: 0.55rem;
  margin-top: 1.4rem;
  list-style: none;
  padding: 0;

  li {
    padding: 0.45rem 0.85rem;
    border-radius: 999px;
    border: 1px solid var(--border);
    color: var(--link-color);
    font-size: 0.82rem;
  }
`;

export const Band = styled.section`
  width: min(92%, 90rem);
  margin: clamp(4rem, 8vw, 7rem) auto 0;
  padding: clamp(2rem, 5vw, 3.5rem);
  border-radius: 1.75rem;
  border: 1px solid var(--soft-border);
  background:
    radial-gradient(
      circle at 100% 0%,
      color-mix(in srgb, var(--emerald) 16%, transparent),
      transparent 40%
    ),
    var(--surface);

  h2 {
    font-size: clamp(1.8rem, 3.4vw, 2.8rem);
    font-weight: 400;
    max-width: 34rem;
    line-height: 1.12;
  }

  p {
    margin-top: 1rem;
    max-width: 40rem;
    color: var(--link-color);
    line-height: 1.7;
  }
`;

export const ProductRail = styled.div`
  width: min(92%, 90rem);
  margin: clamp(3rem, 6vw, 5rem) auto 0;
  display: grid;
  gap: 1.25rem;
`;

export const ProductPanel = styled.article`
  display: grid;
  grid-template-columns: 0.9fr 1.1fr;
  gap: 1rem;
  padding: 1rem;
  border-radius: 1.5rem;
  border: 1px solid var(--soft-border);
  background: color-mix(in srgb, var(--surface) 96%, var(--emerald) 4%);

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
    padding: 0.85rem;
  }
`;

export const ProductMedia = styled.div`
  position: relative;
  min-height: 18rem;
  border-radius: 1.15rem;
  overflow: hidden;

  img {
    object-fit: cover;
  }

  @media (max-width: 900px) {
    min-height: 14rem;
  }
`;

export const ProductCopy = styled.div`
  padding: 1rem 1rem 1rem 0.5rem;
  display: flex;
  flex-direction: column;
  justify-content: center;

  span {
    color: var(--green);
    font-size: 0.75rem;
    font-weight: 700;
    letter-spacing: 0.14em;
    text-transform: uppercase;
  }

  h3 {
    margin-top: 0.55rem;
    font-size: clamp(1.35rem, 2.5vw, 2.1rem);
    font-weight: 500;
  }

  p {
    margin-top: 0.8rem;
    color: var(--link-color);
    line-height: 1.65;
  }

  @media (max-width: 900px) {
    padding: 0.75rem 0.35rem 0.5rem;
  }
`;

export const ContactLayout = styled.section`
  width: min(92%, 90rem);
  margin: clamp(3rem, 6vw, 5rem) auto 0;
  display: grid;
  grid-template-columns: 1.05fr 0.95fr;
  gap: 1.25rem;

  @media (max-width: 960px) {
    grid-template-columns: 1fr;
  }
`;

export const FormCard = styled.form`
  display: grid;
  gap: 0.85rem;
  padding: 1.6rem;
  border-radius: 1.4rem;
  border: 1px solid var(--soft-border);
  background: var(--surface);

  label {
    display: grid;
    gap: 0.35rem;
    color: var(--link-color);
    font-size: 0.85rem;
  }

  input,
  textarea,
  select {
    width: 100%;
    padding: 0.85rem 1rem;
    border-radius: 0.75rem;
    border: 1px solid var(--border);
    background: color-mix(in srgb, var(--Background) 82%, transparent);
    color: var(--white);
    font: inherit;
  }

  textarea {
    min-height: 8rem;
    resize: vertical;
  }

  button {
    margin-top: 0.3rem;
    padding: 0.95rem 1.2rem;
    border: 0;
    border-radius: 999px;
    background: var(--green);
    color: var(--button-text);
    font-weight: 600;
    cursor: pointer;
    min-height: 3rem;
  }

  @media (max-width: 960px) {
    padding: 1.25rem;
  }
`;

export const SideVisual = styled.div`
  position: relative;
  min-height: 28rem;
  border-radius: 1.4rem;
  overflow: hidden;
  border: 1px solid var(--soft-border);

  img {
    object-fit: cover;
  }

  @media (max-width: 960px) {
    min-height: 18rem;
  }
`;

export const SideOverlay = styled.div`
  position: absolute;
  inset: auto 1rem 1rem 1rem;
  padding: 1.1rem;
  border-radius: 1rem;
  background: rgba(7, 6, 6, 0.72);
  backdrop-filter: blur(10px);
  color: #fff;

  h3 {
    font-size: 1.15rem;
    margin-bottom: 0.45rem;
  }

  p,
  a {
    color: rgba(255, 255, 255, 0.78);
    font-size: 0.92rem;
    line-height: 1.55;
  }

  a {
    color: var(--emerald);
  }

  @media (max-width: 960px) {
    inset: auto 0.75rem 0.75rem 0.75rem;
    padding: 0.9rem;
  }
`;

export const RevealStage = styled.section`
  position: relative;
  height: 240vh;
  margin-top: clamp(3rem, 7vw, 6rem);

  @media (max-width: 768px) {
    height: 180vh;
    margin-top: 3rem;
  }
`;

export const RevealSticky = styled.div`
  height: 100vh;
  display: grid;
  place-items: center;
  overflow: hidden;

  @media (max-width: 768px) {
    height: 100svh;
  }
`;

export const RevealFrame = styled.div`
  position: relative;
  width: min(94%, 94rem);
  height: min(78vh, 46rem);
  overflow: hidden;
  border-radius: 1.75rem;
  border: 1px solid var(--soft-border);
  clip-path: inset(18% 28% 18% 28% round 1.5rem);
  will-change: clip-path;

  img {
    object-fit: cover;
  }

  @media (max-width: 768px) {
    width: min(92%, 94rem);
    height: min(62svh, 28rem);
    border-radius: 1.25rem;
    clip-path: inset(14% 10% 14% 10% round 1.1rem);
  }
`;

export const RevealShade = styled.div`
  position: absolute;
  inset: 0;
  background: linear-gradient(
    180deg,
    rgba(7, 6, 6, 0.15) 0%,
    rgba(7, 6, 6, 0.55) 55%,
    rgba(7, 6, 6, 0.82) 100%
  );
  pointer-events: none;
`;

export const RevealCopy = styled.div`
  position: absolute;
  inset: auto 0 12% 0;
  z-index: 2;
  padding: 0 clamp(1.25rem, 4vw, 3.5rem);
  text-align: center;
  color: #fff;

  span {
    display: inline-block;
    margin-bottom: 0.85rem;
    color: var(--emerald);
    font-size: 0.76rem;
    font-weight: 700;
    letter-spacing: 0.16em;
    text-transform: uppercase;
  }

  h2 {
    font-size: clamp(1.65rem, 5.5vw, 4.2rem);
    font-weight: 400;
    line-height: 1.08;
    letter-spacing: -0.035em;
    max-width: 16ch;
    margin: 0 auto;
  }

  p {
    max-width: 36rem;
    margin: 1rem auto 0;
    color: rgba(255, 255, 255, 0.78);
    font-size: clamp(0.9rem, 1.4vw, 1.15rem);
    line-height: 1.6;
  }

  @media (max-width: 768px) {
    inset: auto 0 8% 0;
    padding: 0 1rem;
  }
`;
