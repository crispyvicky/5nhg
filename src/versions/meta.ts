export const versionIds = ['v1', 'v2', 'v3', 'v4', 'v5', 'v6'] as const;
export type VersionId = (typeof versionIds)[number];

export type VersionMeta = {
  id: VersionId;
  number: string;
  name: string;
  tagline: string;
  description: string;
  /** Swatch colours for the switcher and landing cards. */
  bg: string;
  fg: string;
  accent: string;
  /** Darker accent for small text on `bg` when `accent` falls below 4.5:1. */
  ink?: string;
};

export const versions: VersionMeta[] = [
  {
    id: 'v1',
    number: '01',
    name: 'Atelier',
    tagline: 'Warm stone, espresso, condensed type',
    description:
      'An editorial studio feel: a plate that shrinks into a card, scrubbed statements, hover image previews and a capsule that travels the process.',
    bg: '#E9E3D8',
    fg: '#211915',
    accent: '#A9380D',
  },
  {
    id: 'v2',
    number: '02',
    name: 'Studio',
    tagline: 'Paper, cobalt, poster energy',
    description:
      'Agency-bold: an image trail hero, marquee bands, letter-flip cards, draggable journey rail and a lifted cobalt footer.',
    bg: '#F4F1EA',
    fg: '#0E0E12',
    accent: '#2433FF',
  },
  {
    id: 'v3',
    number: '03',
    name: 'Alpha',
    tagline: 'Carbon, titanium, launch-page precision',
    description:
      'Product-launch scrollytelling: a pinned capsule hero, chapter nav, tabbed portfolio, hotspot cutaway and spec-sheet details.',
    bg: '#0B0C0E',
    fg: '#F4F5F7',
    accent: '#FF6A1A',
  },
  {
    id: 'v4',
    number: '04',
    name: 'Bold Brutalist',
    tagline: 'Thick lines, loud type',
    description: 'Concrete grey, heavy black rules, mixed italic serif and expanded grotesk with images set into type.',
    bg: '#E8E6E1',
    fg: '#111111',
    accent: '#F05A22',
    ink: '#A9380D',
  },
  {
    id: 'v5',
    number: '05',
    name: 'Signal',
    tagline: 'Cream, lilac and mint, friendly care',
    description:
      'Soft and human: morphing blobs, a bento grid, a Flip-animated product finder, live supply connectors and a molecule mascot that watches you.',
    bg: '#F6F3EE',
    fg: '#0F0F12',
    accent: '#5B3FD6',
  },
  {
    id: 'v6',
    number: '06',
    name: 'Clinical',
    tagline: 'Alabaster, obsidian, solar orange',
    description:
      'Clinical spatial minimalism: a glass pill nav with Cmd+K CAS search, a 3D crystal lattice hero, bento telemetry, a filterable molecule explorer and a dark supply-node map.',
    bg: '#F8FAFC',
    fg: '#0B0F17',
    accent: '#FF5A1F',
    ink: '#C2410C',
  },
];

export const isVersion = (v: string): v is VersionId => (versionIds as readonly string[]).includes(v);
export const getVersion = (v: VersionId) => versions.find((x) => x.id === v)!;
