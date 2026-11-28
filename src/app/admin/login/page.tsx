'use client';

import { FormEvent, useState } from 'react';
import { signIn } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { Button, ErrorText, Field, LoginCard, LoginWrap } from '@/components/Admin/styles';

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('admin@nhgpharma.com');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setLoading(true);
    setError('');

    const result = await signIn('credentials', {
      email,
      password,
      redirect: false,
    });

    setLoading(false);

    if (result?.error) {
      setError('Invalid email or password');
      return;
    }

    router.replace('/admin');
    router.refresh();
  };

  return (
    <LoginWrap>
      <LoginCard onSubmit={onSubmit}>
        <h1>NHG Admin</h1>
        <p>Sign in to manage blogs and images.</p>
        <Field>
          Email
          <input
            type="email"
            required
            autoComplete="username"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />
        </Field>
        <Field>
          Password
          <input
            type="password"
            required
            autoComplete="current-password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
        </Field>
        {error ? <ErrorText>{error}</ErrorText> : null}
        <Button type="submit" disabled={loading}>
          {loading ? 'Signing in…' : 'Sign in'}
        </Button>
      </LoginCard>
    </LoginWrap>
  );
}
