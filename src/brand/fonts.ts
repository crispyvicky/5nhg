import {
  Anton,
  Archivo,
  Bricolage_Grotesque,
  Instrument_Serif,
  Inter,
  Inter_Tight,
  JetBrains_Mono,
  Saira,
  Space_Grotesk,
} from 'next/font/google';

export const fontSans = Inter_Tight({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
  fallback: ['system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
});

export const fontSerif = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  variable: '--font-serif',
  adjustFontFallback: false,
  display: 'swap',
  fallback: ['Georgia', 'serif'],
});

export const fontDisplay = Archivo({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
  fallback: ['Arial Narrow', 'Impact', 'sans-serif'],
});

export const fontMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
  fallback: ['ui-monospace', 'Consolas', 'monospace'],
});

/* Version-specific faces: not preloaded on every route. */
export const fontPoster = Anton({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-poster',
  display: 'swap',
  preload: false,
  fallback: ['Impact', 'Arial Narrow', 'sans-serif'],
});

/* Separate from fontDisplay: the width axis would make V4's font-stretch values take effect. */
export const fontCondensed = Archivo({
  subsets: ['latin'],
  axes: ['wdth'],
  variable: '--font-condensed',
  display: 'swap',
  preload: false,
  fallback: ['Arial Narrow', 'Impact', 'sans-serif'],
});

export const fontTech = Saira({
  subsets: ['latin'],
  axes: ['wdth'],
  variable: '--font-tech',
  display: 'swap',
  preload: false,
  fallback: ['Arial Narrow', 'sans-serif'],
});

export const fontGrotesk = Bricolage_Grotesque({
  subsets: ['latin'],
  axes: ['wdth', 'opsz'],
  variable: '--font-grotesk',
  adjustFontFallback: false,
  display: 'swap',
  preload: false,
  fallback: ['system-ui', 'sans-serif'],
});

export const fontSpace = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space',
  display: 'swap',
  preload: false,
  fallback: ['system-ui', 'sans-serif'],
});

export const fontInter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
  preload: false,
  fallback: ['system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
});

export const fontVariables = [
  fontSans.variable,
  fontSpace.variable,
  fontInter.variable,
  fontSerif.variable,
  fontDisplay.variable,
  fontMono.variable,
  fontPoster.variable,
  fontCondensed.variable,
  fontTech.variable,
  fontGrotesk.variable,
].join(' ');
