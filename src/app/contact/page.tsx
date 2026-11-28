import type { Metadata } from 'next';
import ContactClient from './ContactClient';

export const metadata: Metadata = {
  title: 'Contact | NHG Pharma',
  description:
    'Contact NHG Pharma for API, intermediate, and pellet sourcing enquiries.',
};

export default function ContactPage() {
  return <ContactClient />;
}
