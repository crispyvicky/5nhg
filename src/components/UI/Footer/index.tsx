'use client';

import Image from 'next/image';
import Link from 'next/link';
import nhg_logo_dark from '../../../../public/images/nhglogo-light.png';
import nhg_logo_light from '../../../../public/images/nhglogo.png';
import {
  BottomBar,
  BrandBlock,
  ContactStrip,
  Cta,
  CtaCopy,
  Eyebrow,
  FooterGrid,
  LinkCol,
  Main,
  Marquee,
  MarqueeTrack,
  OfficeChip,
  OfficeRow,
  PrimaryLink,
  SecondaryLink,
  Wrapper,
} from './styles';

type FooterProps = {
  theme: 'dark' | 'light';
};

const explore = [
  { label: 'Home', href: '/' },
  { label: 'About NHG', href: '/about' },
  { label: 'Products', href: '/products' },
  { label: 'Capabilities', href: '/capabilities' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
];

const portfolio = [
  { label: 'APIs', href: '/products#apis' },
  { label: 'Intermediates', href: '/products#intermediates' },
  { label: 'Pellets', href: '/products#pellets' },
  { label: 'Custom Sourcing', href: '/contact' },
];

const Footer = ({ theme }: FooterProps) => {
  return (
    <Wrapper>
      <MarqueeTrack aria-hidden="true">
        <Marquee>
          <span>APIs · Intermediates · Pellets · Global Sourcing · Quality First · </span>
          <span>APIs · Intermediates · Pellets · Global Sourcing · Quality First · </span>
        </Marquee>
      </MarqueeTrack>

      <Cta>
        <CtaCopy>
          <Eyebrow>Next step</Eyebrow>
          <h2>
            Let’s build your
            <br />
            supply relationship.
          </h2>
          <p>
            Tell us what molecule, intermediate, or pellet format you need. Our
            teams across Dubai, the US, and Europe will guide the path forward.
          </p>
        </CtaCopy>
        <ContactStrip>
          <PrimaryLink href="/contact">Talk to Our Team</PrimaryLink>
          <SecondaryLink href="mailto:sales@nhgpharma.com">
            sales@nhgpharma.com
          </SecondaryLink>
        </ContactStrip>
      </Cta>

      <Main>
        <FooterGrid>
          <BrandBlock>
            <Link href="/">
              <Image
                src={theme === 'dark' ? nhg_logo_dark : nhg_logo_light}
                alt="NHG Pharma"
              />
            </Link>
            <p>
              New Horizon Global Pharma connects trusted pharmaceutical
              innovation with healthcare markets around the world.
            </p>
            <OfficeRow>
              <OfficeChip>Dubai</OfficeChip>
              <OfficeChip>New Jersey</OfficeChip>
              <OfficeChip>Vilnius</OfficeChip>
            </OfficeRow>
          </BrandBlock>

          <LinkCol>
            <h4>Explore</h4>
            {explore.map((item) => (
              <Link key={item.href} href={item.href}>
                {item.label}
              </Link>
            ))}
          </LinkCol>

          <LinkCol>
            <h4>Portfolio</h4>
            {portfolio.map((item) => (
              <Link key={item.label} href={item.href}>
                {item.label}
              </Link>
            ))}
          </LinkCol>

          <LinkCol>
            <h4>Connect</h4>
            <a
              href="https://www.linkedin.com/company/nhgpharma"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>
            <a href="mailto:sales@nhgpharma.com">Email sales</a>
            <Link href="/contact#enquiry">Send enquiry</Link>
            <Link href="/about">Our story</Link>
          </LinkCol>
        </FooterGrid>
      </Main>

      <BottomBar>
        <span>© 2026 New Horizon Global Pharma</span>
        <span>Quality-led sourcing across three continents</span>
      </BottomBar>
    </Wrapper>
  );
};

export default Footer;
