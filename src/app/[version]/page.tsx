import type { Metadata } from 'next';
import { getVersion, isVersion } from '@/versions/meta';
import { registry } from '@/versions/registry';
import { notFound } from 'next/navigation';

type Props = { params: { version: string } };

export function generateMetadata({ params }: Props): Metadata {
  if (!isVersion(params.version)) return {};
  return {
    title: { absolute: `NHG Pharma | Advancing healthcare across borders · ${getVersion(params.version).name}` },
  };
}

export default function HomePage({ params }: Props) {
  if (!isVersion(params.version)) notFound();
  const { Home } = registry[params.version];
  return <Home />;
}
