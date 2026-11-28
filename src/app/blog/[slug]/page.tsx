import Image from 'next/image';
import { notFound } from 'next/navigation';
import { Article } from '@/components/Admin/styles';
import { prisma } from '@/lib/prisma';

export const dynamic = 'force-dynamic';

type Props = { params: { slug: string } };

export async function generateMetadata({ params }: Props) {
  const post = await prisma.post.findUnique({ where: { slug: params.slug } });
  if (!post || post.status !== 'PUBLISHED') {
    return { title: 'Blog | NHG Pharma' };
  }
  return {
    title: `${post.title} | NHG Pharma`,
    description: post.excerpt || undefined,
  };
}

export default async function BlogPostPage({ params }: Props) {
  const post = await prisma.post.findUnique({
    where: { slug: params.slug },
    include: { author: { select: { name: true } } },
  });

  if (!post || post.status !== 'PUBLISHED') notFound();

  return (
    <Article>
      <h1>{post.title}</h1>
      <p className="meta">
        {post.publishedAt
          ? new Date(post.publishedAt).toLocaleDateString()
          : ''}
        {post.author?.name ? ` · ${post.author.name}` : ''}
      </p>
      {post.coverImage ? (
        <div className="cover">
          <Image
            src={post.coverImage}
            alt={post.title}
            fill
            sizes="(max-width: 900px) 92vw, 52rem"
            priority
          />
        </div>
      ) : null}
      {post.excerpt ? (
        <p style={{ color: 'var(--link-color)', fontSize: '1.1rem', lineHeight: 1.7 }}>
          {post.excerpt}
        </p>
      ) : null}
      <div
        className="content"
        dangerouslySetInnerHTML={{ __html: post.content }}
      />
    </Article>
  );
}
