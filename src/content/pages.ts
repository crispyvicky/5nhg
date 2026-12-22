import type { LottieName } from './site';

export const about = {
  eyebrow: 'About NHG',
  title: 'A true partnership for global pharmaceutical supply.',
  body: 'New Horizon Global Pharma bridges capable manufacturers and discerning healthcare businesses across Dubai, the United States, and Europe.',
  story: {
    title: 'Who we are',
    paragraphs: [
      'NHG Pharma supplies Active Pharmaceutical Ingredients, advanced pharma intermediates and pellets worldwide as part of the HRV group, an IP-led pharma company. We hold the regulatory responsibility; a network of approved partner sites makes the molecules.',
      'Buyers make one call for the full product chain instead of approaching twenty manufacturers. Key molecules are filed at two qualified sites, so no customer’s supply depends on a single building.',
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
      title: 'IP-led',
      body: 'Our asset is regulatory IP: filings, dossiers and know-how held in the group’s name, not plant capacity.',
      icon: 'shield' as LottieName,
    },
    {
      title: 'Dual-sited',
      body: 'Key molecules are filed at two approved sites, so one plant’s problem never becomes a customer’s shortage.',
      icon: 'route' as LottieName,
    },
    {
      title: 'Accountable',
      body: 'Every site is qualified and every batch released under one quality system, answerable to customers and regulators.',
      icon: 'research' as LottieName,
    },
    {
      title: 'Supply certainty',
      body: 'Supply certainty without plant risk: one call for the full product chain, with teams in the UAE, United States, and Europe.',
      icon: 'globe' as LottieName,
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

export const partnerTiers = {
  eyebrow: 'For manufacturing partners',
  title: 'Qualify. Grow. Co-invest.',
  body: 'We are not a price-matching exercise. Sites join on one product and move up on performance.',
  tiers: [
    { tier: 'Tier 3', title: 'Qualify', body: 'One product to start. Vendor documentation handled through an AI-assisted process.' },
    { tier: 'Tier 2', title: 'Grow', body: 'More products, co-developed dossiers and ANDAs, and access to global markets.' },
    { tier: 'Tier 1', title: 'Co-invest', body: 'Strategic partners with dedicated capacity built together.' },
  ],
};

export const qualification = {
  eyebrow: 'Quality and compliance',
  title: 'Excellence, without exception.',
  body: 'Many sites. One quality system. Every batch supplied under the group’s name is qualified, audited and released by us.',
  stepsTitle: 'How a site earns our name',
  steps: [
    { n: '01', title: 'Pre-qualification', body: 'A written checklist: regulatory history, inspections, warning letters, capacity.' },
    { n: '02', title: 'On-site audit', body: 'Auditors assess GMP, data integrity and process capability.' },
    { n: '03', title: 'Quality agreement', body: 'Responsibilities, change control and deviation handling signed.' },
    { n: '04', title: 'Validation', body: 'Process validated and stability started before commercial supply.' },
    { n: '05', title: 'Ongoing oversight', body: 'Re-audit on a fixed cycle and an annual product quality review.' },
  ],
};

export const approvals = {
  title: 'Approvals across the network',
  note: 'Certificates available to qualified customers on request.',
  list: [
    { code: 'USFDA', name: 'US Food and Drug Administration' },
    { code: 'EU GMP', name: 'European Union Good Manufacturing Practice' },
    { code: 'WHO GMP', name: 'World Health Organization GMP' },
    { code: 'PMDA', name: 'Pharmaceuticals and Medical Devices Agency, Japan' },
    { code: 'CDSCO', name: 'Central Drugs Standard Control Organisation, India' },
  ],
};

export const qualityPillars = [
  { title: 'Data integrity', body: 'ALCOA+ principles written into every quality agreement and checked at audit.' },
  { title: 'Change control', body: 'No site change reaches a customer’s filing without our approval and notice.' },
  { title: 'Continuity', body: 'A second qualified site filed for key products.' },
  { title: 'Sustainability', body: 'EcoVadis Bronze across the HRV group. Partner sites assessed on environment, health and safety.' },
  { title: 'Privacy', body: 'Customer data handled under GDPR and India’s DPDP Act.' },
  { title: 'Customer audits', body: 'Customers may audit us and, by arrangement, the site making their product.' },
];

export type Molecule = {
  name: string;
  cas: string;
  /** CAS shown is for the target API rather than the intermediate itself. */
  casOfTarget?: boolean;
  category: 'API' | 'Intermediate' | 'Pellet';
  form: string;
  area: string;
  status: 'DMF' | 'CEP' | 'Dossier on request';
};

export const molecules: Molecule[] = [
  { name: 'Abacavir Sulfate', cas: '188062-50-2', category: 'API', form: 'API', area: 'Antiviral', status: 'Dossier on request' },
  { name: 'Domperidone', cas: '57808-66-9', category: 'API', form: 'API', area: 'Gastroenterology', status: 'Dossier on request' },
  { name: 'Losartan Potassium', cas: '124750-99-8', category: 'API', form: 'API', area: 'Cardiovascular', status: 'Dossier on request' },
  { name: 'Pantoprazole Sodium', cas: '138786-67-1', category: 'API', form: 'API', area: 'Gastroenterology', status: 'Dossier on request' },
  { name: 'Metformin HCl', cas: '1115-70-4', category: 'API', form: 'API', area: 'Metabolic', status: 'Dossier on request' },
  { name: 'Rosuvastatin Calcium', cas: '147098-20-2', category: 'API', form: 'API', area: 'Cardiovascular', status: 'Dossier on request' },
  { name: 'Domperidone pathway', cas: '57808-66-9', casOfTarget: true, category: 'Intermediate', form: 'Intermediate', area: 'Gastroenterology', status: 'Dossier on request' },
  { name: 'Loratadine', cas: '79794-75-5', casOfTarget: true, category: 'Intermediate', form: 'Intermediate', area: 'Respiratory and allergy', status: 'Dossier on request' },
  { name: 'Olmesartan', cas: '144689-63-4', casOfTarget: true, category: 'Intermediate', form: 'Intermediate', area: 'Cardiovascular', status: 'Dossier on request' },
  { name: 'Telmisartan', cas: '144701-48-4', casOfTarget: true, category: 'Intermediate', form: 'Intermediate', area: 'Cardiovascular', status: 'Dossier on request' },
  { name: 'Valsartan', cas: '137862-53-4', casOfTarget: true, category: 'Intermediate', form: 'Intermediate', area: 'Cardiovascular', status: 'Dossier on request' },
  { name: 'Esomeprazole', cas: '119141-88-7', casOfTarget: true, category: 'Intermediate', form: 'Intermediate', area: 'Gastroenterology', status: 'Dossier on request' },
  { name: 'Omeprazole EC', cas: '73590-58-6', category: 'Pellet', form: 'EC pellet', area: 'Gastroenterology', status: 'Dossier on request' },
  { name: 'Atorvastatin IR', cas: '134523-03-8', category: 'Pellet', form: 'IR pellet', area: 'Cardiovascular', status: 'Dossier on request' },
  { name: 'Metoprolol SR', cas: '98418-47-4', category: 'Pellet', form: 'SR pellet', area: 'Cardiovascular', status: 'Dossier on request' },
  { name: 'Pregabalin IR', cas: '148553-50-8', category: 'Pellet', form: 'IR pellet', area: 'Central nervous system', status: 'Dossier on request' },
  { name: 'Duloxetine EC', cas: '136434-34-9', category: 'Pellet', form: 'EC pellet', area: 'Central nervous system', status: 'Dossier on request' },
  { name: 'Tamsulosin SR', cas: '106463-17-6', category: 'Pellet', form: 'SR pellet', area: 'Urology', status: 'Dossier on request' },
];
