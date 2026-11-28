type FAQItem = {
  question: string;
  answer: string;
};

export const desktopHeaderPhrase = ['Frequently asked', 'questions'];
export const mobileHeaderPhrase = ['Frequently', 'asked', 'questions'];
export const animate = {
  initial: {
    y: '100%',
    opacity: 0,
  },
  open: (i: number) => ({
    y: '0%',
    opacity: 1,
    transition: { duration: 1, delay: 0.1 * i, ease: [0.33, 1, 0.68, 1] },
  }),
};

export const faqData: FAQItem[] = [
  {
    question: 'What pharmaceutical products does NHG Pharma supply?',
    answer:
      'Our core portfolio covers active pharmaceutical ingredients, intermediates, and pharmaceutical pellets.',
  },
  {
    question: 'Which markets does NHG Pharma serve?',
    answer:
      'We support international healthcare businesses through our presence in Dubai, New Jersey, and Vilnius.',
  },
  {
    question: 'Can NHG Pharma support a custom sourcing request?',
    answer:
      'Yes. Share your specification and target market with our team, and we will evaluate suitable sourcing options.',
  },
  {
    question: 'How can I request product information or a quote?',
    answer:
      'Contact sales@nhgpharma.com with the product, quantity, documentation, and destination details required.',
  },
];
