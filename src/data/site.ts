// Single source of truth for site-wide info. Edit here, not in components.

export type NavItem = {
  label: string;
  href: string;
  children?: { label: string; href: string }[];
};

export type SocialName = 'Facebook' | 'LinkedIn' | 'Instagram' | 'X';

export const site = {
  name: 'Solution Cat Ltd.',
  shortName: 'Solution Cat',
  tagline: '', // TBD
  description:
    'Software company in Dhaka building Android, iOS and web apps — our own products used by 20M+ people, and custom apps for clients.',
  foundedYear: 2016,
  contact: {
    email: 'info@solutioncat.com',
    phone: '+8801786113355',
    phoneDisplay: '+880 1786-113355',
    address:
      '51/a/8, Civil Shelter, Flat B1, 1st Floor, Testuri Bazar Chalk, West Raja Bazar, Panthapath, Dhaka 1215',
    // TODO: verify this points at the right pin (old site embedded "Solution Cat Limited").
    mapUrl: 'https://maps.google.com/?q=Solution+Cat+Limited+Dhaka',
    // Google Maps embed of the "Solution Cat Limited" place (from the old site). Loaded behind a facade on /contact.
    mapEmbedUrl:
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3651.8331644087843!2d90.38058031498143!3d23.753328084587963!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755b8afa4809b83%3A0x206c1f35f6b7d21e!2sSolution%20Cat%20Limited!5e0!3m2!1sen!2sbd!4v1629816698561!5m2!1sen!2sbd',
    geo: { lat: 23.753328, lng: 90.38058 },
    // App support (questions about the published apps) — kept out of the business lead form.
    supportEmail: 'thesolutioncat@gmail.com',
    // [CONFIRM days/hours] — placeholder from docs/pages/contact.md.
    hours: {
      label: 'Sunday – Thursday, 10:00 AM – 7:00 PM (GMT+6)',
      // schema.org openingHoursSpecification (same placeholder)
      days: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday'],
      opens: '10:00',
      closes: '19:00',
    },
  },
  socials: [
    // `color` = brand hover color for the icon
    { name: 'Facebook', url: 'https://www.facebook.com/solution.cat', color: '#1877F2' },
    { name: 'LinkedIn', url: 'https://www.linkedin.com/company/solutioncat', color: '#0A66C2' },
    { name: 'Instagram', url: 'https://www.instagram.com/solutioncatltd/', color: '#E4405F' },
    { name: 'X', url: 'https://twitter.com/thesolutioncat', color: '#000000' },
  ] satisfies { name: SocialName; url: string; color: string }[],
  stores: {
    appStore: 'https://apps.apple.com/us/developer/solution-cat-limited/id987143880',
    playStore: 'https://play.google.com/store/apps/developer?id=Solution%20Cat%20Ltd',
  },
  // `icon` = name from components/ui/Icon.astro
  stats: [
    { value: 20, suffix: '+', label: 'Apps', icon: 'grid' },
    { value: 20, suffix: 'M+', label: 'Users', icon: 'users' },
    { value: 30, suffix: 'M+', label: 'Downloads', icon: 'download' },
    { value: 8, suffix: '', label: 'Top-Chart Apps', icon: 'trophy' },
  ],
  bookingUrl: (import.meta.env.PUBLIC_BOOKING_URL as string | undefined) || '', // optional
  credit: { label: '</ Salman >', url: 'https://salmansayeed.dev' },

  // Let's Talk modal + LeadForm copy (DRAFT — replace with approved copy).
  letsTalk: {
    heading: "Let's build something great",
    mobileHeading: "Let's talk",
    text: 'Tell us a little about your project. We reply within one business day — then we can jump on a call.',
    bullets: [
      'Apps used by 20M+ people worldwide',
      '8 of our apps reached the top charts',
      'Android, iOS and web — end to end',
    ],
  },
  leadForm: {
    needs: ['Android app', 'iOS app', 'Web app', 'Other / general question'],
    defaultCountry: 'bd',
    submitLabel: 'Submit & schedule a meeting',
    successTitle: 'Thanks — message received!',
    successText: "We'll get back to you within 1 business day.",
    bookingLabel: 'Pick a time for a call',
    errorTitle: "Sorry, that didn't go through",
    errorText: 'Please try again, or email us directly at',
  },

  nav: [
    { label: 'Home', href: '/' },
    {
      label: 'Products',
      href: '/products',
      children: [
        { label: 'Android', href: '/products/android' },
        { label: 'iOS', href: '/products/ios' },
        { label: 'Web', href: '/products/web' },
      ],
    },
    { label: 'Services', href: '/services' },
    {
      label: 'About',
      href: '/about',
      children: [
        { label: 'Our Story', href: '/about' },
        { label: 'Team', href: '/about#team' },
      ],
    },
    { label: 'Blog', href: '/blog' },
    { label: 'Careers', href: '/careers' },
    { label: 'Contact', href: '/contact' },
  ] satisfies NavItem[],

  footerLinks: [
    {
      title: 'Company',
      links: [
        { label: 'About', href: '/about' },
        { label: 'Team', href: '/about#team' },
        { label: 'Careers', href: '/careers' },
        { label: 'Contact', href: '/contact' },
      ],
    },
    {
      title: 'Explore',
      links: [
        { label: 'Home', href: '/' },
        { label: 'Products', href: '/products' },
        { label: 'Services', href: '/services' },
        { label: 'Blog', href: '/blog' },
      ],
    },
  ],
} as const;

export type Site = typeof site;
