'use client';

import { ReactLenis } from '@studio-freight/react-lenis';
import StyledComponentsRegistry from '../../../libs/registry';
import { GlobalStyles } from './GlobalStyles';
import { Footer, Header, Preloader } from '..';
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';

export type Theme = 'dark' | 'light';

const Layout = ({ children }: { children: React.ReactNode }) => {
  const pathname = usePathname();
  const isHome = pathname === '/';
  const isAdmin = pathname?.startsWith('/admin') || false;
  const [complete, setComplete] = useState(!isHome || isAdmin);
  const [theme, setTheme] = useState<Theme>('dark');

  useEffect(() => {
    if (!isHome || isAdmin) {
      setComplete(true);
    }
  }, [isHome, isAdmin]);

  useEffect(() => {
    const savedTheme = localStorage.getItem('nhg-theme') as Theme | null;
    const preferredTheme = window.matchMedia('(prefers-color-scheme: light)')
      .matches
      ? 'light'
      : 'dark';

    setTheme(savedTheme ?? preferredTheme);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('nhg-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((current) => (current === 'dark' ? 'light' : 'dark'));
  };

  if (isAdmin) {
    return (
      <StyledComponentsRegistry>
        <GlobalStyles />
        {children}
      </StyledComponentsRegistry>
    );
  }

  return (
    <StyledComponentsRegistry>
      <ReactLenis
        root
        easing={(t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t))}
      >
        <GlobalStyles />
        {isHome && !complete && <Preloader setComplete={setComplete} />}
        <div className={complete ? 'complete' : 'not_complete'}>
          <Header theme={theme} onToggleTheme={toggleTheme} />
          {children}
          <Footer theme={theme} />
        </div>
      </ReactLenis>
    </StyledComponentsRegistry>
  );
};

export default Layout;
