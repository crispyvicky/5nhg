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
import { Frame, It, Kicker, Lead, poster, Prose, Section, t, Tag, Wrap } from './ui';

export function BlogIndex({ posts }: { posts: PostSummary[] }) {
  const { href } = useVersionLinks('v2');
  return (
    <>
      <PageHero index={4} eyebrow={blog.eyebrow} lines={['Fresh', 'thinking', <It key="i">from NHG</It>]} body={blog.body} />
      <Section $tone="cream" $lift aria-label="Articles" style={{ paddingBottom: 'clamp(6rem, 12vw, 11rem)' }}>
        <Wrap>
          {posts.length === 0 ? (
            <Empty>
              <LogoMark size={48} />
              <p>{blog.empty}</p>
            </Empty>
          ) : (
            <Grid forwardedAs="ul" y={60}>
              {posts.map((p, i) => (
                <li key={p.id}>
                  <Link href={href(`blog/${p.slug}`)}>
                    <Frame className="ph">
                      {p.coverImage ? (
                        <PostCover src={p.coverImage} sizes="(max-width: 900px) 92vw, 33vw" priority={i === 0} />
                      ) : (
                        <div className="fallback" aria-hidden="true">
                          <LogoMark size={64} />
                        </div>
                      )}
                    </Frame>
                    <div className="meta">
                      <span>
                        {i + 1}/{posts.length}
                      </span>
                      {p.date ? <time dateTime={p.date}>{formatDate(p.date)}</time> : null}
                    </div>
                    <h2>{p.title}</h2>
                    {p.excerpt ? <p>{p.excerpt}</p> : null}
                    <Tag className="read">Read article</Tag>
                  </Link>
                </li>
              ))}
            </Grid>
          )}
        </Wrap>
      </Section>
    </>
  );
}

export function BlogPost({ post }: { post: PostDetail }) {
  const { href } = useVersionLinks('v2');
  return (
    <Article>
      <Wrap className="narrow">
        <Link href={href('blog')} className="back">
          <span aria-hidden="true">←</span> All insights
        </Link>
        <Kicker>{blog.eyebrow}</Kicker>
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

const Grid = styled(Reveal)`
  list-style: none;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1rem;

  a {
    display: grid;
    gap: 1rem;
    height: 100%;
    padding: 1rem 1rem 1.5rem;
    border-radius: 28px;
    background: ${t.paper};
    transition: background 0.4s, color 0.4s;

    &:hover {
      background: ${t.ink};
      color: ${t.paper};
    }

    &:hover .read {
      background: ${t.orange};
      color: ${t.ink};
      box-shadow: none;
    }

    &:hover img {
      transform: scale(1.06);
    }
  }

  .ph {
    width: 100%;
    aspect-ratio: 4 / 3;

    img {
      transition: transform 0.9s ${t.out};
    }
  }

  .fallback {
    position: absolute;
    inset: 0;
    display: grid;
    place-items: center;
    background: ${t.cobalt};
  }

  .meta {
    display: flex;
    justify-content: space-between;
    font-weight: 600;
    font-size: 0.82rem;
  }

  h2 {
    ${poster};
    font-size: clamp(2rem, 2.8vw, 2.6rem);
  }

  p {
    opacity: 0.8;
  }

  .read {
    justify-self: start;
    align-self: end;
  }

  @media (max-width: 900px) {
    grid-template-columns: minmax(0, 1fr);
  }
`;

const Empty = styled.div`
  display: grid;
  justify-items: center;
  gap: 1rem;
  padding: 5rem 1rem;
  border-radius: 28px;
  background: ${t.paper};
  color: ${t.muted};
`;

const Article = styled.article`
  padding-block: clamp(8rem, 15vw, 11rem) clamp(5rem, 10vw, 9rem);

  .narrow {
    max-width: 48rem;
    display: grid;
    gap: 1.25rem;
    justify-items: start;
  }

  .back {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    min-height: 44px;
    padding: 0 1.1rem;
    border-radius: 999px;
    box-shadow: inset 0 0 0 1px ${t.ink};
    font-weight: 600;

    &:hover {
      background: ${t.ink};
      color: ${t.paper};
    }
  }

  .title {
    ${poster};
    font-size: clamp(3rem, 7vw, 6.4rem);
  }

  .meta {
    font-weight: 600;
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
