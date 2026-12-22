import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getPublishedPost } from '@/lib/posts';
import { isVersion } from '@/versions/meta';
import { registry } from '@/versions/registry';

export const dynamic = 'force-dynamic';

type Props = { params: { version: string; slug: string } };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await getPublishedPost(params.slug);
  if (!post) return { title: 'Insights' };
  return { title: post.title, description: post.excerpt || undefined };
}

export default async function BlogPostPage({ params }: Props) {
  if (!isVersion(params.version)) notFound();
  const post = await getPublishedPost(params.slug);
  if (!post) notFound();
  const { BlogPost } = registry[params.version];
  return <BlogPost post={post} />;
}
