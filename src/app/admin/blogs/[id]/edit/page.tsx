import { getServerSession } from 'next-auth';
import { notFound, redirect } from 'next/navigation';
import AdminChrome from '@/components/Admin/AdminChrome';
import BlogEditorForm from '@/components/Admin/BlogEditorForm';
import { Card } from '@/components/Admin/styles';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

type Props = { params: { id: string } };

export default async function EditBlogPage({ params }: Props) {
  const session = await getServerSession(authOptions);
  if (!session?.user) redirect('/admin/login');

  const post = await prisma.post.findUnique({ where: { id: params.id } });
  if (!post) notFound();

  return (
    <AdminChrome title="Edit blog">
      <Card>
        <BlogEditorForm
          initial={{
            id: post.id,
            title: post.title,
            slug: post.slug,
            excerpt: post.excerpt,
            content: post.content,
            coverImage: post.coverImage,
            status: post.status as 'DRAFT' | 'PUBLISHED',
          }}
        />
      </Card>
    </AdminChrome>
  );
}
