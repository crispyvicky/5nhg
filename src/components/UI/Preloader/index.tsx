'use client';
import Image from 'next/image';
import nhgLogo from '../../../../public/images/nhglogo-light.png';

import { Wrapper, Inner, LogoBox, SecondOverlay } from './styles';
import { Dispatch, SetStateAction, useEffect, useRef } from 'react';
import { gsap } from 'gsap';

const Preloader = ({
  setComplete,
}: {
  setComplete: Dispatch<SetStateAction<boolean>>;
}) => {
  const logoRef = useRef(null);
  const secondOverlayRef = useRef(null);
  const wrapperRef = useRef(null);

  useEffect(() => {
    if (document.hidden) {
      setComplete(true);
      return;
    }

    const context = gsap.context(() => {
      const tl = gsap.timeline();
      tl.from(logoRef.current, {
        scale: 0.7,
        opacity: 0,
        ease: 'back.out(1.7)',
        duration: 0.9,
      });
      tl.to(logoRef.current, {
        y: '-130%',
        ease: 'power3.inOut',
        duration: 0.6,
        delay: 0.25,
      });
      tl.to([wrapperRef.current, secondOverlayRef.current], {
        scaleY: 0,
        transformOrigin: 'top',
        ease: 'power4.inOut',
        duration: 1,
        stagger: 0.2,
        onComplete: () => {
          setComplete(true);
        },
      });
    });

    const failSafe = window.setTimeout(() => setComplete(true), 5000);

    return () => {
      window.clearTimeout(failSafe);
      context.revert();
    };
  }, [setComplete]);

  return (
    <>
      <Wrapper ref={wrapperRef}>
        <Inner>
          <LogoBox ref={logoRef}>
            <Image src={nhgLogo} alt="NHG Pharma" priority />
          </LogoBox>
        </Inner>
      </Wrapper>
      <SecondOverlay ref={secondOverlayRef}></SecondOverlay>
    </>
  );
};

export default Preloader;
