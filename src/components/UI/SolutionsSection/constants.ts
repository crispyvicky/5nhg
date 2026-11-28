import apiFront from '../../../../public/images/offers/api_front.jpg';
import apiBack from '../../../../public/images/offers/api_back.jpg';
import interFront from '../../../../public/images/offers/inter_front.jpg';
import interBack from '../../../../public/images/offers/inter_back.jpg';
import pelletsFront from '../../../../public/images/offers/pellets_front.jpg';
import pelletsBack from '../../../../public/images/offers/pellets_back.jpg';
import sourceFront from '../../../../public/images/offers/source_front.jpg';
import sourceBack from '../../../../public/images/offers/source_back.jpg';

export const desktopHeaderPhrases = [
  'Pharmaceutical solutions,',
  'built around you',
];
export const desktopParagraphPhrase = [
  'From specialized ingredients to market-ready formats, NHG Pharma builds',
  'reliable supply relationships around quality, speed, and transparency.',
];

export const mobileParagraphPhrase = [
  'From specialized ingredients to market-ready formats,',
  'we build reliable supply relationships around',
  'quality, speed, and transparency.',
];

export const offers = [
  {
    tag: 'API',
    title: 'Active Ingredients',
    details:
      'Access carefully sourced APIs supported by responsive documentation and quality coordination.',
    front: apiFront,
    back: apiBack,
    frontAlt: 'Assorted pharmaceutical tablets and capsules',
    backAlt: 'Laboratory culture dish for quality testing',
  },
  {
    tag: 'Intermediate',
    title: 'Intermediates',
    details:
      'Source essential compounds for pharmaceutical synthesis through a dependable global network.',
    front: interFront,
    back: interBack,
    frontAlt: 'Scientist holding a flask in the lab',
    backAlt: 'Test tubes used in intermediate synthesis',
  },
  {
    tag: 'Pellets',
    title: 'Pharma Pellets',
    details:
      'Explore multiparticulate dosage solutions designed for controlled and flexible drug delivery.',
    front: pelletsFront,
    back: pelletsBack,
    frontAlt: 'Pharmaceutical pellet dosage formats',
    backAlt: 'Researchers reviewing pellet formulation work',
  },
  {
    tag: 'Sourcing',
    title: 'Custom Sourcing',
    details:
      'Let our team identify and coordinate the right manufacturer for your specific pharmaceutical need.',
    front: sourceFront,
    back: sourceBack,
    frontAlt: 'Molecular model representing custom sourcing',
    backAlt: 'Healthcare consultation for partner needs',
  },
];
