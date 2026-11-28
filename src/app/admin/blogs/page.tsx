import { getServerSession } from 'next-auth';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import AdminChrome from '@/components/Admin/AdminChrome';
import {
  Badge,
  ButtonLink,
  Card,
  Table,
} from '@/components/Admin/styles';
import DeleteBlogButton from '@/components/Admin/DeleteBlogButton';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

export default async function AdminBlogsPage() {
  const session = await getServerSession(authOptions);
  if (!session?.user) redirect('/admin/login');

  const posts = await prisma.post.findMany({
    orderBy: { updatedAt: 'desc' },
  });

  return (
    <AdminChrome
      title="Blogs"
      actions={<ButtonLink href="/admin/blogs/new">New blog</ButtonLink>}
    >
      <Card>
        {posts.length === 0 ? (
          <p style={{ color: 'rgba(244,247,244,0.65)' }}>
            No blogs yet. Create your first article.
          </p>
        ) : (
          <Table>
            <thead>
              <tr>
                <th>Title</th>
                <th>Status</th>
                <th>Updated</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {posts.map((post) => (
                <tr key={post.id}>
                  <td>
                    <strong>{post.title}</strong>
                    <div style={{ color: 'rgba(244,247,244,0.45)', fontSize: '0.82rem' }}>
                      /blog/{post.slug}
                    </div>
                  </td>
                  <td>
                    <Badge $tone={post.status === 'PUBLISHED' ? 'green' : 'muted'}>
                      {post.status}
                    </Badge>
                  </td>
                  <td>{new Date(post.updatedAt).toLocaleDateString()}</td>
                  <td style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                    <Link href={`/admin/blogs/${post.id}/edit`}>Edit</Link>
                    {post.status === 'PUBLISHED' ? (
                      <Link href={`/blog/${post.slug}`} target="_blank">
                        View
                      </Link>
                    ) : null}
                    <DeleteBlogButton id={post.id} />
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        )}
      </Card>
    </AdminChrome>
  );
}
