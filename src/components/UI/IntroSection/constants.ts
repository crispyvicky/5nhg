import ic_document_duplicate from '../../../../public/svgs/ic_document_duplicate.svg';
import ic_identification from '../../../../public/svgs/ic_identification.svg';
import ic_lock_closed from '../../../../public/svgs/ic_lock_closed.svg';

// For desktop
export const desktopHeaderPhrase = ['Our core pharmaceutical', 'portfolio'];
export const desktopParagraphPhrase = [
  'A focused portfolio across APIs, intermediates, and pellets gives our partners',
  'a more connected route from development requirements to dependable supply.',
];

// For mobile
export const mobileHeaderPhrase = ['Our core pharmaceutical', 'portfolio'];
export const mobileParagraphPhrase = [
  'APIs, intermediates, and pellets give our partners',
  'a more connected route from development',
  'requirements to dependable supply.',
];

export const edges = [
  {
    point: 'Active ingredients',
    details:
      'Essential therapeutic components sourced to match partner specifications and market requirements.',
    icon: ic_document_duplicate,
  },
  {
    point: 'Intermediates',
    details:
      'Key chemical compounds that support efficient and dependable pharmaceutical synthesis.',
    icon: ic_identification,
  },
  {
    point: 'Pellets',
    details:
      'Versatile multiparticulate formats supporting controlled release and formulation flexibility.',
    icon: ic_lock_closed,
  },
];
