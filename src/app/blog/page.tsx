import Image from 'next/image';
import { BlogCard, BlogCopy, BlogCover, BlogList } from '@/components/Admin/styles';
import { prisma } from '@/lib/prisma';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Blog | NHG Pharma',
  description: 'News, insights, and updates from New Horizon Global Pharma.',
};

export default async function BlogIndexPage() {
  const posts = await prisma.post.findMany({
    where: { status: 'PUBLISHED' },
    orderBy: [{ publishedAt: 'desc' }, { createdAt: 'desc' }],
  });

  return (
    <BlogList>
      <div>
        <p
          style={{
            color: 'var(--emerald)',
            fontSize: '0.78rem',
            fontWeight: 700,
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
            marginBottom: '0.75rem',
          }}
        >
          Insights
        </p>
        <h1
          style={{
            fontSize: 'clamp(2rem, 5vw, 3.4rem)',
            fontWeight: 400,
            letterSpacing: '-0.03em',
          }}
        >
          NHG Pharma Blog
        </h1>
        <p style={{ marginTop: '0.85rem', color: 'var(--link-color)', maxWidth: '40rem' }}>
          Practical updates on APIs, intermediates, pellets, and global
          pharmaceutical supply.
        </p>
      </div>

      {posts.length === 0 ? (
        <p style={{ color: 'var(--link-color)' }}>
          Published articles will appear here soon.
        </p>
      ) : (
        posts.map((post) => (
          <BlogCard key={post.id} href={`/blog/${post.slug}`}>
            <BlogCover>
              {post.coverImage ? (
                <Image
                  src={post.coverImage}
                  alt={post.title}
                  fill
                  sizes="(max-width: 800px) 100vw, 16rem"
                />
              ) : null}
            </BlogCover>
            <BlogCopy>
              <span>
                {post.publishedAt
                  ? new Date(post.publishedAt).toLocaleDateString()
                  : 'Article'}
              </span>
              <h2>{post.title}</h2>
              <p>{post.excerpt || 'Read the full article'}</p>
            </BlogCopy>
          </BlogCard>
        ))
      )}
    </BlogList>
  );
}
