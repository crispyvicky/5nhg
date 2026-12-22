'use client';

import styled from 'styled-components';
import LogoMark from './LogoMark';

type Props = {
  tone?: keyof typeof colors;
  size?: number;
  showTagline?: boolean;
  className?: string;
};

const colors = {
  navy: '#132849',
  white: '#FFFFFF',
  ink: '#111111',
  espresso: '#211915',
  cobalt: '#2433FF',
};

/** Horizontal lockup used in headers: NH mark + "NHG PHARMA" wordmark. */
export default function Logo({ tone = 'navy', size = 34, showTagline = false, className }: Props) {
  return (
    <Lockup className={className} style={{ color: colors[tone] }}>
      <LogoMark size={size} />
      <Words>
        <strong style={{ fontSize: size * 0.5 }}>NHG PHARMA</strong>
        {showTagline ? (
          <small style={{ fontSize: size * 0.27 }}>
            An <em>HRV</em> Company
          </small>
        ) : null}
      </Words>
    </Lockup>
  );
}

const Lockup = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 0.6em;
  line-height: 1;
`;

const Words = styled.span`
  display: inline-flex;
  flex-direction: column;
  gap: 0.28em;

  strong {
    font-family: var(--font-display), sans-serif;
    font-weight: 800;
    font-stretch: 105%;
    letter-spacing: 0.02em;
    white-space: nowrap;
  }

  small {
    font-family: var(--font-sans), sans-serif;
    font-weight: 500;
    letter-spacing: 0.04em;
    opacity: 0.8;
    white-space: nowrap;

    em {
      font-style: normal;
      font-weight: 800;
      color: #f05a22;
    }
  }
`;
