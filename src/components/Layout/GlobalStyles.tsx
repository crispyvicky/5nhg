import { createGlobalStyle } from 'styled-components';

export const GlobalStyles = createGlobalStyle`
  :root {
    --nhg-orange: #F5821F;
    --nhg-flame: #F05A22;
    --nhg-red: #EA3423;
    --nhg-navy: #132849;
    --nhg-navy-deep: #0B1830;
    --nhg-charcoal: #231F20;
    --nhg-gradient: linear-gradient(120deg, #F5821F 0%, #F05A22 55%, #EA3423 100%);
    --focus-ring: #F5821F;

    /* Admin + blog editor surface tokens */
    --Background: #0B1220;
    --white: #F7F8FB;
    --light-gray: #D7DCE6;
    --link-color: #A9B3C7;
    --green: #F05A22;
    --emerald: #F5821F;
    --surface: #121B2E;
    --surface-overlay: rgba(18, 27, 46, 0);
    --border: #2A3650;
    --soft-border: rgba(255, 255, 255, 0.09);
    --glass: rgba(255, 255, 255, 0.08);
    --on-accent: #FFFFFF;
    --button-text: #FFFFFF;
    --footer-text: #EEF1F6;
    --icon-filter: none;
    color-scheme: dark;
  }

  *,
  *::before,
  *::after {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  html {
    -webkit-text-size-adjust: 100%;
    text-size-adjust: 100%;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    text-rendering: optimizeLegibility;
  }

  html.lenis,
  html.lenis body {
    height: auto;
  }

  .lenis.lenis-smooth {
    scroll-behavior: auto !important;
  }

  .lenis [data-lenis-prevent],
  .lenis [data-lenis-prevent-wheel],
  .lenis [data-lenis-prevent-touch] {
    overscroll-behavior: contain;
  }

  .lenis:not(.lenis-autoToggle).lenis-stopped {
    overflow: clip;
  }

  .lenis.lenis-smooth iframe {
    pointer-events: none;
  }

  body {
    min-height: 100vh;
    max-width: 100vw;
    overflow-x: clip;
    font-family: var(--font-sans), system-ui, sans-serif;
    font-size: 1rem;
    line-height: 1.55;
    background: var(--Background);
    color: var(--white);
  }

  img,
  svg,
  video,
  canvas {
    display: block;
    max-width: 100%;
  }

  a {
    color: inherit;
    text-decoration: none;
  }

  button,
  input,
  select,
  textarea {
    font: inherit;
    color: inherit;
  }

  button {
    cursor: pointer;
    background: none;
    border: 0;
  }

  a,
  button {
    -webkit-tap-highlight-color: transparent;
  }

  :focus-visible {
    outline: 3px solid var(--focus-ring);
    outline-offset: 3px;
    border-radius: 4px;
  }

  ::selection {
    background: #F05A22;
    color: #fff;
  }

  .sr-only {
    position: absolute !important;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    white-space: nowrap;
    border: 0;
  }

  .skip-link {
    position: fixed;
    top: 1rem;
    left: 1rem;
    z-index: 10000;
    padding: 0.85rem 1.2rem;
    border-radius: 999px;
    background: #F05A22;
    color: #111;
    font-weight: 600;
    transform: translateY(-200%);
    transition: transform 0.25s ease;

    &:focus-visible {
      transform: translateY(0);
    }
  }

  /* Hide split headlines until GSAP has measured them; never longer than 2.5s. */
  @keyframes nhg-reveal-fallback {
    to {
      visibility: visible;
    }
  }

  .js [data-split-reveal] {
    visibility: hidden;
    animation: nhg-reveal-fallback 0s linear 2.5s forwards;
  }

  .split-line {
    padding-bottom: 0.06em;
    margin-bottom: -0.06em;
  }

  @media (prefers-reduced-motion: reduce) {
    .js [data-split-reveal] {
      visibility: visible;
    }

    *,
    *::before,
    *::after {
      animation-duration: 0.001ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: 0.001ms !important;
      scroll-behavior: auto !important;
    }
  }
`;
