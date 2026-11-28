import type { Metadata } from 'next';
import AboutClient from './AboutClient';

export const metadata: Metadata = {
  title: 'About NHG Pharma | New Horizon Global Pharma',
  description:
    'Learn how NHG Pharma bridges manufacturers and healthcare markets across Dubai, the US, and Europe.',
};

export default function AboutPage() {
  return <AboutClient />;
}
