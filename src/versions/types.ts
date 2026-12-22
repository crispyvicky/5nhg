import type { ComponentType, ReactNode } from 'react';
import type { PostDetail, PostSummary } from '@/lib/posts';

export type VersionKit = {
  Shell: ComponentType<{ children: ReactNode }>;
  Home: ComponentType;
  About: ComponentType;
  Products: ComponentType;
  Capabilities: ComponentType;
  Contact: ComponentType;
  BlogIndex: ComponentType<{ posts: PostSummary[] }>;
  BlogPost: ComponentType<{ post: PostDetail }>;
};
