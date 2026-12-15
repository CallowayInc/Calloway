/* Editable package data — edit this array to change the packages shown
 * on the Web Design page. There are deliberately NO prices: quotations
 * are prepared individually after a conversation with each client. */
export const packages = [
  {
    id: 'starter',
    name: 'The Starter',
    chip: 'For personal sites',
    blurb:
      'A small, sharp website that says who you are and gets out of the way — perfect for portfolios, creatives and personal brands.',
    features: [
      'Up to 5 thoughtfully designed pages',
      'Custom look and feel, matched to your identity',
      'Mobile-first, fast and easy to read',
      'Contact form wired to your inbox',
      'On-page SEO essentials (titles, descriptions)',
      'One round of refinements after launch',
    ],
    bestFor: 'Portfolio websites · Personal websites · Landing pages',
  },
  {
    id: 'studio',
    name: 'The Studio',
    chip: 'Most booked',
    featured: true,
    blurb:
      'A fuller business website with room to grow — services, galleries, booking or shop links, and a design that earns trust at a glance.',
    features: [
      'Everything in The Starter, plus:',
      'Up to 12 pages with a flexible layout system',
      'Blog, gallery or product sections',
      'E-commerce-ready structure (shop or booking links)',
      'Copy polishing for headlines and page text',
      'A walkthrough so you can edit it yourself',
      '30 days of small fixes after launch',
    ],
    bestFor: 'Business websites · Studios & agencies · Small shops',
  },
  {
    id: 'custom',
    name: 'The Custom Build',
    chip: 'Something different',
    blurb:
      'For when the template-shaped answer is the wrong answer. Bespoke pages, considered interactions, campaign microsites — designed from a blank page.',
    features: [
      'Everything in The Studio, plus:',
      'Fully bespoke design and interactions',
      'Campaign or microsite experiences',
      'Motion, marquees and custom illustration details',
      'Integrations (forms, maps, embeds, analytics)',
      'Priority support while we build together',
    ],
    bestFor: 'Custom experiences · Launches · Campaigns',
  },
];
