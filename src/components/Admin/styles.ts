'use client';

import Link from 'next/link';
import { styled } from 'styled-components';

export const AdminRoot = styled.div`
  min-height: 100vh;
  background:
    radial-gradient(circle at 10% 0%, rgba(245, 130, 31, 0.12), transparent 35%),
    #0B1220;
  color: #F7F8FB;
`;

export const AdminShell = styled.div`
  display: grid;
  grid-template-columns: 16rem 1fr;
  min-height: 100vh;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
  }
`;

export const Sidebar = styled.aside`
  border-right: 1px solid rgba(255, 255, 255, 0.08);
  background: rgba(12, 18, 32, 0.92);
  padding: 1.5rem 1rem;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;

  @media (max-width: 900px) {
    border-right: 0;
    border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  }
`;

export const Brand = styled.div`
  padding: 0.35rem 0.65rem;

  strong {
    display: block;
    font-size: 1.05rem;
    letter-spacing: -0.02em;
  }

  span {
    color: rgba(247, 248, 251, 0.55);
    font-size: 0.78rem;
  }
`;

export const NavList = styled.nav`
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
`;

export const NavLink = styled(Link)<{ $active?: boolean }>`
  padding: 0.75rem 0.85rem;
  border-radius: 0.75rem;
  color: ${({ $active }) => ($active ? '#0B1830' : 'rgba(247,248,251,0.78)')};
  background: ${({ $active }) => ($active ? '#F5821F' : 'transparent')};
  font-weight: 600;
  transition: background 0.2s ease;

  &:hover {
    background: ${({ $active }) =>
      $active ? '#F5821F' : 'rgba(245, 130, 31, 0.12)'};
  }
`;

export const Main = styled.main`
  padding: 1.5rem clamp(1rem, 3vw, 2rem) 2.5rem;
`;

export const TopBar = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  margin-bottom: 1.5rem;
  flex-wrap: wrap;
`;

export const PageTitle = styled.h1`
  font-size: clamp(1.5rem, 3vw, 2rem);
  font-weight: 500;
  letter-spacing: -0.03em;
`;

export const Card = styled.section`
  border: 1px solid rgba(255, 255, 255, 0.08);
  background: rgba(18, 27, 46, 0.92);
  border-radius: 1.15rem;
  padding: 1.25rem;
`;

export const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1rem;
  margin-bottom: 1.25rem;

  @media (max-width: 800px) {
    grid-template-columns: 1fr;
  }
`;

export const StatCard = styled.div`
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 1rem;
  padding: 1.1rem 1.2rem;
  background: linear-gradient(
    145deg,
    rgba(245, 130, 31, 0.12),
    rgba(18, 27, 46, 0.9)
  );

  span {
    display: block;
    color: rgba(247, 248, 251, 0.6);
    font-size: 0.82rem;
    margin-bottom: 0.45rem;
  }

  strong {
    font-size: 1.8rem;
    font-weight: 500;
  }
`;

export const Button = styled.button<{ $variant?: 'primary' | 'ghost' | 'danger' }>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.4rem;
  min-height: 2.6rem;
  padding: 0.65rem 1rem;
  border-radius: 999px;
  border: 1px solid
    ${({ $variant }) =>
      $variant === 'ghost'
        ? 'rgba(255,255,255,0.14)'
        : $variant === 'danger'
          ? 'rgba(255,90,90,0.45)'
          : 'transparent'};
  background: ${({ $variant }) =>
    $variant === 'ghost'
      ? 'transparent'
      : $variant === 'danger'
        ? 'rgba(255,90,90,0.12)'
        : '#C2410C'};
  color: ${({ $variant }) =>
    $variant === 'danger' ? '#ffb4b4' : '#fff'};
  font-weight: 600;
  cursor: pointer;
`;

export const ButtonLink = styled(Link)<{ $variant?: 'primary' | 'ghost' }>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 2.6rem;
  padding: 0.65rem 1rem;
  border-radius: 999px;
  border: 1px solid
    ${({ $variant }) =>
      $variant === 'ghost' ? 'rgba(255,255,255,0.14)' : 'transparent'};
  background: ${({ $variant }) =>
    $variant === 'ghost' ? 'transparent' : '#C2410C'};
  color: #fff;
  font-weight: 600;
`;

export const Table = styled.table`
  width: 100%;
  border-collapse: collapse;

  th,
  td {
    text-align: left;
    padding: 0.9rem 0.55rem;
    border-bottom: 1px solid rgba(255, 255, 255, 0.08);
    vertical-align: middle;
  }

  th {
    color: rgba(247, 248, 251, 0.55);
    font-size: 0.78rem;
    text-transform: uppercase;
    letter-spacing: 0.08em;
  }

  @media (max-width: 800px) {
    display: block;
    overflow-x: auto;
  }
`;

export const Badge = styled.span<{ $tone?: 'green' | 'muted' }>`
  display: inline-flex;
  padding: 0.28rem 0.6rem;
  border-radius: 999px;
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  background: ${({ $tone }) =>
    $tone === 'green' ? 'rgba(245,130,31,0.18)' : 'rgba(255,255,255,0.08)'};
  color: ${({ $tone }) => ($tone === 'green' ? '#F5821F' : '#C9D0DC')};
`;

export const FormGrid = styled.div`
  display: grid;
  gap: 1rem;
`;

export const Field = styled.label`
  display: grid;
  gap: 0.4rem;
  color: rgba(247, 248, 251, 0.72);
  font-size: 0.88rem;

  input,
  textarea,
  select {
    width: 100%;
    border-radius: 0.8rem;
    border: 1px solid rgba(255, 255, 255, 0.12);
    background: rgba(6, 10, 20, 0.7);
    color: #fff;
    padding: 0.85rem 1rem;
    font: inherit;
  }

  textarea {
    min-height: 5.5rem;
    resize: vertical;
  }
`;

export const Row = styled.div`
  display: flex;
  gap: 0.75rem;
  flex-wrap: wrap;
  align-items: center;
`;

export const CoverPreview = styled.div`
  position: relative;
  width: 100%;
  max-width: 28rem;
  aspect-ratio: 16 / 9;
  border-radius: 1rem;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.1);
  background: #121B2E;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;

export const LoginWrap = styled.div`
  min-height: 100vh;
  display: grid;
  place-items: center;
  padding: 1.5rem;
  background:
    radial-gradient(circle at 80% 10%, rgba(245, 130, 31, 0.18), transparent 30%),
    #0B1220;
`;

export const LoginCard = styled.form`
  width: min(100%, 26rem);
  padding: 1.75rem;
  border-radius: 1.25rem;
  border: 1px solid rgba(255, 255, 255, 0.1);
  background: rgba(16, 24, 40, 0.96);
  display: grid;
  gap: 1rem;

  h1 {
    font-size: 1.7rem;
    font-weight: 500;
  }

  p {
    color: rgba(247, 248, 251, 0.6);
    margin-top: -0.35rem;
  }
`;

export const ErrorText = styled.div`
  color: #ff9d9d;
  font-size: 0.9rem;
`;

export const EditorShell = styled.div`
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 1rem;
  overflow: hidden;
  background: rgba(6, 10, 20, 0.65);
`;

export const Toolbar = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.55rem;
  padding: 0.75rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  background: rgba(18, 27, 46, 0.95);

  label {
    display: inline-flex;
    align-items: center;
    gap: 0.35rem;
    font-size: 0.78rem;
    color: rgba(247, 248, 251, 0.7);

    input[type='color'] {
      width: 1.8rem;
      height: 1.8rem;
      border: 0;
      background: transparent;
      padding: 0;
    }
  }
`;

export const ToolbarGroup = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.35rem;
  padding-right: 0.55rem;
  border-right: 1px solid rgba(255, 255, 255, 0.08);

  &:last-child {
    border-right: 0;
  }
`;

export const ToolbarButton = styled.button<{ $active?: boolean }>`
  border: 1px solid
    ${({ $active }) =>
      $active ? 'rgba(245,130,31,0.55)' : 'rgba(255,255,255,0.1)'};
  background: ${({ $active }) =>
    $active ? 'rgba(245,130,31,0.18)' : 'rgba(255,255,255,0.03)'};
  color: #fff;
  border-radius: 0.55rem;
  padding: 0.4rem 0.55rem;
  font-size: 0.78rem;
  font-weight: 600;
  cursor: pointer;
`;

export const EditorBody = styled.div`
  .nhg-editor {
    min-height: 22rem;
    padding: 1.1rem 1.15rem 1.5rem;
    outline: none;
    line-height: 1.7;
  }

  .nhg-editor p.is-editor-empty:first-child::before {
    color: rgba(247, 248, 251, 0.35);
    content: attr(data-placeholder);
    float: left;
    height: 0;
    pointer-events: none;
  }

  .nhg-editor h1,
  .nhg-editor h2,
  .nhg-editor h3 {
    line-height: 1.2;
    margin: 1rem 0 0.55rem;
  }

  .nhg-editor p {
    margin: 0.55rem 0;
  }

  .nhg-editor ul,
  .nhg-editor ol {
    padding-left: 1.3rem;
    margin: 0.55rem 0;
  }

  .nhg-editor img {
    max-width: 100%;
    border-radius: 0.75rem;
    margin: 0.75rem 0;
  }

  .nhg-editor a {
    color: #F5821F;
    text-decoration: underline;
  }

  .nhg-editor blockquote {
    border-left: 3px solid #F5821F;
    margin: 0.8rem 0;
    padding-left: 0.9rem;
    color: rgba(247, 248, 251, 0.75);
  }
`;

export const BlogList = styled.div`
  width: min(92%, 90rem);
  margin: 6.5rem auto 4rem;
  display: grid;
  gap: 1.25rem;
`;

export const BlogCard = styled(Link)`
  display: grid;
  grid-template-columns: 16rem 1fr;
  gap: 1.25rem;
  padding: 1rem;
  border-radius: 1.25rem;
  border: 1px solid var(--soft-border);
  background: var(--surface);
  transition: transform 0.25s ease;

  &:hover {
    transform: translateY(-2px);
  }

  @media (max-width: 800px) {
    grid-template-columns: 1fr;
  }
`;

export const BlogCover = styled.div`
  position: relative;
  min-height: 11rem;
  border-radius: 1rem;
  overflow: hidden;
  background: color-mix(in srgb, var(--surface) 80%, var(--emerald) 20%);

  img {
    object-fit: cover;
  }
`;

export const BlogCopy = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 0.55rem;

  h2 {
    font-size: clamp(1.3rem, 2.4vw, 1.8rem);
    font-weight: 500;
  }

  p {
    color: var(--link-color);
    line-height: 1.6;
  }

  span {
    color: var(--emerald);
    font-size: 0.78rem;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    font-weight: 700;
  }
`;

export const Article = styled.article`
  width: min(92%, 52rem);
  margin: 6.5rem auto 4rem;

  h1 {
    font-size: clamp(2rem, 5vw, 3.4rem);
    font-weight: 400;
    letter-spacing: -0.03em;
    line-height: 1.08;
  }

  .meta {
    margin-top: 0.85rem;
    color: var(--link-color);
    font-size: 0.92rem;
  }

  .cover {
    position: relative;
    margin: 1.5rem 0 1.75rem;
    aspect-ratio: 16 / 9;
    border-radius: 1.25rem;
    overflow: hidden;
    border: 1px solid var(--soft-border);
  }

  .content {
    line-height: 1.75;
    color: var(--light-gray);

    h1,
    h2,
    h3 {
      color: var(--white);
      margin: 1.4rem 0 0.6rem;
    }

    p {
      margin: 0.7rem 0;
    }

    ul,
    ol {
      padding-left: 1.3rem;
      margin: 0.7rem 0;
    }

    img {
      max-width: 100%;
      border-radius: 0.9rem;
      margin: 1rem 0;
    }

    a {
      color: var(--emerald);
    }

    blockquote {
      border-left: 3px solid var(--emerald);
      margin: 1rem 0;
      padding-left: 0.9rem;
    }
  }
`;
