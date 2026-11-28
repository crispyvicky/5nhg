'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { Button } from './styles';

export default function DeleteBlogButton({ id }: { id: string }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const onDelete = async () => {
    if (!window.confirm('Delete this blog permanently?')) return;
    setLoading(true);
    const res = await fetch(`/api/blogs/${id}`, { method: 'DELETE' });
    setLoading(false);
    if (!res.ok) {
      window.alert('Could not delete blog');
      return;
    }
    router.refresh();
  };

  return (
    <Button type="button" $variant="danger" onClick={onDelete} disabled={loading}>
      {loading ? 'Deleting…' : 'Delete'}
    </Button>
  );
}
