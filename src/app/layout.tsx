import Layout from '@/components/Layout';
import { fontVariables } from '@/brand/fonts';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: {
    default: 'NHG Pharma | New Horizon Global Pharma',
    template: '%s | NHG Pharma',
  },
  description:
    'Global pharmaceutical sourcing and supply across APIs, intermediates, and pellets. An HRV Company.',
  icons: { icon: '/brand/mark.svg' },
  themeColor: '#0B1830',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={fontVariables} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        <Layout>{children}</Layout>
      </body>
    </html>
  );
}
