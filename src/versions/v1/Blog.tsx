'use client';

import Link from 'next/link';
import styled from 'styled-components';
import LogoMark from '@/components/Brand/LogoMark';
import { blog } from '@/content/pages';
import { formatDate, type PostDetail, type PostSummary } from '@/lib/posts';
import MaskLines from '@/motion/MaskLines';
import Reveal from '@/motion/Reveal';
import { PostCover, useVersionLinks } from '../shared';
import PageHero from './PageHero';
import { Arrow, cond, Frame, Label, Lead, Prose, Serif, t, Wrap } from './ui';

export function BlogIndex({ posts }: { posts: PostSummary[] }) {
  const { href } = useVersionLinks('v1');
  return (
    <>
      <PageHero index="04" eyebrow={blog.eyebrow} lines={['NHG Pharma', <Serif key="s">insights.</Serif>]} body={blog.body} />
      <List aria-label="Articles">
        <Wrap>
          {posts.length === 0 ? (
            <div className="empty">
              <LogoMark size={48} />
              <p>{blog.empty}</p>
            </div>
          ) : (
            <Reveal as="ul" className="grid" y={50}>
              {posts.map((p, i) => (
                <li key={p.id} className={i === 0 ? 'feature' : undefined}>
                  <Link href={href(`blog/${p.slug}`)}>
                    <Frame className="ph">
                      {p.coverImage ? (
                        <PostCover src={p.coverImage} sizes="(max-width: 900px) 92vw, 50vw" priority={i === 0} />
                      ) : (
                        <div className="fallback" aria-hidden="true">
                          <LogoMark size={64} />
                        </div>
                      )}
                    </Frame>
                    <div className="txt">
                      <p className="meta">
                        <span>{String(i + 1).padStart(2, '0')}</span>
                        {p.date ? <time dateTime={p.date}>{formatDate(p.date)}</time> : null}
                      </p>
                      <h2>{p.title}</h2>
                      {p.excerpt ? <p className="ex">{p.excerpt}</p> : null}
                      <span className="more">
                        Read article <Arrow />
                      </span>
                    </div>
                  </Link>
                </li>
              ))}
            </Reveal>
          )}
        </Wrap>
      </List>
    </>
  );
}

export function BlogPost({ post }: { post: PostDetail }) {
  const { href } = useVersionLinks('v1');
  return (
    <Article>
      <Wrap className="narrow">
        <Link href={href('blog')} className="back">
          <span aria-hidden="true">←</span> All insights
        </Link>
        <Label>{blog.eyebrow}</Label>
        <MaskLines className="title" lines={[post.title]} />
        <p className="meta">
          {post.date ? <time dateTime={post.date}>{formatDate(post.date)}</time> : null}
          {post.author ? <span> · {post.author}</span> : null}
        </p>
        {post.excerpt ? <Lead>{post.excerpt}</Lead> : null}
      </Wrap>
      {post.coverImage ? (
        <Wrap>
          <Frame className="cover">
            <PostCover src={post.coverImage} sizes="96vw" priority />
          </Frame>
        </Wrap>
      ) : null}
      <Wrap className="narrow">
        <Prose dangerouslySetInnerHTML={{ __html: post.content }} />
      </Wrap>
    </Article>
  );
}

const List = styled.section`
  padding-block: clamp(3rem, 6vw, 5rem) clamp(5rem, 10vw, 9rem);

  .grid {
    list-style: none;
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 3rem 1.5rem;
  }

  .feature {
    grid-column: 1 / -1;

    a {
      grid-template-columns: minmax(0, 1.3fr) minmax(0, 1fr);
      align-items: end;
    }

    .ph {
      aspect-ratio: 16 / 10;
    }

    h2 {
      font-size: clamp(2.6rem, 5vw, 4.6rem);
    }
  }

  a {
    display: grid;
    gap: 1.5rem;

    &:hover img {
      transform: scale(1.05);
    }

    &:hover .more {
      gap: 1rem;
    }
  }

  .ph {
    width: 100%;
    aspect-ratio: 4 / 3;

    img {
      transition: transform 1.2s ${t.ease};
    }
  }

  .fallback {
    position: absolute;
    inset: 0;
    display: grid;
    place-items: center;
    background: ${t.sand};
  }

  .txt {
    display: grid;
    gap: 0.75rem;
    padding-top: 1rem;
    border-top: 1px solid ${t.ink};
  }

  .meta {
    display: flex;
    gap: 1rem;
    font-family: var(--font-mono), monospace;
    font-size: 0.78rem;
    color: ${t.muted};
  }

  h2 {
    ${cond};
    font-weight: 700;
    font-size: clamp(1.9rem, 2.6vw, 2.4rem);
    line-height: 0.92;
  }

  .ex {
    color: ${t.muted};
  }

  .more {
    display: inline-flex;
    align-items: center;
    gap: 0.6rem;
    font-weight: 600;
    color: ${t.accentInk};
    transition: gap 0.4s ${t.ease};
  }

  .empty {
    display: grid;
    justify-items: center;
    gap: 1rem;
    padding: 5rem 1rem;
    border-radius: 28px;
    background: ${t.paper};
    color: ${t.muted};
  }

  @media (max-width: 900px) {
    .grid {
      grid-template-columns: minmax(0, 1fr);
    }

    .feature a {
      grid-template-columns: minmax(0, 1fr);
    }
  }
`;

const Article = styled.article`
  padding-block: clamp(8rem, 15vw, 11rem) clamp(4rem, 8vw, 7rem);

  .narrow {
    max-width: 48rem;
    display: grid;
    gap: 1.25rem;
    justify-items: start;
  }

  .back {
    display: inline-flex;
    gap: 0.5rem;
    min-height: 44px;
    align-items: center;
    font-weight: 600;
    color: ${t.muted};

    &:hover {
      color: ${t.ink};
    }
  }

  .title {
    ${cond};
    font-weight: 700;
    font-size: clamp(3rem, 7vw, 6rem);
    line-height: 0.88;
  }

  .meta {
    font-family: var(--font-mono), monospace;
    font-size: 0.85rem;
    color: ${t.muted};
  }

  .cover {
    width: 100%;
    aspect-ratio: 21 / 9;
    margin: 3rem 0;
  }

  ${Prose} {
    margin-top: 2.5rem;
    width: 100%;
  }
`;
