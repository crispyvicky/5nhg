'use client';
import { styled } from 'styled-components';
import grid_background from '../../../../public/images/solutions_card_grid.png';

export const Wrapper = styled.section``;

export const Inner = styled.div`
  max-width: 1440px;
  width: 90%;
  margin: 12.38rem auto 0;

  @media (max-width: 768px) {
    margin-top: 6.44rem;
  }
`;

export const Header = styled.header`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1.5rem;
  text-align: center;
  max-width: 56rem;
  margin: 0 auto 6.75rem;

  h1 {
    font-size: clamp(2.25rem, 6vw, 4.75rem);
    font-weight: 400;
    line-height: 1.08;
  }

  p {
    max-width: 41.75rem;
    color: var(--link-color);
    font-size: clamp(1rem, 1.5vw, 1.25rem);
    font-weight: 400;
    line-height: 1.6;
  }

  @media (max-width: 768px) {
    margin-bottom: 3.5rem;
  }
`;

export const ImageCtn = styled.div`
  margin: 1.75rem auto 0;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 15.5rem;
  width: 100%;
  padding: 1.5rem 1.25rem 0.75rem;
  z-index: 1;
  overflow: visible;

  @media (max-width: 768px) {
    margin: 1.25rem auto 0;
    min-height: 13rem;
    padding: 1rem 0.85rem 0.25rem;
  }
`;

export const Stack = styled.div`
  position: relative;
  width: min(100%, 26rem);
  height: 14.25rem;
  overflow: visible;

  @media (max-width: 768px) {
    width: 94%;
    height: 12.25rem;
  }
`;

export const FrontShot = styled.div`
  position: absolute;
  inset: 6% 16% 10% 6%;
  z-index: 2;
  border-radius: 1.15rem;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.18);
  box-shadow: 0 1.1rem 2.4rem rgba(7, 16, 12, 0.22);
  transform: translate3d(0, 0, 0) rotate(-1.2deg);
  transition:
    transform 0.55s cubic-bezier(0.22, 1, 0.36, 1),
    z-index 0s linear 0.15s,
    box-shadow 0.45s ease;

  img {
    object-fit: cover;
  }
`;

export const BackShot = styled.div`
  position: absolute;
  inset: 12% 4% 6% 30%;
  z-index: 1;
  border-radius: 1.15rem;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.14);
  box-shadow: 0 0.9rem 2rem rgba(7, 16, 12, 0.16);
  transform: translate3d(8%, 4%, 0) rotate(6deg) scale(0.94);
  transition:
    transform 0.55s cubic-bezier(0.22, 1, 0.36, 1),
    z-index 0s,
    box-shadow 0.45s ease,
    filter 0.45s ease;
  filter: brightness(0.92);

  img {
    object-fit: cover;
  }
`;

export const Tag = styled.span`
  position: absolute;
  top: 0.75rem;
  left: 0.75rem;
  z-index: 3;
  padding: 0.35rem 0.7rem;
  border-radius: 999px;
  border: 1px solid color-mix(in srgb, var(--emerald) 55%, transparent);
  background: rgba(7, 6, 6, 0.78);
  color: #fff;
  font-size: 0.68rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  backdrop-filter: blur(8px);
`;

export const TextCtn = styled.div`
  padding: 2.25rem;
  padding-top: 2rem;
  max-width: 100%;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-top: auto;

  h2 {
    font-size: clamp(1.45rem, 2vw, 2rem);
    font-weight: 500;
    line-height: 1.2;
  }

  p {
    color: var(--link-color);
    font-size: 1rem;
    font-weight: 400;
    line-height: 1.5rem;
  }

  @media (max-width: 768px) {
    padding: 1.5rem;
    h2 {
      font-size: 1.5rem;
    }
  }
`;

export const Offers = styled.div<{ $ratio?: '70-30' | '40-60' }>`
  display: grid;
  align-items: stretch;
  gap: 2rem;
  grid-template-columns: ${({ $ratio }) =>
    $ratio === '40-60' ? '2fr 3fr' : '7fr 3fr'};

  &:last-child {
    margin-top: 2rem;
  }

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
  }
`;

export const OfferCard = styled.div`
  overflow: hidden;
  min-height: 31.25rem;
  border-radius: 0.75rem;
  border: 1px solid var(--soft-border);
  display: flex;
  flex-direction: column;
  background: url(${grid_background.src}) var(--surface) no-repeat;
  box-shadow: 0 1.5rem 4rem rgba(7, 16, 12, 0.06);
  transition:
    background-color 0.4s ease,
    border-color 0.4s ease;

  html[data-theme='light'] & {
    background-image:
      linear-gradient(rgba(35, 139, 77, 0.08) 1px, transparent 1px),
      linear-gradient(90deg, rgba(35, 139, 77, 0.08) 1px, transparent 1px);
    background-size: 3rem 3rem;
  }

  @media (max-width: 900px) {
    min-height: 26rem;
  }

  @media (hover: hover) and (pointer: fine) {
    &:hover {
      ${BackShot} {
        z-index: 3;
        filter: brightness(1);
        box-shadow: 0 1.4rem 2.8rem rgba(7, 16, 12, 0.28);
        transform: translate3d(-2%, -8%, 0) rotate(-2deg) scale(1.03);
      }

      ${FrontShot} {
        z-index: 1;
        box-shadow: 0 0.7rem 1.5rem rgba(7, 16, 12, 0.14);
        transform: translate3d(8%, 10%, 0) rotate(4deg) scale(0.93);
      }
    }
  }

  @media (hover: none) {
    &:active {
      ${BackShot} {
        z-index: 3;
        filter: brightness(1);
        transform: translate3d(-2%, -6%, 0) rotate(-2deg) scale(1.02);
      }

      ${FrontShot} {
        z-index: 1;
        transform: translate3d(6%, 8%, 0) rotate(3deg) scale(0.94);
      }
    }
  }
`;
