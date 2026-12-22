import type { LottieName } from './site';

export const hero = {
  eyebrow: 'New Horizon Global Pharma',
  titleLines: ['Advancing healthcare', 'across borders.'],
  emphasis: 'across borders.',
  body: 'NHG Pharma connects trusted pharmaceutical innovation with healthcare markets around the world — APIs, intermediates, and pellets sourced with clarity and care.',
  primary: 'Explore portfolio',
  secondary: 'Start an enquiry',
};

export const stats = [
  { value: 3, suffix: '', label: 'Global hubs', detail: 'Dubai · New Jersey · Vilnius' },
  { value: 3, suffix: '', label: 'Core categories', detail: 'APIs, intermediates, pellets' },
  { value: 40, suffix: '+', label: 'Markets reached', detail: 'Across five continents' },
  { value: 100, suffix: '%', label: 'Quality focus', detail: 'Documented at every step' },
];

export type Category = {
  id: 'apis' | 'intermediates' | 'pellets' | 'sourcing';
  tag: string;
  title: string;
  body: string;
  icon: LottieName;
};

export const portfolio: Category[] = [
  {
    id: 'apis',
    tag: 'API',
    title: 'Active Pharmaceutical Ingredients',
    body: 'Carefully sourced APIs supported by responsive documentation and quality coordination.',
    icon: 'molecule',
  },
  {
    id: 'intermediates',
    tag: 'Intermediates',
    title: 'Advanced Intermediates',
    body: 'Essential compounds for pharmaceutical synthesis through a dependable global network.',
    icon: 'flask',
  },
  {
    id: 'pellets',
    tag: 'Pellets',
    title: 'Pharma Pellets',
    body: 'Multiparticulate IR, SR and EC formats designed for controlled, flexible drug delivery.',
    icon: 'pellets',
  },
  {
    id: 'sourcing',
    tag: 'Sourcing',
    title: 'Custom Sourcing',
    body: 'Our team identifies and coordinates the right manufacturer for your specific requirement.',
    icon: 'route',
  },
];

export const intro = {
  eyebrow: 'Our core portfolio',
  title: 'Pharmaceutical solutions, built around you.',
  body: 'From specialized ingredients to market-ready formats, NHG Pharma builds reliable supply relationships around quality, speed, and transparency.',
};

export const values = [
  {
    title: 'People first',
    body: 'Patients, partners, and communities sit at the centre of every decision we make.',
    icon: 'people' as LottieName,
  },
  {
    title: 'Always a step ahead',
    body: 'We read market needs early and turn emerging opportunities into practical supply.',
    icon: 'bulb' as LottieName,
  },
  {
    title: 'Superior research',
    body: 'Careful evaluation, clear documentation, and rigorous insight guide every partnership.',
    icon: 'research' as LottieName,
  },
  {
    title: 'For a better world',
    body: 'Responsible growth and accessible innovation create value beyond business.',
    icon: 'globe' as LottieName,
  },
];

export const quality = {
  eyebrow: 'Quality at every step',
  title: 'Partnership at every turn.',
  body: 'Our work bridges capable manufacturers and discerning healthcare businesses. Every relationship is built for clarity, consistency, and long-term value.',
  note: 'From molecule to market, we move healthcare forward.',
  points: [
    {
      title: 'Quality-led sourcing',
      body: 'Capable manufacturing partners, clear specifications, and dependable documentation.',
      icon: 'shield' as LottieName,
    },
    {
      title: 'Global perspective',
      body: 'Teams in the UAE, United States, and Europe help us understand diverse market needs.',
      icon: 'globe' as LottieName,
    },
    {
      title: 'Responsive supply',
      body: 'Practical coordination keeps communication clear from first enquiry to final delivery.',
      icon: 'route' as LottieName,
    },
  ],
};

export const partner = {
  eyebrow: 'A global partner',
  title: 'Better healthcare supply, together.',
  body: 'NHG Pharma combines market understanding, responsible sourcing, and close collaboration to create value across the pharmaceutical supply chain.',
  quote:
    'Every shipment carries a promise to a patient we will never meet. That is why we treat documentation, timing, and trust as one job.',
  quoteBy: 'NHG Pharma partnership team',
  cards: [
    {
      title: 'Source with confidence',
      body: 'A focused product network and experienced coordination turn complex requirements into clear next steps.',
    },
    {
      title: 'Deliver with consistency',
      body: 'Transparent communication and attentive execution support reliable, long-term supply relationships.',
    },
  ],
};

export const reach = {
  eyebrow: 'Global reach',
  title: 'Global reach, local understanding.',
  body: 'Three hubs, one connected network — close to our partners and the markets they serve.',
};

export const faq = {
  title: 'Frequently asked questions',
  items: [
    {
      q: 'What pharmaceutical products does NHG Pharma supply?',
      a: 'Our core portfolio covers active pharmaceutical ingredients, advanced intermediates, and multiparticulate pharmaceutical pellets.',
    },
    {
      q: 'Which markets does NHG Pharma serve?',
      a: 'We support international healthcare businesses through our presence in Dubai, New Jersey, and Vilnius, with partners across five continents.',
    },
    {
      q: 'Can NHG Pharma support a custom sourcing request?',
      a: 'Yes. Share your specification and target market with our team, and we will evaluate suitable, compliant sourcing options.',
    },
    {
      q: 'How can I request product information or a quote?',
      a: 'Use the enquiry form or email sales@nhgpharma.com with the product, quantity, documentation, and destination details you need.',
    },
  ],
};
