import type { Metadata } from 'next';
import CapabilitiesClient from './CapabilitiesClient';

export const metadata: Metadata = {
  title: 'Capabilities | NHG Pharma',
  description:
    'Quality-led sourcing, global coordination, and accessible innovation from NHG Pharma.',
};

export default function CapabilitiesPage() {
  return <CapabilitiesClient />;
}
