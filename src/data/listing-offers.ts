export interface ListingTier {
  id: 'listing' | 'featured' | 'spotlight';
  name: string;
  priceUsd: number;
  billingLabel: string;
  pricePeriod: string;
  badge?: string;
  summary: string;
  features: string[];
  stripeUrl: string;
  ctaLabel: string;
  mailtoSubject: string;
  mailtoBody: string;
}

export interface ListingFaq {
  q: string;
  a: string;
}

export const LISTING_SITE_DOMAIN = 'lakelevelnow.com';
export const LISTING_ENDPOINT = 'https://fleet-lead-capture.lipmichal.workers.dev/api/submit-listing';
export const SUPPORT_EMAIL = 'support@zovo.one';

export const STRIPE_LISTING_URL = (
  import.meta.env.PUBLIC_STRIPE_LISTING_URL || 'https://buy.stripe.com/14AbJ20g2a3S2BD8QR43T2c'
).trim();
export const STRIPE_FEATURED_URL = (
  import.meta.env.PUBLIC_STRIPE_FEATURED_URL || 'https://buy.stripe.com/aFaeVe0g2focccdgjj43T2d'
).trim();
export const STRIPE_SPOTLIGHT_URL = (
  import.meta.env.PUBLIC_STRIPE_SPOTLIGHT_URL || 'https://buy.stripe.com/28E5kE8My3Fugst6IJ43T2e'
).trim();

export const LISTING_CATEGORIES: readonly string[] = [
  'Marinas and slips',
  'Boat rentals',
  'Fishing guides',
  'Lakeside resorts and cabins',
  'Tackle and bait shops',
  'Marine repair and services',
];

export function buildMailtoFallback(subject: string, body: string): string {
  const params = new URLSearchParams({ subject, body });
  return `mailto:${SUPPORT_EMAIL}?${params.toString().replace(/\+/g, '%20')}`;
}

export function resolveTierCheckoutUrl(tier: Pick<ListingTier, 'stripeUrl' | 'mailtoSubject' | 'mailtoBody'>): string {
  if (tier.stripeUrl && tier.stripeUrl.startsWith('https://')) {
    return tier.stripeUrl;
  }
  return buildMailtoFallback(tier.mailtoSubject, tier.mailtoBody);
}

export const LISTING_TIERS: readonly ListingTier[] = [
  {
    id: 'listing',
    name: 'Standard listing',
    priceUsd: 15,
    billingLabel: 'One-time',
    pricePeriod: 'once',
    summary: 'A permanent directory entry for marinas, rentals, guides, resorts, tackle shops, and marine services.',
    features: [
      'Published in your chosen waterway category',
      'Business name, short description, and category tag',
      'Direct outbound link to your booking or contact page',
      'Reviewed and published after a quick live-site check',
    ],
    stripeUrl: STRIPE_LISTING_URL,
    ctaLabel: 'Start standard listing ($15)',
    mailtoSubject: '[LakeLevelNow Listing - Standard $15] Payment link request',
    mailtoBody:
      'Hi LakeLevelNow team,\n\nI would like to purchase a $15 one-time Standard listing.\n\nBusiness name:\nWebsite URL:\nCategory:\n\nPlease send the Stripe payment link.',
  },
  {
    id: 'featured',
    name: 'Featured category slot',
    priceUsd: 49,
    billingLabel: 'Monthly',
    pricePeriod: '/mo',
    badge: '1 slot per category',
    summary: 'Highlighted top placement inside your business category so boaters and anglers see you first.',
    features: [
      'Pinned Featured card at the top of your category list',
      'Exclusive to one business per category at a time',
      'Includes your Standard directory entry and outbound link',
      'Month-to-month billing with easy email cancellation',
    ],
    stripeUrl: STRIPE_FEATURED_URL,
    ctaLabel: 'Reserve featured slot ($49/mo)',
    mailtoSubject: '[LakeLevelNow Listing - Featured $49/mo] Slot request',
    mailtoBody:
      'Hi LakeLevelNow team,\n\nI would like to reserve a $49/mo Featured category slot.\n\nBusiness name:\nWebsite URL:\nPreferred category:\n\nPlease send the Stripe payment link.',
  },
  {
    id: 'spotlight',
    name: 'Spotlight hub placement',
    priceUsd: 149,
    billingLabel: 'Monthly',
    pricePeriod: '/mo',
    badge: 'Max 3 active slots',
    summary: 'Top-of-hub visibility across our main lake directory for regional operators and multi-lake brands.',
    features: [
      'Top Spotlight placement on the main directory hub',
      'Strictly capped at three active businesses across the site',
      'Includes Featured category placement and direct link',
      'Cancel any month with zero long-term lock-in',
    ],
    stripeUrl: STRIPE_SPOTLIGHT_URL,
    ctaLabel: 'Claim spotlight slot ($149/mo)',
    mailtoSubject: '[LakeLevelNow Listing - Spotlight $149/mo] Slot request',
    mailtoBody:
      'Hi LakeLevelNow team,\n\nI would like to claim a $149/mo Spotlight hub placement.\n\nBusiness name:\nWebsite URL:\nCategory:\n\nPlease send the Stripe payment link.',
  },
];

export const LISTING_FAQS: readonly ListingFaq[] = [
  {
    q: 'How much does a listing cost?',
    a: 'A Standard listing is $15 once, with no recurring fee. Featured category slots are $49 per month, and Spotlight hub placements are $149 per month.',
  },
  {
    q: 'How does billing work?',
    a: 'All payments run through Stripe Checkout, and Stripe emails a receipt straight to your inbox. If a live payment link is not active for a tier yet, clicking the button opens a pre-filled request to support@zovo.one and we reply with a direct Stripe link.',
  },
  {
    q: 'Can I cancel a monthly Featured or Spotlight slot?',
    a: 'Yes. Featured and Spotlight placements run month to month. Email support@zovo.one before your next renewal date and we will cancel it right away, while your standard entry stays live.',
  },
  {
    q: 'How fast do listings go live?',
    a: 'We check every submitted website by hand to confirm it is active and relevant to boaters, anglers, or lake visitors. Most verified listings publish the same day, and always within one business day.',
  },
  {
    q: 'What businesses are eligible to list?',
    a: 'We accept active marinas, slip rentals, boat and kayak rentals, licensed fishing guides, lakeside resorts and cabins, bait and tackle shops, and marine repair shops. We turn away broken sites, spam domains, and unrelated offers, and refund any declined payment in full.',
  },
  {
    q: 'Does a paid listing affect water level data or rankings?',
    a: 'Never. Lake water levels, ramp notes, and historical charts come strictly from public USGS, CDEC, USBR, TWDB, and USACE feeds. Paid placements are clearly labeled and kept separate from gauge data.',
  },
];
