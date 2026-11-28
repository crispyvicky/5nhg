'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import {
  Wrapper,
  Inner,
  LogoContainer,
  Nav,
  CallToActions,
  BurgerMenu,
  ThemeToggle,
  MobilePanel,
  MobileBackdrop,
  MobileLinks,
  MobileActions,
} from './styles';
import nhg_logo_dark from '../../../../public/images/nhglogo-light.png';
import nhg_logo_light from '../../../../public/images/nhglogo.png';
import { GetStartedButton } from '@/components';
import AnimatedLink from '@/components/Common/AnimatedLink';
import { links } from './constants';

type HeaderProps = {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
};

const Header = ({ theme, onToggleTheme }: HeaderProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!isOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previous;
    };
  }, [isOpen]);

  const closeMenu = () => setIsOpen(false);

  return (
    <Wrapper>
      <Inner>
        <LogoContainer>
          <Link href="/" aria-label="NHG Pharma home" onClick={closeMenu}>
            <Image
              src={theme === 'dark' ? nhg_logo_dark : nhg_logo_light}
              alt="NHG Pharma"
              priority
            />
          </Link>
        </LogoContainer>

        <Nav>
          {links.map((link, i) => (
            <AnimatedLink key={i} title={link.linkTo} href={link.url} />
          ))}
        </Nav>

        <CallToActions>
          <AnimatedLink title="Contact" href="/contact" />
          <ThemeToggle
            type="button"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            $isLight={theme === 'light'}
          >
            <span aria-hidden="true">☀</span>
            <span aria-hidden="true">☾</span>
          </ThemeToggle>
          <GetStartedButton padding="0.5rem 0.75rem" />
        </CallToActions>

        <BurgerMenu
          type="button"
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isOpen}
          aria-controls="mobile-nav"
          $open={isOpen}
          onClick={() => setIsOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </BurgerMenu>
      </Inner>

      <MobileBackdrop $open={isOpen} onClick={closeMenu} aria-hidden={!isOpen} />

      <MobilePanel id="mobile-nav" $open={isOpen}>
        <MobileLinks>
          {links.map((link) => (
            <Link key={link.url} href={link.url} onClick={closeMenu}>
              {link.linkTo}
            </Link>
          ))}
          <Link href="/contact" onClick={closeMenu}>
            Contact
          </Link>
        </MobileLinks>
        <MobileActions>
          <ThemeToggle
            type="button"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            $isLight={theme === 'light'}
          >
            <span aria-hidden="true">☀</span>
            <span aria-hidden="true">☾</span>
          </ThemeToggle>
          <div onClick={closeMenu}>
            <GetStartedButton padding="0.85rem 1.2rem" />
          </div>
        </MobileActions>
      </MobilePanel>
    </Wrapper>
  );
};

export default Header;
