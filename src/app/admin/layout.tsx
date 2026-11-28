import AuthSessionProvider from '@/components/Admin/SessionProvider';

export const metadata = {
  title: 'NHG Pharma Admin',
  description: 'Secure admin panel for NHG Pharma blogs and content.',
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <AuthSessionProvider>{children}</AuthSessionProvider>;
}
