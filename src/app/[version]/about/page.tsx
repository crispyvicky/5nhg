import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { about } from '@/content/pages';
import { isVersion } from '@/versions/meta';
import { registry } from '@/versions/registry';

export const metadata: Metadata = { title: 'About', description: about.body };

export default function AboutPage({ params }: { params: { version: string } }) {
  if (!isVersion(params.version)) notFound();
  const { About } = registry[params.version];
  return <About />;
}
