import { getServerSession } from 'next-auth';
import { redirect } from 'next/navigation';
import AdminChrome from '@/components/Admin/AdminChrome';
import { ButtonLink, Card, StatCard, StatsGrid } from '@/components/Admin/styles';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

export default async function AdminDashboardPage() {
  const session = await getServerSession(authOptions);
  if (!session?.user) redirect('/admin/login');

  const [total, published, drafts] = await Promise.all([
    prisma.post.count(),
    prisma.post.count({ where: { status: 'PUBLISHED' } }),
    prisma.post.count({ where: { status: 'DRAFT' } }),
  ]);

  return (
    <AdminChrome
      title="Dashboard"
      actions={<ButtonLink href="/admin/blogs/new">New blog</ButtonLink>}
    >
      <StatsGrid>
        <StatCard>
          <span>Total blogs</span>
          <strong>{total}</strong>
        </StatCard>
        <StatCard>
          <span>Published</span>
          <strong>{published}</strong>
        </StatCard>
        <StatCard>
          <span>Drafts</span>
          <strong>{drafts}</strong>
        </StatCard>
      </StatsGrid>
      <Card>
        <p style={{ color: 'rgba(244,247,244,0.7)', lineHeight: 1.6 }}>
          Welcome, {session.user.name || 'Admin'}. Use Blogs to create and edit
          articles with the rich text editor, upload images, and publish when
          ready. Non-technical teammates can manage content from this panel.
        </p>
      </Card>
    </AdminChrome>
  );
}
