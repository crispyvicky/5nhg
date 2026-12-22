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
  ctaTitle: 'Let’s build your supply relationship.',
  ctaBody:
    'Tell us what molecule, intermediate, or pellet format you need. Our teams across Dubai, the US, and Europe will guide the path forward.',
  ctaButton: 'Talk to our team',
  blurb:
    'New Horizon Global Pharma connects trusted pharmaceutical innovation with healthcare markets around the world.',
  portfolio: [
    { label: 'APIs', path: 'products#apis' },
    { label: 'Intermediates', path: 'products#intermediates' },
    { label: 'Pellets', path: 'products#pellets' },
    { label: 'Custom sourcing', path: 'contact' },
  ],
  marquee: ['APIs', 'Intermediates', 'Pellets', 'Global sourcing', 'Quality first'],
  copyright: `© ${new Date().getFullYear()} New Horizon Global Pharma. An HRV Company.`,
  strap: 'Quality-led sourcing across three continents',
};

export const versionHref = (version: string, path = '') =>
  `/${version}${path ? `/${path}` : ''}`;
