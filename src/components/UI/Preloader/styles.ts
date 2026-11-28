'use client';
import { styled } from 'styled-components';

export const Wrapper = styled.div`
  background: #070606;
  color: #fff;
  position: fixed;
  height: 100vh;
  width: 100vw;
  z-index: 9999;
  top: 0;
  left: 0;
  bottom: 0;
  right: 0;
  display: flex;
  align-items: center;
  justify-content: center;
`;

export const Inner = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
`;

export const LogoBox = styled.div`
  display: flex;

  img {
    width: clamp(9rem, 18vw, 15rem);
    height: auto;
  }

  @media (max-width: 768px) {
    img {
      width: 9rem;
    }
  }
`;

export const SecondOverlay = styled.div`
  background: var(--emerald);
  position: fixed;
  height: 100vh;
  width: 100vw;
  z-index: 9990;
  top: 0;
  left: 0;
  bottom: 0;
  right: 0;
`;
