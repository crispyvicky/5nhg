import type { Metadata } from 'next';
import ProductsClient from './ProductsClient';

export const metadata: Metadata = {
  title: 'Products | NHG Pharma',
  description:
    'Explore NHG Pharma APIs, intermediates, and pharmaceutical pellets for global markets.',
};

export default function ProductsPage() {
  return <ProductsClient />;
}
