'use client';

import { useRouter } from 'next/navigation';
import { FormEvent, useState } from 'react';
import RichEditor from './RichEditor';
import {
  Button,
  CoverPreview,
  ErrorText,
  Field,
  FormGrid,
  Row,
} from './styles';

export type BlogFormValues = {
  id?: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImage: string | null;
  status: 'DRAFT' | 'PUBLISHED';
};

export default function BlogEditorForm({
  initial,
}: {
  initial?: BlogFormValues;
}) {
  const router = useRouter();
  const [values, setValues] = useState<BlogFormValues>(
    initial || {
      title: '',
      slug: '',
      excerpt: '',
      content: '',
      coverImage: null,
      status: 'DRAFT',
    }
  );
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const uploadCover = async (file: File) => {
    const body = new FormData();
    body.append('file', file);
    const res = await fetch('/api/upload', { method: 'POST', body });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Upload failed');
    setValues((current) => ({ ...current, coverImage: data.url }));
  };

  const onSubmit = async (event: FormEvent, nextStatus?: 'DRAFT' | 'PUBLISHED') => {
    event.preventDefault();
    setSaving(true);
    setError('');

    try {
      const payload = {
        ...values,
        status: nextStatus || values.status,
      };

      const res = await fetch(
        values.id ? `/api/blogs/${values.id}` : '/api/blogs',
        {
          method: values.id ? 'PUT' : 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        }
      );
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Could not save blog');
      }
      router.push('/admin/blogs');
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not save blog');
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={(event) => onSubmit(event)}>
      <FormGrid>
        <Field>
          Title
          <input
            required
            value={values.title}
            onChange={(event) =>
              setValues((current) => ({ ...current, title: event.target.value }))
            }
            placeholder="e.g. How NHG sources quality APIs"
          />
        </Field>

        <Field>
          URL slug (optional)
          <input
            value={values.slug}
            onChange={(event) =>
              setValues((current) => ({ ...current, slug: event.target.value }))
            }
            placeholder="auto-generated from title if empty"
          />
        </Field>

        <Field>
          Short summary
          <textarea
            value={values.excerpt}
            onChange={(event) =>
              setValues((current) => ({
                ...current,
                excerpt: event.target.value,
              }))
            }
            placeholder="One or two sentences shown on the blog list"
          />
        </Field>

        <Field>
          Cover image
          <input
            type="file"
            accept="image/*"
            onChange={async (event) => {
              const file = event.target.files?.[0];
              if (!file) return;
              try {
                await uploadCover(file);
              } catch (err) {
                setError(err instanceof Error ? err.message : 'Upload failed');
              }
            }}
          />
        </Field>

        {values.coverImage ? (
          <CoverPreview>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={values.coverImage} alt="Cover preview" />
          </CoverPreview>
        ) : null}

        <div>
          <Field as="div">Blog content</Field>
          <RichEditor
            value={values.content}
            onChange={(content) =>
              setValues((current) => ({ ...current, content }))
            }
          />
        </div>

        {error ? <ErrorText>{error}</ErrorText> : null}

        <Row>
          <Button
            type="button"
            $variant="ghost"
            disabled={saving}
            onClick={(event) => onSubmit(event, 'DRAFT')}
          >
            {saving ? 'Saving…' : 'Save draft'}
          </Button>
          <Button
            type="button"
            disabled={saving}
            onClick={(event) => onSubmit(event, 'PUBLISHED')}
          >
            {saving ? 'Publishing…' : 'Publish'}
          </Button>
        </Row>
      </FormGrid>
    </form>
  );
}
