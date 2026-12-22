import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { contact } from '@/content/pages';
import { isVersion } from '@/versions/meta';
import { registry } from '@/versions/registry';

export const metadata: Metadata = { title: 'Contact', description: contact.body };

export default function ContactPage({ params }: { params: { version: string } }) {
  if (!isVersion(params.version)) notFound();
  const { Contact } = registry[params.version];
  return <Contact />;
}
