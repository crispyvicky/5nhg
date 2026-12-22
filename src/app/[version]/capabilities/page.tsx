import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { capabilities } from '@/content/pages';
import { isVersion } from '@/versions/meta';
import { registry } from '@/versions/registry';

export const metadata: Metadata = { title: 'Capabilities', description: capabilities.body };

export default function CapabilitiesPage({ params }: { params: { version: string } }) {
  if (!isVersion(params.version)) notFound();
  const { Capabilities } = registry[params.version];
  return <Capabilities />;
}
