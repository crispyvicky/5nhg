'use client';

import Image from 'next/image';
import { useRef } from 'react';
import { usePageScroll } from '@/components/Common/CreativePage/usePageScroll';
import {
  AccentLine,
  ContactLayout,
  FormCard,
  Hero,
  HeroCopy,
  HeroMedia,
  HeroShade,
  PageRoot,
  SideOverlay,
  SideVisual,
} from '@/components/Common/CreativePage/styles';
import contactHero from '../../../public/images/pages/contact_hero.jpg';
import contactSide from '../../../public/images/pages/contact_side.jpg';

export default function ContactClient() {
  const rootRef = useRef<HTMLElement>(null);
  usePageScroll(rootRef);

  return (
    <PageRoot ref={rootRef}>
      <Hero>
        <HeroMedia data-parallax>
          <Image
            src={contactHero}
            alt="Connect with NHG Pharma"
            fill
            priority
            sizes="100vw"
            quality={90}
          />
        </HeroMedia>
        <HeroShade />
        <HeroCopy data-reveal>
          <span>Contact</span>
          <h1>Tell us what you need. We will help you source it.</h1>
          <AccentLine data-line />
          <p>
            Share your pharmaceutical requirement and our global team will
            connect you with the right next steps.
          </p>
        </HeroCopy>
      </Hero>

      <ContactLayout id="enquiry">
        <FormCard
          data-card
          onSubmit={(e) => {
            e.preventDefault();
            const form = e.currentTarget;
            const data = new FormData(form);
            const subject = encodeURIComponent(
              `NHG Pharma enquiry — ${data.get('interest') || 'General'}`
            );
            const body = encodeURIComponent(
              `Name: ${data.get('name')}\nCompany: ${data.get(
                'company'
              )}\nEmail: ${data.get('email')}\nInterest: ${data.get(
                'interest'
              )}\n\nMessage:\n${data.get('message')}`
            );
            window.location.href = `mailto:sales@nhgpharma.com?subject=${subject}&body=${body}`;
          }}
        >
          <label>
            Full name
            <input name="name" required placeholder="Your name" />
          </label>
          <label>
            Company
            <input name="company" placeholder="Company name" />
          </label>
          <label>
            Work email
            <input
              name="email"
              type="email"
              required
              placeholder="you@company.com"
            />
          </label>
          <label>
            I am looking for
            <select name="interest" defaultValue="APIs">
              <option>APIs</option>
              <option>Intermediates</option>
              <option>Pharma Pellets</option>
              <option>Custom Sourcing</option>
              <option>General Partnership</option>
            </select>
          </label>
          <label>
            Message
            <textarea
              name="message"
              required
              placeholder="Share product names, volumes, markets, or documentation needs."
            />
          </label>
          <button type="submit">Send enquiry</button>
        </FormCard>

        <SideVisual data-card data-parallax>
          <Image
            src={contactSide}
            alt="Healthcare partnership conversation"
            fill
            sizes="(max-width: 960px) 100vw, 45vw"
            quality={90}
          />
          <SideOverlay data-pin-copy>
            <h3>Direct contact</h3>
            <p>
              Prefer email? Reach our commercial team and we will follow up
              with next steps.
            </p>
            <p style={{ marginTop: '0.7rem' }}>
              <a href="mailto:sales@nhgpharma.com">sales@nhgpharma.com</a>
            </p>
            <p style={{ marginTop: '0.85rem' }}>
              Dubai · New Jersey · Vilnius
            </p>
          </SideOverlay>
        </SideVisual>
      </ContactLayout>
    </PageRoot>
  );
}
