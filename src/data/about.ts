// Copy for /about (docs/pages/about.md). ALL COPY IS DRAFT — replace with approved copy.
// Items marked [CONFIRM] need company approval before launch.

import type { IconName } from '../components/ui/Icon.astro';

export type Value = { icon: IconName; title: string; text: string };

/**
 * A company-growth milestone (not an individual app launch).
 * `year: null` = not confirmed yet. NEVER invent years.
 * While any milestone has `year: null` the timeline renders undated (numbered steps, "How we've grown").
 * Once every entry has a year (or 'Today'), it switches to the dated "Our journey" version automatically.
 */
export type Milestone = { year: number | 'Today' | null; title: string; text: string };

export const aboutPage = {
  seo: {
    absoluteTitle: 'About Solution Cat — App Development Company in Dhaka',
    description:
      'Solution Cat is a software company from Dhaka, Bangladesh, creating Android, iOS and web apps since 2016.',
  },

  header: {
    eyebrow: 'About us',
    title: 'Building apps people use every day',
    text: 'Solution Cat is a software company from Dhaka, Bangladesh, creating Android, iOS and web apps since 2016.',
  },

  story: {
    eyebrow: 'Our story',
    title: 'From our own apps to yours',
    paragraphs: [
      'Solution Cat Limited was incorporated in 2016 under the Companies Act (Act XVIII) of Bangladesh. We started by building our own apps for the iOS App Store, focusing on simple, well-crafted tools that people enjoy using every day.',
      'Those apps grew into a portfolio of 20+ products on the App Store and Google Play, used by more than 20 million people worldwide, with several reaching the top charts.',
      'Today we bring that same experience to businesses — designing, building and launching Android, iOS and web apps for clients, and supporting them long after launch.',
    ],
  },

  mission: {
    label: 'Our mission',
    text: 'To build reliable, thoughtfully designed software that solves real problems — for millions of users and for every business we work with.',
    visionLabel: 'Our vision',
    vision: 'To be the team businesses trust to turn ideas into apps people love.',
  },

  values: {
    eyebrow: 'Our values',
    title: 'What we care about',
    items: [
      {
        icon: 'sparkles',
        title: 'Quality first',
        text: 'We take the time to get the details right, because small things shape how people feel about an app.',
      },
      {
        icon: 'users',
        title: 'Users at the center',
        text: 'Every decision starts with the people who will use what we build.',
      },
      {
        icon: 'shield',
        title: 'Honest partnership',
        text: 'Clear communication, realistic timelines and no hidden surprises.',
      },
      {
        icon: 'trending-up',
        title: 'Always improving',
        text: 'We keep learning new technology and refining our work long after launch.',
      },
    ] satisfies Value[],
  },

  journey: {
    eyebrow: 'Our journey',
    /** Used when every milestone has a year. */
    titleDated: 'Our journey so far',
    /** Fallback while years are unconfirmed (numbered steps, no dates). */
    titleUndated: "How we've grown",
    intro: 'From a small team in Dhaka to apps used by millions around the world.',
    milestones: [
      {
        year: 2016,
        title: 'Founded in Dhaka',
        text: 'Solution Cat Limited is incorporated under the Companies Act of Bangladesh.',
      },
      {
        year: null, // [CONFIRM year]
        title: 'First products on the App Store',
        text: 'We launch our own iOS apps, building our design and engineering foundations.',
      },
      {
        year: null, // [CONFIRM year]
        title: 'Reaching the top charts',
        text: 'Our apps start ranking among the top apps in their categories.',
      },
      {
        year: null, // [CONFIRM year]
        title: 'Expanding to Google Play',
        text: 'Our products reach Android users worldwide.',
      },
      {
        year: null, // [CONFIRM year]
        title: 'Millions of users',
        text: 'Our portfolio passes 20 million users and 30 million downloads.',
      },
      {
        year: null, // [CONFIRM year]
        title: 'Building for clients',
        text: 'We open our team to businesses, delivering Android, iOS and web apps.',
      },
      {
        year: null, // [CONFIRM year]
        title: 'AI-powered products',
        text: 'We bring practical AI features into our apps and client work.',
      },
      {
        year: 'Today',
        title: 'Where we are today',
        text: '20+ apps, a growing team, and partners across industries.',
      },
    ] satisfies Milestone[] as Milestone[],
  },

  team: {
    eyebrow: 'Our team',
    title: 'Meet the team',
    intro: 'The people behind our apps.',
  },

  cta: {
    title: 'Want to build with us?',
    text: "We're always looking for talented people.",
    primary: { label: 'See open positions', href: '/careers' },
  },
};
