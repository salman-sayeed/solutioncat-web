// Copy for /contact (docs/pages/contact.md). ALL COPY IS DRAFT — replace with approved copy.
// Contact details (email, phone, address, map, hours, socials) live in data/site.ts, not here.

import type { IconName } from '../components/ui/Icon.astro';
import { site } from './site';

export type QuickHelpCard = {
  icon: IconName;
  title: string;
  text: string;
  href: string;
  /** Visually hidden hint for screen readers, e.g. that the link opens the mail app. */
  srHint?: string;
};

const subtitle =
  'Have a project in mind, a question about our apps, or just want to say hello? Send us a message and our team will get back to you within one business day.';

export const contactPage = {
  seo: {
    absoluteTitle: "Contact Solution Cat — Let's Talk About Your App",
    description: subtitle,
  },
  header: {
    eyebrow: 'Contact',
    title: "Let's start a conversation",
    text: subtitle,
  },
  quickHelp: {
    title: 'How can we help?',
    cards: [
      {
        icon: 'rocket',
        title: 'Start a project',
        text: 'Tell us about your app idea.',
        href: '#contact-form',
      },
      {
        icon: 'headset',
        title: 'Need help with one of our apps?',
        text: 'Questions or issues with an app you downloaded.',
        href: `mailto:${site.contact.supportEmail}`,
        srHint: `(email ${site.contact.supportEmail})`,
      },
      {
        icon: 'briefcase',
        title: 'Join our team',
        text: 'See open positions.',
        href: '/careers',
      },
    ] satisfies QuickHelpCard[],
  },
  form: {
    title: 'Send us a message',
    text: 'Fill in a few details and we’ll reply within one business day.',
    /** Web3Forms subject prefix → "Contact page — <name>". */
    subject: 'Contact page',
    source: 'Contact page',
  },
  info: {
    title: 'Contact details',
    socialsTitle: 'Follow us',
    mapLabel: 'Solution Cat Limited, Panthapath',
    mapButton: 'Load map',
    mapLink: 'Open in Google Maps',
    mapTitle: 'Solution Cat office location on Google Maps',
  },
};
