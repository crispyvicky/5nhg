import { getServerSession } from 'next-auth';
import { redirect } from 'next/navigation';
import AdminChrome from '@/components/Admin/AdminChrome';
import BlogEditorForm from '@/components/Admin/BlogEditorForm';
import { Card } from '@/components/Admin/styles';
import { authOptions } from '@/lib/auth';

export default async function NewBlogPage() {
  const session = await getServerSession(authOptions);
  if (!session?.user) redirect('/admin/login');

  return (
    <AdminChrome title="New blog">
      <Card>
        <BlogEditorForm />
      </Card>
    </AdminChrome>
  );
}
