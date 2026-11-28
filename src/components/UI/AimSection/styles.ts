'use client';

import { styled } from 'styled-components';

export const Wrapper = styled.section`
  position: relative;
  padding: 8.5rem 0 2rem;
  overflow: hidden;

  @media (max-width: 768px) {
    padding-top: 6rem;
  }
`;

export const MapField = styled.div`
  position: absolute;
  inset: 0;
  pointer-events: none;
  opacity: 0.55;
  background-image: radial-gradient(
    circle,
    color-mix(in srgb, var(--emerald) 55%, transparent) 1.15px,
    transparent 1.35px
  );
  background-size: 1.15rem 1.15rem;
  mask-image: radial-gradient(
    ellipse 70% 55% at 50% 42%,
    black 10%,
    transparent 72%
  );
`;

export const Glow = styled.div`
  position: absolute;
  width: 36rem;
  height: 22rem;
  top: 4rem;
  left: 50%;
  transform: translateX(-50%);
  border-radius: 50%;
  background: color-mix(in srgb, var(--emerald) 14%, transparent);
  filter: blur(6rem);
  pointer-events: none;
`;

export const Inner = styled.div`
  position: relative;
  z-index: 1;
  width: min(90%, 72rem);
  margin: 0 auto;
`;

export const Header = styled.div`
  text-align: center;
  max-width: 42rem;
  margin: 0 auto 4.5rem;

  h2 {
    font-size: clamp(2.75rem, 5vw, 4.25rem);
    font-weight: 600;
    letter-spacing: -0.04em;
    line-height: 1;
  }

  p {
    margin-top: 1rem;
    color: var(--link-color);
    font-size: 1.05rem;
    line-height: 1.65;
  }

  @media (max-width: 768px) {
    margin-bottom: 2.75rem;
  }
`;

export const Cards = styled.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 1.25rem;

  @media (max-width: 1024px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
  }
`;

export const Card = styled.article`
  position: relative;
  display: flex;
  flex-direction: column;
  min-height: 18.5rem;
  padding: 1.75rem 1.5rem 1.65rem;
  border: 1px solid var(--soft-border);
  border-radius: 0.35rem;
  background: var(--surface);
  box-shadow:
    0 1px 0 color-mix(in srgb, var(--white) 6%, transparent),
    0 18px 40px rgba(7, 16, 12, 0.06);
  overflow: hidden;
  transform-style: preserve-3d;
  will-change: transform;
  transition:
    border-color 0.45s ease,
    box-shadow 0.45s ease;

  html[data-theme='light'] & {
    box-shadow:
      0 1px 0 rgba(255, 255, 255, 0.9),
      0 18px 42px rgba(17, 23, 19, 0.07);
  }

  &:hover {
    border-color: color-mix(in srgb, var(--emerald) 45%, var(--border));
    box-shadow:
      0 1px 0 color-mix(in srgb, var(--white) 10%, transparent),
      0 28px 56px rgba(7, 16, 12, 0.12);
  }
`;

export const IconShell = styled.div`
  position: relative;
  width: 4.25rem;
  height: 4.75rem;
  margin-bottom: 2.75rem;
  display: grid;
  place-items: center;
  color: var(--green);
  background: color-mix(in srgb, var(--emerald) 18%, transparent);
  border-radius: 0.85rem 0.85rem 2.4rem 2.4rem;
  transition:
    transform 0.55s cubic-bezier(0.22, 1, 0.36, 1),
    background-color 0.4s ease;

  &::before {
    content: '';
    position: absolute;
    inset: 0.35rem;
    border-radius: 0.65rem 0.65rem 2rem 2rem;
    border: 1px solid color-mix(in srgb, var(--emerald) 28%, transparent);
  }

  svg {
    width: 1.85rem;
    height: 1.85rem;
    stroke: currentColor;
    fill: none;
    stroke-width: 1.55;
    stroke-linecap: round;
    stroke-linejoin: round;
  }

  ${Card}:hover & {
    transform: translateY(-0.4rem) scale(1.04);
    background: color-mix(in srgb, var(--emerald) 26%, transparent);
  }
`;

export const Title = styled.h3`
  margin-top: auto;
  font-size: clamp(1.2rem, 1.5vw, 1.45rem);
  font-weight: 700;
  line-height: 1.2;
  letter-spacing: -0.02em;
`;

export const Detail = styled.p`
  margin-top: 0.7rem;
  color: var(--link-color);
  font-size: 0.92rem;
  line-height: 1.55;
  max-width: 16rem;
  opacity: 0.92;
`;
