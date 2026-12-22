'use client';

import Link from 'next/link';
import styled from 'styled-components';
import LogoMark from '@/components/Brand/LogoMark';
import { blog } from '@/content/pages';
import { formatDate, type PostDetail, type PostSummary } from '@/lib/posts';
import MaskLines from '@/motion/MaskLines';
import Reveal from '@/motion/Reveal';
import { PostCover, useVersionLinks } from '../shared';
import { PageHero } from './Sections';
import { Arrow, Eyebrow, Frame, head, Lead, mono, Prose, Section, t, Wrap } from './ui';

export function BlogIndex({ posts }: { posts: PostSummary[] }) {
  const { href } = useVersionLinks('v6');
  return (
    <>
      <PageHero eyebrow={blog.eyebrow} title={blog.title} body={blog.body} />
      <Section aria-label="Articles" style={{ paddingTop: 0 }}>
        <Wrap>
          {posts.length === 0 ? (
            <Empty>
              <LogoMark size={44} />
              <p>{blog.empty}</p>
            </Empty>
          ) : (
            <Grid forwardedAs="ul" y={40}>
              {posts.map((p, i) => (
                <li key={p.id}>
                  <Link href={href(`blog/${p.slug}`)}>
                    <Frame className="ph">
                      {p.coverImage ? (
                        <PostCover src={p.coverImage} sizes="(max-width: 900px) 92vw, 33vw" priority={i === 0} />
                      ) : (
                        <div className="fallback" aria-hidden="true">
                          <LogoMark size={48} />
                        </div>
                      )}
                    </Frame>
                    <div className="meta">
                      {p.date ? <time dateTime={p.date}>{formatDate(p.date)}</time> : <span />}
                      <Arrow />
                    </div>
                    <h2>{p.title}</h2>
                    {p.excerpt ? <p>{p.excerpt}</p> : null}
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
  const { href } = useVersionLinks('v6');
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
    align-content: start;
    gap: 0.9rem;
    height: 100%;
    padding: 0.75rem 0.75rem 1.5rem;
    border-radius: 24px;
    background: ${t.white};
    box-shadow: inset 0 0 0 1px ${t.line};
    transition: box-shadow 0.4s, transform 0.5s ${t.ease};

    &:hover {
      transform: translateY(-4px);
      box-shadow: inset 0 0 0 1px ${t.lineStrong}, 0 30px 60px -40px rgba(11, 15, 23, 0.35);
    }

    &:hover img {
      transform: scale(1.04);
    }
  }

  .ph {
    aspect-ratio: 4 / 3;
    border-radius: 18px;
  }

  .fallback {
    position: absolute;
    inset: 0;
    display: grid;
    place-items: center;
    background: ${t.alabaster};
  }

  .meta,
  h2,
  p {
    padding-inline: 0.5rem;
  }

  .meta {
    display: flex;
    justify-content: space-between;
    align-items: center;
    ${mono};
    color: ${t.slate};
  }

  h2 {
    ${head};
    font-size: 1.6rem;
  }

  p {
    color: ${t.slate};
    line-height: 1.6;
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
  border-radius: 24px;
  background: ${t.white};
  box-shadow: inset 0 0 0 1px ${t.line};
  color: ${t.slate};
`;

const Article = styled.article`
  padding-block: clamp(8rem, 15vw, 10.5rem) clamp(5rem, 10vw, 8rem);

  .narrow {
    max-width: 46rem;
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
    border-radius: 999px;
    box-shadow: inset 0 0 0 1px ${t.lineStrong};
    font-weight: 500;
    transition: background 0.3s;

    &:hover {
      background: ${t.white};
    }
  }

  .title {
    ${head};
    font-size: clamp(2.4rem, 5vw, 4.6rem);
    visibility: hidden;
  }

  .meta {
    ${mono};
    color: ${t.slate};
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
