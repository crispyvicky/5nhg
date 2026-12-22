import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { blog } from '@/content/pages';
import { getPublishedPosts } from '@/lib/posts';
import { isVersion } from '@/versions/meta';
import { registry } from '@/versions/registry';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = { title: 'Insights', description: blog.body };

export default async function BlogPage({ params }: { params: { version: string } }) {
  if (!isVersion(params.version)) notFound();
  const posts = await getPublishedPosts();
  const { BlogIndex } = registry[params.version];
  return <BlogIndex posts={posts} />;
}
