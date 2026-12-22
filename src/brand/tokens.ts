export const brand = {
  orange: '#F5821F',
  orangeMid: '#F26721',
  flame: '#F05A22',
  red: '#EA3423',
  navy: '#132849',
  navyDeep: '#0B1830',
  charcoal: '#231F20',
  white: '#FFFFFF',
  /** Orange that passes WCAG AA (4.5:1) for small text on white. */
  orangeInk: '#B93E12',
} as const;

export const gradients = {
  flame: `linear-gradient(120deg, ${brand.orange} 0%, ${brand.flame} 55%, ${brand.red} 100%)`,
  flameSoft: `linear-gradient(120deg, rgba(245,130,31,.18), rgba(234,52,35,.18))`,
  navy: `linear-gradient(160deg, ${brand.navy} 0%, ${brand.navyDeep} 100%)`,
} as const;

export const ease = {
  out: 'cubic-bezier(0.22, 1, 0.36, 1)',
  inOut: 'cubic-bezier(0.65, 0, 0.35, 1)',
  gsapOut: 'expo.out',
  gsapInOut: 'expo.inOut',
} as const;

export const company = {
  name: 'NHG Pharma',
  legal: 'New Horizon Global Pharma',
  parent: 'An HRV Company',
  email: 'sales@nhgpharma.com',
  linkedin: 'https://www.linkedin.com/company/nhgpharma',
} as const;
