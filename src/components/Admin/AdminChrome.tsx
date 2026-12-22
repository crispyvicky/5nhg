'use client';

import { signOut, useSession } from 'next-auth/react';
import { usePathname } from 'next/navigation';
import LogoMark from '@/components/Brand/LogoMark';
import {
  AdminRoot,
  AdminShell,
  Brand,
  Button,
  Main,
  NavLink,
  NavList,
  Sidebar,
  TopBar,
} from './styles';

export default function AdminChrome({
  children,
  title,
  actions,
}: {
  children: React.ReactNode;
  title: string;
  actions?: React.ReactNode;
}) {
  const pathname = usePathname();
  const { data } = useSession();

  return (
    <AdminRoot>
      <AdminShell>
        <Sidebar>
          <Brand>
            <LogoMark size={30} style={{ marginBottom: '0.75rem' }} />
            <strong>NHG Admin</strong>
            <span>{data?.user?.email || 'Signed in'}</span>
          </Brand>
          <NavList>
            <NavLink href="/admin" $active={pathname === '/admin'}>
              Dashboard
            </NavLink>
            <NavLink
              href="/admin/blogs"
              $active={pathname?.startsWith('/admin/blogs') || false}
            >
              Blogs
            </NavLink>
            <NavLink href="/v1/blog" $active={false}>
              View live blog
            </NavLink>
            <NavLink href="/" $active={false}>
              Back to website
            </NavLink>
          </NavList>
          <Button
            type="button"
            $variant="ghost"
            onClick={() => signOut({ callbackUrl: '/admin/login' })}
          >
            Sign out
          </Button>
        </Sidebar>
        <Main>
          <TopBar>
            <h1
              style={{
                fontSize: 'clamp(1.5rem, 3vw, 2rem)',
                fontWeight: 500,
                letterSpacing: '-0.03em',
              }}
            >
              {title}
            </h1>
            {actions}
          </TopBar>
          {children}
        </Main>
      </AdminShell>
    </AdminRoot>
  );
}
