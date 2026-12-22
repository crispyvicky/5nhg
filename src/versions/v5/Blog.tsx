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
import { Arrow, Frame, grotesk, Label, Lead, Mark, mono, Prose, Section, t, Wrap } from './ui';

const tones = [t.lilac, t.mint, t.paper];

export function BlogIndex({ posts }: { posts: PostSummary[] }) {
  const { href } = useVersionLinks('v5');
  return (
    <>
      <PageHero label={blog.eyebrow} lines={['Notes from', <Mark key="m" $c="mint">the lab bench.</Mark>]} body={blog.body} />
      <Section aria-label="Articles" style={{ paddingTop: 0 }}>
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
                  <Link href={href(`blog/${p.slug}`)} style={{ background: tones[i % 3] }}>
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
                      {p.date ? <time dateTime={p.date}>{formatDate(p.date)}</time> : <span />}
                      <span className="go" aria-hidden="true">
                        <Arrow />
                      </span>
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
  const { href } = useVersionLinks('v5');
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

const Grid = styled(Reveal)`
  list-style: none;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1rem;

  a {
    display: grid;
    gap: 1rem;
    height: 100%;
    padding: 1rem 1rem 1.75rem;
    border-radius: 32px;
    box-shadow: inset 0 0 0 1.5px ${t.ink};
    transition: transform 0.5s ${t.ease};

    &:hover {
      transform: translateY(-6px) rotate(-0.8deg);
    }

    &:hover img {
      transform: scale(1.05);
    }

    &:hover .go {
      background: ${t.ink};
      color: ${t.cream};
    }
  }

  .ph {
    width: 100%;
    aspect-ratio: 4 / 3;
    border-radius: 24px;

    img {
      transition: transform 0.9s ${t.ease};
    }
  }

  .fallback {
    position: absolute;
    inset: 0;
    display: grid;
    place-items: center;
    background: ${t.cream};
  }

  .meta {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding-inline: 0.5rem;
    ${mono};
    font-weight: 600;
  }

  .go {
    display: grid;
    place-items: center;
    width: 40px;
    height: 40px;
    border-radius: 50%;
    box-shadow: inset 0 0 0 1.5px ${t.ink};
    transition: background 0.3s, color 0.3s;
  }

  h2 {
    ${grotesk};
    font-size: clamp(2rem, 2.6vw, 2.5rem);
    padding-inline: 0.5rem;
  }

  p {
    padding-inline: 0.5rem;
    opacity: 0.8;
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
  border-radius: 32px;
  background: ${t.paper};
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
    box-shadow: inset 0 0 0 1.5px ${t.ink};
    font-weight: 600;
    transition: background 0.3s;

    &:hover {
      background: ${t.lilac};
    }
  }

  .title {
    ${grotesk};
    font-size: clamp(2.5rem, 5.6vw, 5.4rem);
  }

  .meta {
    ${mono};
    opacity: 0.7;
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
