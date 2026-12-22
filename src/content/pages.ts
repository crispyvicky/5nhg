import type { LottieName } from './site';

export const about = {
  eyebrow: 'About NHG',
  title: 'A true partnership for global pharmaceutical supply.',
  body: 'New Horizon Global Pharma bridges capable manufacturers and discerning healthcare businesses across Dubai, the United States, and Europe.',
  story: {
    title: 'Who we are',
    paragraphs: [
      'NHG Pharma is a manufacturer, seller, and exporter of Active Pharmaceutical Ingredients, advanced pharma intermediates, pellets, and food-grade ingredients worldwide.',
      'Long-standing relationships with major manufacturers in India, combined with regulatory-compliant quality and responsive coordination, strengthen our position with clients across markets.',
    ],
    pills: ['Dubai HQ', 'United States', 'Lithuania', 'India network'],
  },
  trust: {
    eyebrow: 'Built on trust',
    title: 'Relationships that open markets.',
    body: 'From manufacturer floors to healthcare partners worldwide — NHG opens the path with quality, clarity, and long-term care.',
  },
  values: [
    {
      title: 'People first',
      body: 'Patients, partners, and communities sit at the centre of every decision we make.',
      icon: 'people' as LottieName,
    },
    {
      title: 'Always a step ahead',
      body: 'We stay ahead of market needs and convert emerging opportunities into practical supply.',
      icon: 'bulb' as LottieName,
    },
    {
      title: 'Superior research',
      body: 'Careful evaluation, clear documentation, and rigorous insight guide every partnership.',
      icon: 'research' as LottieName,
    },
  ],
  mission: {
    title: 'Our mission is to empower customers everywhere.',
    body: 'We work with and for our partners — delivering profitable, usable best practices and capabilities that maintain quality and continually improve product offerings.',
  },
  timeline: [
    { year: 'Origin', text: 'Founded to connect Indian manufacturing strength with global healthcare demand.' },
    { year: 'Dubai', text: 'Headquarters established as the hub between East and West.' },
    { year: 'New Jersey', text: 'US office opened to serve the Americas with local understanding.' },
    { year: 'Vilnius', text: 'European base launched for closer regional collaboration.' },
  ],
};

export type Product = {
  id: 'apis' | 'intermediates' | 'pellets';
  tag: string;
  title: string;
  body: string;
  items: string[];
  icon: LottieName;
};

export const products = {
  eyebrow: 'Portfolio',
  title: 'APIs, intermediates, and pellets — built for real supply needs.',
  body: 'A focused pharmaceutical portfolio supported by research, quality coordination, and global market understanding.',
  list: [
    {
      id: 'apis',
      tag: 'APIs',
      title: 'Active Pharmaceutical Ingredients',
      body: 'Essential therapeutic components sourced with responsive documentation and quality coordination for global markets.',
      items: ['Abacavir Sulfate', 'Domperidone', 'Losartan Potassium', 'Pantoprazole Sodium', 'Metformin HCl', 'Rosuvastatin Calcium'],
      icon: 'molecule',
    },
    {
      id: 'intermediates',
      tag: 'Intermediates',
      title: 'Advanced Pharma Intermediates',
      body: 'Key compounds formed during synthesis — supporting process chemistry, scale-up, and dependable pathway coverage.',
      items: ['Domperidone pathway', 'Loratadine', 'Olmesartan', 'Telmisartan', 'Valsartan', 'Esomeprazole'],
      icon: 'flask',
    },
    {
      id: 'pellets',
      tag: 'Pellets',
      title: 'Multiparticulate Pharma Pellets',
      body: 'IR, SR, and EC formats designed for controlled release and flexible formulation across therapeutic categories.',
      items: ['Omeprazole EC', 'Atorvastatin IR', 'Metoprolol SR', 'Pregabalin IR', 'Duloxetine EC', 'Tamsulosin SR'],
      icon: 'pellets',
    },
  ] as Product[],
  process: [
    { step: '01', title: 'Specify', text: 'Share molecule, grade, volume, documentation, and destination.' },
    { step: '02', title: 'Match', text: 'We identify qualified manufacturers that fit your quality bar.' },
    { step: '03', title: 'Verify', text: 'Specifications, CoAs, and regulatory files are reviewed up front.' },
    { step: '04', title: 'Deliver', text: 'Coordinated logistics with clear communication until arrival.' },
  ],
};

export const capabilities = {
  eyebrow: 'Capabilities',
  title: 'Quality, coordination, and accessible innovation.',
  body: 'From molecule to market, NHG Pharma connects manufacturing strength with commercial clarity.',
  list: [
    {
      title: 'Quality-led sourcing',
      body: 'Capable manufacturing partners, clear specifications, and dependable documentation across every category.',
      icon: 'shield' as LottieName,
    },
    {
      title: 'Global perspective',
      body: 'Teams in the UAE, United States, and Europe help us read diverse market and regulatory needs.',
      icon: 'globe' as LottieName,
    },
    {
      title: 'Responsive supply',
      body: 'Practical coordination keeps communication clear from first enquiry through final delivery.',
      icon: 'route' as LottieName,
    },
    {
      title: 'Regulatory clarity',
      body: 'Dossier support, CoA review, and documentation aligned to the markets you serve.',
      icon: 'research' as LottieName,
    },
  ],
  value: {
    title: 'Creating long-term value',
    paragraphs: [
      'As healthcare systems move from volume-based to value-based care, NHG helps forge partnerships that support people, profit, and the planet — without unnecessary complexity.',
      'Innovation was once reserved for the largest players. We bridge that gap by bringing accessible innovation to customers worldwide.',
    ],
  },
  responsibility: {
    title: 'Social responsibility is part of how we operate.',
    body: 'We are committed to a healthy, safe, and sustainable environment for all stakeholders — advocating comprehensive growth through an innovative approach to healthcare.',
  },
};

export const contact = {
  eyebrow: 'Contact',
  title: 'Tell us what you need. We will help you source it.',
  body: 'Share your pharmaceutical requirement and our global team will connect you with the right next steps.',
  direct: {
    title: 'Direct contact',
    body: 'Prefer email? Reach our commercial team and we will follow up with next steps.',
  },
  interests: ['APIs', 'Intermediates', 'Pharma Pellets', 'Custom Sourcing', 'General Partnership'],
};

export const blog = {
  eyebrow: 'Insights',
  title: 'NHG Pharma Insights',
  body: 'Practical updates on APIs, intermediates, pellets, and global pharmaceutical supply.',
  empty: 'Published articles will appear here soon.',
};
