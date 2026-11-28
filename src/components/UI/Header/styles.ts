'use client';
import { styled } from 'styled-components';

export const Wrapper = styled.header`
  position: sticky;
  top: 0;
  z-index: 100;
  padding: 1rem 0;
  border-bottom: 0.5px solid var(--border);
  background: color-mix(in srgb, var(--Background) 88%, transparent);
  backdrop-filter: blur(16px);
  transition:
    background-color 0.4s ease,
    border-color 0.4s ease;

  @media (max-width: 768px) {
    padding: 0.75rem 0;
  }
`;

export const Inner = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  width: 90%;
  max-width: 1440px;
  margin: 0 auto;
`;

export const LogoContainer = styled.div`
  a {
    display: inline-flex;
  }

  img {
    width: 7.5rem;
    height: auto;
    display: block;
  }

  @media (max-width: 768px) {
    img {
      width: 6.25rem;
    }
  }
`;

export const BurgerMenu = styled.button<{ $open: boolean }>`
  display: none;
  width: 2.75rem;
  height: 2.75rem;
  border: 1px solid var(--border);
  border-radius: 0.75rem;
  background: var(--surface);
  cursor: pointer;
  place-items: center;
  gap: 0.28rem;
  padding: 0;
  flex-direction: column;
  z-index: 110;

  span {
    display: block;
    width: 1.15rem;
    height: 2px;
    border-radius: 999px;
    background: var(--white);
    transition:
      transform 0.3s ease,
      opacity 0.2s ease;
  }

  ${({ $open }) =>
    $open &&
    `
    span:nth-child(1) {
      transform: translateY(6px) rotate(45deg);
    }
    span:nth-child(2) {
      opacity: 0;
    }
    span:nth-child(3) {
      transform: translateY(-6px) rotate(-45deg);
    }
  `}

  @media (max-width: 900px) {
    display: flex;
  }
`;

export const Nav = styled.nav`
  display: flex;
  align-items: center;
  gap: 2.5rem;
  position: relative;

  a {
    color: var(--link-color);
    font-size: 1rem;
    font-weight: 400;
  }

  @media (max-width: 900px) {
    display: none;
  }
`;

export const CallToActions = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;

  @media (max-width: 900px) {
    display: none;
  }
`;

export const MobileBackdrop = styled.div<{ $open: boolean }>`
  display: none;

  @media (max-width: 900px) {
    display: block;
    position: fixed;
    inset: 0;
    z-index: 90;
    background: rgba(7, 6, 6, 0.55);
    opacity: ${({ $open }) => ($open ? 1 : 0)};
    pointer-events: ${({ $open }) => ($open ? 'auto' : 'none')};
    transition: opacity 0.3s ease;
  }
`;

export const MobilePanel = styled.div<{ $open: boolean }>`
  display: none;

  @media (max-width: 900px) {
    display: flex;
    flex-direction: column;
    gap: 1.75rem;
    position: absolute;
    top: calc(100% + 0.35rem);
    right: 5%;
    left: 5%;
    z-index: 105;
    padding: 1.35rem 1.25rem 1.5rem;
    border-radius: 1.25rem;
    border: 1px solid var(--soft-border);
    background: color-mix(in srgb, var(--surface) 96%, var(--emerald) 4%);
    box-shadow: 0 1.5rem 3rem rgba(7, 16, 12, 0.28);
    transform: ${({ $open }) =>
      $open ? 'translateY(0) scale(1)' : 'translateY(-0.5rem) scale(0.98)'};
    opacity: ${({ $open }) => ($open ? 1 : 0)};
    pointer-events: ${({ $open }) => ($open ? 'auto' : 'none')};
    transition:
      opacity 0.28s ease,
      transform 0.28s cubic-bezier(0.22, 1, 0.36, 1);
  }
`;

export const MobileLinks = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.35rem;

  a {
    display: block;
    padding: 0.85rem 0.65rem;
    border-radius: 0.75rem;
    color: var(--white);
    font-size: 1.1rem;
    font-weight: 500;
    transition: background-color 0.2s ease;

    &:active,
    &:hover {
      background: color-mix(in srgb, var(--emerald) 12%, transparent);
    }
  }
`;

export const MobileActions = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding-top: 0.35rem;
  border-top: 1px solid var(--soft-border);
`;

export const ThemeToggle = styled.button<{ $isLight: boolean }>`
  position: relative;
  width: 3.25rem;
  height: 1.85rem;
  padding: 0.18rem;
  border: 1px solid var(--border);
  border-radius: 999px;
  background: var(--surface);
  color: var(--white);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: space-between;
  isolation: isolate;
  transition:
    background-color 0.35s ease,
    border-color 0.35s ease;

  &::before {
    content: '';
    position: absolute;
    z-index: -1;
    top: 0.18rem;
    left: 0.18rem;
    width: 1.35rem;
    height: 1.35rem;
    border-radius: 50%;
    background: var(--emerald);
    transform: translateX(${({ $isLight }) => ($isLight ? '0' : '1.34rem')});
    transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1);
    box-shadow: 0 0.25rem 0.8rem rgba(43, 137, 46, 0.24);
  }

  span {
    width: 1.35rem;
    height: 1.35rem;
    display: grid;
    place-items: center;
    font-size: 0.82rem;
    line-height: 1;
    color: ${({ $isLight }) =>
      $isLight ? 'var(--on-accent)' : 'var(--link-color)'};

    &:last-child {
      color: ${({ $isLight }) =>
        $isLight ? 'var(--link-color)' : 'var(--on-accent)'};
    }
  }

  &:focus-visible {
    outline: 2px solid var(--emerald);
    outline-offset: 3px;
  }
`;


