import { StaticImageData } from 'next/image';
import office_dubai from '../../../../public/images/office_dubai.png';
import office_usa from '../../../../public/images/office_usa.png';
import office_europe from '../../../../public/images/office_europe.png';

export type Props = {
  testimony: string;
  person: string;
  avatar: StaticImageData;
};

export const testimonials = [
  {
    testimony:
      'Our Dubai headquarters connects customers and manufacturing partners across fast-growing markets with responsive, hands-on coordination.',
    person: 'Dubai, UAE',
    avatar: office_dubai,
  },
  {
    testimony:
      'Our United States presence brings local market understanding to an international pharmaceutical sourcing network.',
    person: 'New Jersey, USA',
    avatar: office_usa,
  },
  {
    testimony:
      'Our European base supports closer collaboration across the region and strengthens our global perspective.',
    person: 'Vilnius, Lithuania',
    avatar: office_europe,
  },
  {
    testimony:
      'Our United States presence brings local market understanding to an international pharmaceutical sourcing network.',
    person: 'New Jersey, USA',
    avatar: office_usa,
  },
  {
    testimony:
      'Our Dubai headquarters connects customers and manufacturing partners across fast-growing markets with responsive, hands-on coordination.',
    person: 'Dubai, UAE',
    avatar: office_dubai,
  },
];

export const desktopHeaderPhrase = ['Global reach,', 'local understanding'];
