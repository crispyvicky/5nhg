export type LottieName =
  | 'molecule'
  | 'flask'
  | 'globe'
  | 'shield'
  | 'route'
  | 'pellets'
  | 'mail'
  | 'people'
  | 'bulb'
  | 'research';

export type NavItem = { label: string; path: string };

/** Paths are relative to a version root, e.g. `about` -> `/v3/about`. */
export const nav: NavItem[] = [
  { label: 'Products', path: 'products' },
  { label: 'Capabilities', path: 'capabilities' },
  { label: 'About', path: 'about' },
  { label: 'Insights', path: 'blog' },
];

export const contactNav: NavItem = { label: 'Contact', path: 'contact' };

export const offices = [
  {
    city: 'Dubai',
    country: 'United Arab Emirates',
    role: 'Global headquarters',
    detail:
      'Our Dubai headquarters connects customers and manufacturing partners across fast-growing markets with responsive, hands-on coordination.',
    tz: 'Asia/Dubai',
  },
  {
    city: 'New Jersey',
    country: 'United States',
    role: 'Americas office',
    detail:
      'Our United States presence brings local market understanding to an international pharmaceutical sourcing network.',
    tz: 'America/New_York',
  },
  {
    city: 'Vilnius',
    country: 'Lithuania',
    role: 'European office',
    detail:
      'Our European base supports closer collaboration across the region and strengthens our global perspective.',
    tz: 'Europe/Vilnius',
  },
];

export const footer = {
  ctaEyebrow: 'Next step',
  ctaTitle: 'Trust with no bottlenecks.',
  ctaBody:
    'Tell us the molecule and the market. Our regulatory team will come back with the filing route, coordinated from Dubai, the US, and Europe.',
  ctaButton: 'Talk to our regulatory team',
  blurb:
    'New Horizon Global Pharma connects trusted pharmaceutical innovation with healthcare markets around the world.',
  portfolio: [
    { label: 'APIs', path: 'products#apis' },
    { label: 'Intermediates', path: 'products#intermediates' },
    { label: 'Pellets', path: 'products#pellets' },
    { label: 'Custom sourcing', path: 'contact' },
  ],
  marquee: ['APIs', 'Intermediates', 'Pellets', 'Global sourcing', 'Quality first'],
  copyright: `© ${new Date().getFullYear()} New Horizon Global Pharma. An HRV Global LifeSciences company.`,
  strap: 'Hora · Rigor · Veritas',
};

export const group = {
  eyebrow: 'The HRV group',
  title: 'One accountable group.',
  body: 'Licensed where our customers are: India, Germany, the Netherlands, the USA, the UAE and Mexico.',
  countries: ['India', 'Germany', 'Netherlands', 'USA', 'UAE', 'Mexico'],
  companies: [
    { name: 'HRV Pharma', body: 'APIs and finished dose, from Hyderabad to global markets.', current: false },
    {
      name: 'NHG Pharma',
      body: 'APIs, intermediates and pellets for international buyers, coordinated from Dubai, New Jersey and Vilnius.',
      current: true,
    },
    { name: 'Phatebo GmbH', body: 'Licensed in Germany, ready for Europe.', current: false },
  ],
  motto: 'Hora · Rigor · Veritas',
};

export const versionHref = (version: string, path = '') =>
  `/${version}${path ? `/${path}` : ''}`;
