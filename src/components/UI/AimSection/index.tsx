'use client';

import { useEffect, useRef, type MouseEvent } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Card,
  Cards,
  Detail,
  Glow,
  Header,
  IconShell,
  Inner,
  MapField,
  Title,
  Wrapper,
} from './styles';

gsap.registerPlugin(ScrollTrigger);

const values = [
  {
    title: 'People First',
    detail:
      'Patients, partners, and communities sit at the center of every decision we make.',
    paths: (
      <>
        <circle cx="12" cy="7.5" r="3" />
        <path d="M5 20c1-4.2 3.4-6.5 7-6.5s6 2.3 7 6.5" />
        <path d="M16.5 4.5 19 7l2.5-2.5" />
      </>
    ),
  },
  {
    title: 'Always A Step Ahead',
    detail:
      'We stay ahead of market needs and convert emerging opportunities into practical supply.',
    paths: (
      <>
        <path d="M9 18h6M10 22h4" />
        <path d="M8.2 14.2A6 6 0 1 1 15.8 14.2c-.9.6-1.3 1.4-1.6 2.3H9.8c-.3-.9-.7-1.7-1.6-2.3Z" />
        <path d="M12 5.2v2.4M7 8l1.7 1.7M17 8l-1.7 1.7" />
      </>
    ),
  },
  {
    title: 'Superior Research',
    detail:
      'Careful evaluation, clear documentation, and rigorous insight guide every partnership.',
    paths: (
      <>
        <rect x="4" y="3" width="11" height="16" rx="1.5" />
        <path d="M7 7h5M7 11h3.5M7 15h2.5" />
        <circle cx="16.5" cy="16" r="3.2" />
        <path d="m18.8 18.3 2 2" />
      </>
    ),
  },
  {
    title: 'For A Better World',
    detail:
      'Responsible growth and accessible innovation create value that extends beyond business.',
    paths: (
      <>
        <circle cx="12" cy="12" r="8.5" />
        <path d="M3.5 12h17" />
        <path d="M12 3.5c2.2 2.4 3.3 5.2 3.3 8.5S14.2 18.1 12 20.5c-2.2-2.4-3.3-5.2-3.3-8.5S9.8 5.9 12 3.5Z" />
      </>
    ),
  },
];

const AimSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.from('[data-aim-title]', {
        y: 48,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 72%',
        },
      });

      gsap.from('[data-aim-copy]', {
        y: 28,
        opacity: 0,
        duration: 0.9,
        delay: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 72%',
        },
      });

      cardsRef.current.forEach((card, index) => {
        if (!card) return;

        gsap.from(card, {
          y: 72,
          opacity: 0,
          rotateX: 8,
          duration: 1,
          delay: 0.08 * index,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: card,
            start: 'top 88%',
          },
        });

        const paths = card.querySelectorAll('svg path, svg circle, svg rect');

        paths.forEach((path) => {
          const length =
            'getTotalLength' in path
              ? (path as SVGGeometryElement).getTotalLength()
              : 48;
          gsap.set(path, {
            strokeDasharray: length,
            strokeDashoffset: length,
            opacity: 0.2,
          });
        });

        gsap.to(paths, {
          strokeDashoffset: 0,
          opacity: 1,
          duration: 1.15,
          stagger: 0.06,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: card,
            start: 'top 86%',
          },
        });
      });
    }, section);

    return () => ctx.revert();
  }, []);

  const handleMove = (event: MouseEvent<HTMLElement>, index: number) => {
    const card = cardsRef.current[index];
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const rotateY = ((x - rect.width / 2) / rect.width) * 8;
    const rotateX = ((rect.height / 2 - y) / rect.height) * 8;

    gsap.to(card, {
      rotateX,
      rotateY,
      y: -8,
      duration: 0.45,
      ease: 'power3.out',
      transformPerspective: 900,
    });
  };

  const handleLeave = (index: number) => {
    const card = cardsRef.current[index];
    if (!card) return;
    gsap.to(card, {
      rotateX: 0,
      rotateY: 0,
      y: 0,
      duration: 0.55,
      ease: 'power3.out',
    });
  };

  return (
    <Wrapper ref={sectionRef}>
      <MapField />
      <Glow />
      <Inner>
        <Header>
          <h2 data-aim-title>What We Aim For</h2>
          <p data-aim-copy>
            Four principles that guide how NHG Pharma builds partnerships and
            advances healthcare across markets.
          </p>
        </Header>

        <Cards>
          {values.map((value, index) => (
            <Card
              key={value.title}
              ref={(node) => {
                cardsRef.current[index] = node;
              }}
              onMouseMove={(event) => handleMove(event, index)}
              onMouseLeave={() => handleLeave(index)}
            >
              <IconShell>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  {value.paths}
                </svg>
              </IconShell>
              <Title>{value.title}</Title>
              <Detail>{value.detail}</Detail>
            </Card>
          ))}
        </Cards>
      </Inner>
    </Wrapper>
  );
};

export default AimSection;
