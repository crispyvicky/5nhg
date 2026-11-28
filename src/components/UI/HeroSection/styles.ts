'use client';
import { styled } from 'styled-components';
import hero_background from '../../../../public/images/grid_background.png';

export const Wrapper = styled.section`
  margin-top: clamp(4.5rem, 7vw, 6.25rem);
`;

export const Inner = styled.div`
  background: url(${hero_background.src}) no-repeat;
  display: flex;
  flex-direction: column;
  align-items: center;
  max-width: 56rem;
  width: 90%;
  margin: 0 auto;
  text-align: center;
  background-position: top center;
  background-size: contain;

  html[data-theme='light'] & {
    background-image:
      linear-gradient(rgba(35, 139, 77, 0.14) 1px, transparent 1px),
      linear-gradient(90deg, rgba(35, 139, 77, 0.14) 1px, transparent 1px);
    background-size: 3rem 3rem;
    background-position: center;
    border-radius: 1.5rem;
    box-shadow: inset 0 0 0 1px rgba(17, 23, 19, 0.04);
  }
`;

export const Pill = styled.div`
  display: flex;
  padding: 0.35rem 0.7rem;
  justify-content: center;
  align-items: center;
  gap: 0.5rem;
  border-radius: 6.25rem;
  border: 1px solid var(--border);
  background: var(--glass);
  backdrop-filter: blur(10px);
  margin-bottom: 0.85rem;

  img {
    filter: var(--icon-filter);
  }

  span {
    color: var(--light-gray);
    font-size: 0.875rem;
    font-weight: 400;
  }
`;

export const HeroTextContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  padding-bottom: 1.5rem;

  h1 {
    font-size: clamp(2.5rem, 4.2vw, 3.75rem);
    font-weight: 400;
    line-height: 1.08;
    letter-spacing: -0.02em;
    word-spacing: 0.06em;
    white-space: nowrap;
  }

  p {
    max-width: 36rem;
    color: var(--link-color);
    font-size: clamp(0.95rem, 1.15vw, 1.125rem);
    font-weight: 400;
    line-height: 1.45;
    margin: 0 auto;
    white-space: nowrap;
  }

  @media (max-width: 768px) {
    gap: 0.85rem;
    padding-bottom: 1.25rem;
    h1 {
      font-size: 2rem;
      font-weight: 400;
      line-height: 1.12;
      word-spacing: normal;
      white-space: normal;
    }

    p {
      font-size: 0.95rem;
      line-height: 1.45;
      white-space: normal;
    }
  }
`;
