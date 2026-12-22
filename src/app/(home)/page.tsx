import type { Metadata } from 'next';
import Landing from '@/versions/Landing';

export const metadata: Metadata = {
  title: { absolute: 'NHG Pharma | Five website directions' },
  description: 'Explore five premium design directions for the NHG Pharma website.',
};

export default function HomePage() {
  return <Landing />;
}
