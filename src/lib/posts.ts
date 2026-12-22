import { prisma } from '@/lib/prisma';

export type PostSummary = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  coverImage: string | null;
  date: string | null;
};

export type PostDetail = PostSummary & { content: string; author: string | null };

const toDate = (d: Date | null) => (d ? d.toISOString() : null);

export async function getPublishedPosts(): Promise<PostSummary[]> {
  const posts = await prisma.post.findMany({
    where: { status: 'PUBLISHED' },
    orderBy: [{ publishedAt: 'desc' }, { createdAt: 'desc' }],
  });
  return posts.map((p) => ({
    id: p.id,
    slug: p.slug,
    title: p.title,
    excerpt: p.excerpt,
    coverImage: p.coverImage,
    date: toDate(p.publishedAt ?? p.createdAt),
  }));
}

export async function getPublishedPost(slug: string): Promise<PostDetail | null> {
  const post = await prisma.post.findUnique({
    where: { slug },
    include: { author: { select: { name: true } } },
  });
  if (!post || post.status !== 'PUBLISHED') return null;
  return {
    id: post.id,
    slug: post.slug,
    title: post.title,
    excerpt: post.excerpt,
    coverImage: post.coverImage,
    date: toDate(post.publishedAt ?? post.createdAt),
    content: post.content,
    author: post.author?.name ?? null,
  };
}

export const formatDate = (iso: string | null) =>
  iso
    ? new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
    : '';
