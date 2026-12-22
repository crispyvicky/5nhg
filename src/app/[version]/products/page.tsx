import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { products } from '@/content/pages';
import { isVersion } from '@/versions/meta';
import { registry } from '@/versions/registry';

export const metadata: Metadata = { title: 'Products', description: products.body };

export default function ProductsPage({ params }: { params: { version: string } }) {
  if (!isVersion(params.version)) notFound();
  const { Products } = registry[params.version];
  return <Products />;
}
