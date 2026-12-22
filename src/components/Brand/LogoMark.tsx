'use client';

import { forwardRef, useId, type SVGProps } from 'react';

type Props = SVGProps<SVGSVGElement> & {
  size?: number | string;
  title?: string;
};

const stops: Record<string, [string, string, number, number, number, number]> = {
  a: ['#EE4623', '#F26721', 248, 0, 40, 260],
  b: ['#F26721', '#F5861F', 60, 60, 248, 330],
  c: ['#F05A22', '#F5821F', 1, 420, 248, 615],
  d: ['#EA3423', '#F05A22', 1, 260, 120, 615],
  e: ['#F5861F', '#F26721', 378, 0, 620, 242],
  f: ['#EA3423', '#F05A22', 420, 40, 620, 242],
  g: ['#F26721', '#F5861F', 378, 355, 622, 615],
  h: ['#EA3423', '#F05A22', 378, 355, 560, 560],
};

/**
 * Vector rebuild of the NHG "NH" mark. Each of the four blocks is a
 * `[data-piece]` group so GSAP can assemble the mark piece by piece.
 */
const LogoMark = forwardRef<SVGSVGElement, Props>(function LogoMark(
  { size = 40, title, ...rest },
  ref
) {
  const uid = useId().replace(/:/g, '');
  const id = (k: string) => `${uid}${k}`;

  return (
    <svg
      ref={ref}
      viewBox="0 0 622 615"
      width={size}
      height={size}
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
      focusable="false"
      {...rest}
    >
      {title ? <title>{title}</title> : null}
      <defs>
        {Object.entries(stops).map(([k, [from, to, x1, y1, x2, y2]]) => (
          <linearGradient
            key={k}
            id={id(k)}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0" stopColor={from} />
            <stop offset="1" stopColor={to} />
          </linearGradient>
        ))}
      </defs>
      <g data-piece="tl">
        <path fill={`url(#${id('a')})`} d="M2 0h246v375z" />
        <path fill={`url(#${id('b')})`} d="M2 0l246 212v163z" />
      </g>
      <g data-piece="bl">
        <path fill={`url(#${id('c')})`} d="M1 237l247 378H1z" />
        <path fill={`url(#${id('d')})`} d="M1 237l119 378H1z" />
      </g>
      <g data-piece="tr">
        <path fill={`url(#${id('e')})`} d="M378 0h242v242H378z" />
        <path fill={`url(#${id('f')})`} d="M378 242A242 242 0 0 1 620 0v242z" />
      </g>
      <g data-piece="br">
        <path fill={`url(#${id('g')})`} d="M378 355h244v260H378z" />
        <path fill={`url(#${id('h')})`} d="M378 355h244A244 260 0 0 1 378 615z" />
      </g>
    </svg>
  );
});

export default LogoMark;
