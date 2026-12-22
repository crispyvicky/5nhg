'use client';

import Link from 'next/link';
import styled from 'styled-components';
import LogoMark from '@/components/Brand/LogoMark';
import { blog } from '@/content/pages';
import { formatDate, type PostDetail, type PostSummary } from '@/lib/posts';
import Reveal from '@/motion/Reveal';
import { PostCover, useVersionLinks } from '../shared';
import PageHero from './PageHero';
import { Box, grotesk, Hi, Pic, Prose, t, Tag, Wrap } from './ui';

export function BlogIndex({ posts }: { posts: PostSummary[] }) {
  const { href } = useVersionLinks('v4');
  return (
    <>
      <PageHero
        index="(Insights)"
        title={
          <>
            NHG <Hi>Insights.</Hi>
          </>
        }
        body={blog.body}
      />
      <Sec aria-label="Articles">
        <Wrap>
          {posts.length === 0 ? (
            <Box className="empty">
              <LogoMark size={48} />
              <p>{blog.empty}</p>
            </Box>
          ) : (
            <Reveal as="ul" className="grid" y={40} stagger={0.06} duration={0.6}>
              {posts.map((p, i) => (
                <li key={p.id}>
                  <Link href={href(`blog/${p.slug}`)}>
                    <Pic className="ph">
                      {p.coverImage ? (
                        <PostCover src={p.coverImage} sizes="(max-width: 900px) 96vw, 33vw" />
                      ) : (
                        <div className="fb" aria-hidden="true">
                          <LogoMark size={56} />
                        </div>
                      )}
                      <Tag className="no" aria-hidden="true">
                        ({String(i + 1).padStart(2, '0')})
                      </Tag>
                    </Pic>
                    <div className="txt">
                      {p.date ? (
                        <Tag>
                          <time dateTime={p.date}>{formatDate(p.date)}</time>
                        </Tag>
                      ) : null}
                      <h2>{p.title}</h2>
                      {p.excerpt ? <p>{p.excerpt}</p> : null}
                      <span className="more">Read →</span>
                    </div>
                  </Link>
                </li>
              ))}
            </Reveal>
          )}
        </Wrap>
      </Sec>
    </>
  );
}

export function BlogPost({ post }: { post: PostDetail }) {
  const { href } = useVersionLinks('v4');
  return (
    <Art>
      <Wrap>
        <div className="meta">
          <Link href={href('blog')} className="back">
            ← All insights
          </Link>
          <Tag>
            {post.date ? <time dateTime={post.date}>{formatDate(post.date)}</time> : null}
            {post.author ? ` — ${post.author}` : null}
          </Tag>
        </div>
        <h1>{post.title}</h1>
        {post.excerpt ? <Box className="ex">{post.excerpt}</Box> : null}
        {post.coverImage ? (
          <Pic className="cover">
            <PostCover src={post.coverImage} sizes="96vw" priority />
          </Pic>
        ) : null}
        <Prose className="body" dangerouslySetInnerHTML={{ __html: post.content }} />
      </Wrap>
    </Art>
  );
}

const Sec = styled.section`
  padding-bottom: clamp(4rem, 8vw, 7rem);

  .empty {
    display: flex;
    align-items: center;
    gap: 1.25rem;
    padding: 2rem;
    font-size: 1.2rem;
    font-weight: 600;
  }

  .grid {
    list-style: none;
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 1.5rem;
  }

  a {
    display: grid;
    height: 100%;
    border: ${t.border};
    background: ${t.paper};
    box-shadow: 8px 8px 0 #111;
    transition: transform 0.15s steps(2), box-shadow 0.15s steps(2);

    &:hover {
      transform: translate(8px, 8px);
      box-shadow: 0 0 0 #111;
    }

    &:hover .more {
      background: ${t.accent};
    }
  }

  .ph {
    aspect-ratio: 4 / 3;
    border: 0;
    border-bottom: ${t.border};
  }

  .fb {
    position: absolute;
    inset: 0;
    display: grid;
    place-items: center;
  }

  .no {
    position: absolute;
    top: 0;
    left: 0;
    padding: 0.4rem 0.6rem;
    background: #111;
    color: ${t.bg};
  }

  .txt {
    display: grid;
    gap: 0.75rem;
    align-content: start;
    padding: 1.5rem;
  }

  h2 {
    ${grotesk};
    font-size: 1.8rem;
    line-height: 0.95;
  }

  .more {
    justify-self: start;
    padding: 0.3rem 0.7rem;
    border: ${t.thin};
    font-family: var(--font-display), sans-serif;
    font-weight: 800;
    text-transform: uppercase;
    font-size: 0.8rem;
  }

  @media (max-width: 900px) {
    .grid {
      grid-template-columns: 1fr;
    }
  }
`;

const Art = styled.article`
  padding-block: calc(64px + clamp(1.5rem, 4vw, 3rem)) clamp(4rem, 8vw, 7rem);

  .meta {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 1rem;
    padding-bottom: 1rem;
    border-bottom: ${t.border};
    margin-bottom: 2rem;
  }

  .back {
    display: inline-flex;
    align-items: center;
    min-height: 44px;
    padding: 0 1rem;
    border: ${t.border};
    font-weight: 700;

    &:hover {
      background: ${t.accent};
    }
  }

  h1 {
    ${grotesk};
    font-size: clamp(2.4rem, 6.4vw, 6.6rem);
    max-width: 18ch;
  }

  .ex {
    margin-top: 2rem;
    padding: 1.5rem;
    max-width: 46rem;
    font-size: 1.2rem;
    line-height: 1.5;
  }

  .cover {
    margin-top: 2.5rem;
    aspect-ratio: 21 / 9;
    box-shadow: 12px 12px 0 #111;
  }

  .body {
    max-width: 46rem;
    margin-top: 3rem;
  }
`;
