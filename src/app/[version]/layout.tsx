import { notFound } from 'next/navigation';
import { isVersion, versionIds } from '@/versions/meta';
import { registry } from '@/versions/registry';
import VersionSwitcher from '@/versions/VersionSwitcher';

export function generateStaticParams() {
  return versionIds.map((version) => ({ version }));
}

export default function VersionLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: { version: string };
}) {
  if (!isVersion(params.version)) notFound();
  const { Shell } = registry[params.version];
  return (
    <>
      <Shell>{children}</Shell>
      <VersionSwitcher current={params.version} />
    </>
  );
}
