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
import { Arrow, Eyebrow, Frame, Lead, mono, Panel, Prose, Section, t, tech, Wrap } from './ui';

export function BlogIndex({ posts }: { posts: PostSummary[] }) {
  const { href } = useVersionLinks('v3');
  return (
    <>
      <PageHero crumb="Insights" eyebrow={blog.eyebrow} lines={['Field', <em key="e">notes.</em>]} body={blog.body} />
      <Section aria-label="Articles" $tone="graphite">
        <Wrap>
          {posts.length === 0 ? (
            <Empty>
              <LogoMark size={48} />
              <p>{blog.empty}</p>
            </Empty>
          ) : (
            <Grid forwardedAs="ul" y={50}>
              {posts.map((p, i) => (
                <li key={p.id}>
                  <Link href={href(`blog/${p.slug}`)}>
                    <Frame className="ph">
                      {p.coverImage ? (
                        <PostCover src={p.coverImage} sizes="(max-width: 900px) 92vw, 33vw" priority={i === 0} />
                      ) : (
                        <div className="fallback" aria-hidden="true">
                          <LogoMark size={56} />
                        </div>
                      )}
                    </Frame>
                    <div className="meta">
                      <span>No. {String(i + 1).padStart(2, '0')}</span>
                      {p.date ? <time dateTime={p.date}>{formatDate(p.date)}</time> : null}
                    </div>
                    <h2>{p.title}</h2>
                    {p.excerpt ? <p>{p.excerpt}</p> : null}
                    <span className="read">
                      Read <Arrow />
                    </span>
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
  const { href } = useVersionLinks('v3');
  return (
    <Article>
      <Wrap className="narrow">
        <Link href={href('blog')} className="back">
          <span aria-hidden="true">←</span> All insights
        </Link>
        <Eyebrow>{blog.eyebrow}</Eyebrow>
        <MaskLines className="title" lines={[post.title]} />
        <p className="meta">
          {post.date ? <time dateTime={post.date}>{formatDate(post.date)}</time> : null}
          {post.author ? <span> · {post.author}</span> : null}
        </p>
        {post.excerpt ? <Lead>{post.excerpt}</Lead> : null}
      </Wrap>
      {post.coverImage ? (
        <Wrap>
          <Panel className="cover">
            <Frame className="ph">
              <PostCover src={post.coverImage} sizes="96vw" priority />
            </Frame>
          </Panel>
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
  border-top: 1px solid ${t.line};
  border-left: 1px solid ${t.line};

  li {
    border-right: 1px solid ${t.line};
    border-bottom: 1px solid ${t.line};
  }

  a {
    display: grid;
    gap: 1rem;
    height: 100%;
    padding: 1.25rem 1.25rem 1.75rem;
    transition: background 0.4s;

    &:hover {
      background: ${t.steel};
    }

    &:hover img {
      transform: scale(1.05);
    }

    &:hover .read {
      color: ${t.orange};
    }
  }

  .ph {
    width: 100%;
    aspect-ratio: 16 / 10;

    img {
      transition: transform 0.9s ${t.ease};
    }
  }

  .fallback {
    position: absolute;
    inset: 0;
    display: grid;
    place-items: center;
    background: ${t.steel};
  }

  .meta {
    display: flex;
    justify-content: space-between;
    ${mono};
    color: ${t.muted};
  }

  h2 {
    ${tech};
    font-weight: 700;
    font-size: clamp(1.8rem, 2.4vw, 2.3rem);
    line-height: 0.95;
  }

  p {
    color: ${t.muted};
  }

  .read {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    align-self: end;
    ${mono};
    transition: color 0.3s;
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
  border: 1px solid ${t.line};
  color: ${t.muted};
`;

const Article = styled.article`
  padding-block: calc(60px + clamp(3rem, 8vw, 6rem)) clamp(5rem, 10vw, 9rem);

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
    padding: 0 1rem;
    ${mono};
    box-shadow: inset 0 0 0 1px ${t.lineStrong};
    transition: background 0.3s, color 0.3s;

    &:hover {
      background: ${t.white};
      color: ${t.carbon};
    }
  }

  .title {
    ${tech};
    font-weight: 800;
    font-size: clamp(3rem, 7vw, 6.4rem);
    line-height: 0.9;
  }

  .meta {
    ${mono};
    color: ${t.muted};
  }

  .cover {
    margin: 3rem 0;
  }

  .ph {
    width: 100%;
    aspect-ratio: 21 / 9;
  }

  ${Prose} {
    margin-top: 2.5rem;
    width: 100%;
  }
`;
