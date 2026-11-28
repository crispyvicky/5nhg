'use client';
import Image from 'next/image';
import { styled } from 'styled-components';

export const Wrapper = styled.section`
  padding-top: 7.5rem;

  @media (max-width: 768px) {
    padding-top: 6rem;
  }
`;

export const Inner = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 90%;
  max-width: 1440px;
  margin: 0 auto;
`;

export const Header = styled.header`
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  max-width: 56rem;
  margin: 0 auto 7.38rem;

  h3 {
    color: var(--emerald);
    font-size: 1.125rem;
    font-weight: 500;
    text-transform: uppercase;
    margin-bottom: 1rem;
  }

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

export const HeaderMainText = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1.5rem;

  @media (max-width: 768px) {
    gap: 1rem;
  }
`;

export const CardsContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  margin-bottom: 7.77rem;
  width: 100%;
  min-height: 22rem;

  @media (max-width: 768px) {
    min-height: 0;
    margin-bottom: 3.5rem;
    gap: 0.75rem;
    overflow-x: auto;
    overflow-y: visible;
    justify-content: flex-start;
    padding: 0.5rem 0.25rem 1rem;
    -webkit-overflow-scrolling: touch;
    scroll-snap-type: x mandatory;
  }
`;

export const LeftImage = styled(Image)`
  width: 21.875rem;
  height: 13.875rem;
  transform: rotate(270deg);
  position: absolute;
  top: 64px;
  transition: transform 0.3s cubic-bezier(0.39, 0.575, 0.565, 1);

  &.active {
    transform: rotate(70.281deg) translate(-50%, 60%);
    top: 60%;
  }

  @media (max-width: 768px) {
    position: relative;
    top: auto;
    width: 9.5rem;
    height: 14.5rem;
    flex: none;
    transform: none;
    border-radius: 1rem;
    object-fit: cover;
    scroll-snap-align: center;

    &.active {
      transform: none;
      top: auto;
    }
  }
`;

export const MiddleImage = styled(Image)`
  width: 13.875rem;
  height: 21.9375rem;
  position: relative;
  z-index: 3;
  cursor: pointer;

  @media (max-width: 768px) {
    width: 9.5rem;
    height: 14.5rem;
    flex: none;
    border-radius: 1rem;
    object-fit: cover;
    scroll-snap-align: center;
  }
`;

export const RightImage = styled(Image)`
  width: 21.875rem;
  height: 13.875rem;
  transform: rotate(90deg);
  top: 65px;
  position: absolute;
  transition: transform 0.3s cubic-bezier(0.39, 0.575, 0.565, 1);

  &.active {
    transform: rotate(-70.281deg) translate(50%, 60%);
    top: 60%;
  }

  @media (max-width: 768px) {
    position: relative;
    top: auto;
    width: 9.5rem;
    height: 14.5rem;
    flex: none;
    transform: none;
    border-radius: 1rem;
    object-fit: cover;
    scroll-snap-align: center;

    &.active {
      transform: none;
      top: auto;
    }
  }
`;