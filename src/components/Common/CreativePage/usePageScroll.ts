'use client';

import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function usePageScroll(rootRef: React.RefObject<HTMLElement | null>) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const mobile = window.matchMedia('(max-width: 768px)').matches;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
      .matches;

    const ctx = gsap.context(() => {
      if (reduceMotion) {
        gsap.set(root.querySelectorAll('[data-reveal], [data-pin-copy], [data-card], [data-open-copy]'), {
          clearProps: 'all',
          opacity: 1,
          y: 0,
        });
        gsap.set(root.querySelectorAll('[data-open-frame]'), {
          clipPath: 'inset(0% 0% 0% 0% round 1.25rem)',
        });
        return;
      }

      gsap.fromTo(
        root.querySelectorAll('[data-reveal]'),
        { y: mobile ? 36 : 64, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: mobile ? 0.8 : 1,
          ease: 'power3.out',
          stagger: 0.08,
          scrollTrigger: {
            trigger: root,
            start: 'top 85%',
          },
        }
      );

      root.querySelectorAll('[data-parallax]').forEach((el) => {
        const target =
          (el.querySelector('img') as HTMLElement | null) || (el as HTMLElement);
        gsap.fromTo(
          target,
          { yPercent: mobile ? -6 : -10, scale: mobile ? 1.08 : 1.12 },
          {
            yPercent: mobile ? 6 : 10,
            scale: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: el,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      });

      root.querySelectorAll('[data-pin-copy]').forEach((el) => {
        gsap.fromTo(
          el,
          { y: mobile ? 24 : 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: mobile ? 0.85 : 1.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
            },
          }
        );
      });

      root.querySelectorAll('[data-line]').forEach((el) => {
        gsap.fromTo(
          el,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 1.1,
            ease: 'power3.out',
            transformOrigin: 'left center',
            scrollTrigger: {
              trigger: el,
              start: 'top 90%',
            },
          }
        );
      });

      root.querySelectorAll('[data-card]').forEach((el, i) => {
        gsap.fromTo(
          el,
          { y: mobile ? 40 : 80, opacity: 0, rotateX: mobile ? 0 : 8 },
          {
            y: 0,
            opacity: 1,
            rotateX: 0,
            duration: 0.85,
            delay: i * 0.04,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 90%',
            },
          }
        );
      });

      root.querySelectorAll('[data-open-stage]').forEach((stage) => {
        const sticky = stage.querySelector('[data-open-sticky]');
        const frame = stage.querySelector('[data-open-frame]');
        const copy = stage.querySelector('[data-open-copy]');
        const media = stage.querySelector('img');
        if (!sticky || !frame) return;

        const startClip = mobile
          ? 'inset(14% 10% 14% 10% round 1.1rem)'
          : 'inset(18% 28% 18% 28% round 1.5rem)';
        const midClip = mobile
          ? 'inset(0% 0% 0% 0% round 1.25rem)'
          : 'inset(0% 0% 0% 0% round 1.75rem)';
        const endClip = mobile
          ? 'inset(8% 8% 8% 8% round 1.1rem)'
          : 'inset(10% 18% 10% 18% round 1.5rem)';

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: stage,
            start: 'top top',
            end: 'bottom bottom',
            scrub: mobile ? 0.65 : 1,
            pin: sticky,
            anticipatePin: 1,
          },
        });

        tl.fromTo(
          frame,
          { clipPath: startClip },
          {
            clipPath: midClip,
            ease: 'none',
            duration: 0.55,
          }
        ).to(frame, {
          clipPath: endClip,
          ease: 'none',
          duration: 0.35,
        });

        if (media) {
          tl.fromTo(
            media,
            { scale: mobile ? 1.16 : 1.25 },
            { scale: 1, ease: 'none', duration: 0.9 },
            0
          );
        }

        if (copy) {
          tl.fromTo(
            copy,
            { y: mobile ? 36 : 64, opacity: 0 },
            { y: 0, opacity: 1, ease: 'none', duration: 0.35 },
            0.22
          ).to(
            copy,
            { y: mobile ? -16 : -28, opacity: 0.4, ease: 'none', duration: 0.28 },
            0.72
          );
        }
      });
    }, root);

    const onResize = () => ScrollTrigger.refresh();
    window.addEventListener('resize', onResize);
    const t = window.setTimeout(() => ScrollTrigger.refresh(), 250);

    return () => {
      window.clearTimeout(t);
      window.removeEventListener('resize', onResize);
      ctx.revert();
    };
  }, [rootRef]);
}
