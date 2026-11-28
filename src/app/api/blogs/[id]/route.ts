import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { z } from 'zod';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { slugify } from '@/lib/slugify';

const updateSchema = z.object({
  title: z.string().min(3).optional(),
  slug: z.string().optional(),
  excerpt: z.string().optional(),
  content: z.string().optional(),
  coverImage: z.string().nullable().optional(),
  status: z.enum(['DRAFT', 'PUBLISHED']).optional(),
});

type Params = { params: { id: string } };

export async function GET(_request: Request, { params }: Params) {
  const post = await prisma.post.findUnique({
    where: { id: params.id },
    include: { author: { select: { name: true, email: true } } },
  });

  if (!post) {
    return NextResponse.json({ error: 'Not found' }, { status: 404 });
  }

  const session = await getServerSession(authOptions);
  if (post.status !== 'PUBLISHED' && !session?.user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  return NextResponse.json(post);
}

export async function PUT(request: Request, { params }: Params) {
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const existing = await prisma.post.findUnique({ where: { id: params.id } });
  if (!existing) {
    return NextResponse.json({ error: 'Not found' }, { status: 404 });
  }

  const body = await request.json();
  const parsed = updateSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: 'Invalid data', details: parsed.error.flatten() },
      { status: 400 }
    );
  }

  const data = parsed.data;
  let slug = existing.slug;
  if (data.slug || data.title) {
    const nextSlug = slugify(data.slug || data.title || existing.title);
    if (nextSlug && nextSlug !== existing.slug) {
      const clash = await prisma.post.findFirst({
        where: { slug: nextSlug, NOT: { id: params.id } },
      });
      slug = clash ? `${nextSlug}-${Date.now().toString().slice(-4)}` : nextSlug;
    }
  }

  const nextStatus = data.status ?? existing.status;
  const publishedAt =
    nextStatus === 'PUBLISHED'
      ? existing.publishedAt || new Date()
      : null;

  const post = await prisma.post.update({
    where: { id: params.id },
    data: {
      title: data.title ?? existing.title,
      slug,
      excerpt: data.excerpt ?? existing.excerpt,
      content: data.content ?? existing.content,
      coverImage:
        data.coverImage === undefined ? existing.coverImage : data.coverImage,
      status: nextStatus,
      publishedAt,
    },
  });

  return NextResponse.json(post);
}

export async function DELETE(_request: Request, { params }: Params) {
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  await prisma.post.delete({ where: { id: params.id } });
  return NextResponse.json({ ok: true });
}
