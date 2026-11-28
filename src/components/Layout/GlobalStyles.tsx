import { createGlobalStyle } from 'styled-components';

const styled = { createGlobalStyle };

export const GlobalStyles = styled.createGlobalStyle`
  :root {
    --Background: #070606;
    --white: #fff;
    --light-gray: #dcdcdc;
    --link-color: #bdbdbd;
    --green: #2b892e;
    --emerald: #48d64c;
    --surface: #131313;
    --surface-overlay: rgba(19, 19, 19, 0);
    --border: #3d3d3d;
    --soft-border: rgba(255, 255, 255, 0.08);
    --glass: rgba(255, 255, 255, 0.15);
    --on-accent: #07100c;
    --button-text: #ffffff;
    --footer-text: #efefef;
    --icon-filter: none;
    color-scheme: dark;
  }

  :root[data-theme='light'] {
    --Background: #f4f6f1;
    --white: #111713;
    --light-gray: #37433b;
    --link-color: #5d6a62;
    --green: #238b4d;
    --emerald: #48d64c;
    --surface: #ffffff;
    --surface-overlay: rgba(255, 255, 255, 0);
    --border: #d5dcd6;
    --soft-border: rgba(17, 23, 19, 0.09);
    --glass: rgba(255, 255, 255, 0.72);
    --on-accent: #07100c;
    --button-text: #ffffff;
    --footer-text: #263129;
    --icon-filter: brightness(0) saturate(100%);
    color-scheme: light;
  }

  * {
    box-sizing: border-box;
    padding: 0;
    margin: 0;
    -webkit-font-smoothing: antialiased;
  }

  html,
  body {
    max-width: 100vw;
    overflow-x: clip;
    font-family: 'Manrope', sans-serif;
    background-color: var(--Background);
    color: var(--white);
    transition:
      background-color 0.45s ease,
      color 0.35s ease;
    -webkit-text-size-adjust: 100%;
    text-size-adjust: 100%;

    &::-webkit-scrollbar {
      width: 0.5rem;
      border-radius: 0.5rem;
      &-thumb {
        background: var(--link-color);
        border-radius: 0.5rem;
      }

      &-track {
        background: var(--Background);
      }
    }
  }

  img,
  svg,
  video {
    max-width: 100%;
  }

  a,
  button {
    -webkit-tap-highlight-color: transparent;
  }

  a {
    color: inherit;
    text-decoration: none;
  }

  button {
    font: inherit;
  }

  .parallax {
    overflow: hidden;
    margin: 0;
    white-space: nowrap;
    display: flex;
    flex-wrap: nowrap;
  }

  .parallax .scroller {
    display: flex;
    white-space: nowrap;
    display: flex;
    flex-wrap: nowrap;
  }

  .scroller span {
    display: block;
    margin-right: 5rem;
  }

  .not_complete {
    display: none;
  }

  .complete {
  }
`;
