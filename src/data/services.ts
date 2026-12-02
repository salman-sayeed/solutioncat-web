// Copy for /services (docs/pages/services.md). ALL COPY IS DRAFT — replace with approved copy.
// Rule from the spec: no app ratings or review counts anywhere on this page.

import type { ImageMetadata } from 'astro';
import type { IconName } from '../components/ui/Icon.astro';
import type { TechName } from '../lib/tech-logos';
import { howWeWork as homeHowWeWork, type ProcessStep } from './home';
import heroAndroid from '../assets/hero/hero-android.svg';
import heroIos from '../assets/hero/hero-ios.svg';
import heroWeb from '../assets/hero/hero-web.svg';

export type ServiceCard = {
  icon: IconName;
  title: string;
  text: string;
  bullets: string[];
  /** Anchor of the in-depth block below (first three cards only). */
  anchor?: string;
};

export type ServiceDetail = {
  id: string;
  icon: IconName;
  eyebrow: string;
  title: string;
  text: string;
  bullets: string[];
  tech: string[];
  /** Proof line: lead-in + product ids (from the products collection — names/icons come from there). */
  proof: { text: string; products?: string[] };
  /** Placeholder device mockup — swap for a real screenshot with the same 6:5 ratio (1200×1000). */
  image: ImageMetadata;
  imageAlt: string;
};

export type EngagementModel = { icon: IconName; title: string; text: string };
export type Faq = { q: string; a: string };

export const servicesPage = {
  seo: {
    title: 'App Development Services — Android, iOS & Web',
    description:
      'From idea to app store and beyond — we design, build, launch and grow Android, iOS and web apps, with the same team behind apps used by 20M+ people.',
  },

  header: {
    eyebrow: 'Services',
    title: 'Apps built by a team that ships its own',
    text: 'From idea to app store and beyond — we design, build, launch and grow Android, iOS and web apps, with the same team behind apps used by 20M+ people.',
    primary: { label: 'Let’s Talk', href: '/contact' },
    secondary: { label: 'See our apps', href: '/products' },
  },

  overview: {
    eyebrow: 'What we do',
    title: 'Everything your app needs, under one roof',
    intro: 'Pick one service or let us handle the whole journey — from the first sketch to the next big update.',
    learnMore: 'Learn more',
    cards: [
      {
        icon: 'android',
        title: 'Android App Development',
        text: 'Native and cross-platform Android apps that run smoothly on every device.',
        bullets: [
          'Native Kotlin (Java on request), or cross-platform (Flutter / React Native) on request',
          'Play Store setup, publishing and compliance',
          'Performance tuned for low-end and high-end devices',
        ],
        anchor: 'android',
      },
      {
        icon: 'apple',
        title: 'iOS App Development',
        text: 'iPhone and iPad apps built to Apple’s standards.',
        bullets: [
          'Native Swift, or cross-platform (Flutter / React Native) on request',
          'App Store review and guidelines handled for you',
          'iPhone and iPad layouts',
        ],
        anchor: 'ios',
      },
      {
        icon: 'globe',
        title: 'Web App Development',
        text: 'Web apps, dashboards and websites that are fast and easy to manage.',
        bullets: [
          'Custom web apps, admin panels and dashboards',
          'Company websites (custom, WordPress or Framer)',
          'APIs and backends for your mobile apps',
        ],
        anchor: 'web',
      },
      {
        icon: 'pen',
        title: 'UI/UX Design',
        text: 'Interfaces people understand at first tap.',
        bullets: ['User flows and wireframes', 'App and web UI design', 'Clickable prototypes you approve before coding'],
      },
      {
        icon: 'sparkles',
        title: 'AI-Powered Features',
        text: 'Practical AI that adds real value to your app.',
        bullets: [
          'AI photo and video editing (e.g. object removal, background effects)',
          'Smart features using modern AI APIs',
          'Proven in our own apps, like AI Object Remover',
        ],
      },
      {
        icon: 'coins',
        title: 'Monetization & Store Growth',
        text: 'Turn your app into a business.',
        bullets: ['In-app purchases and subscriptions', 'Ad integration', 'App store optimization (ASO) for visibility'],
      },
      {
        icon: 'headset',
        title: 'Deployment, Maintenance & Support',
        text: 'We stay with you after launch.',
        bullets: ['Store and server deployment', 'OS updates, bug fixes and monitoring', 'New features as your app grows'],
      },
    ] satisfies ServiceCard[],
  },

  details: {
    bulletsLabel: 'What we build',
    techLabel: 'Tech',
    cta: { label: 'Let’s talk about your app', href: '/contact' },
    blocks: [
      {
        id: 'android',
        icon: 'android',
        eyebrow: 'Android',
        title: 'Android apps that run smoothly on every device',
        text: 'Android users are on thousands of different phones, from budget handsets to flagships. We build and test for that range, so your app stays fast and stable everywhere — then we publish it on Google Play and keep it compliant.',
        bullets: [
          'Consumer apps: photo, video, audio and utilities',
          'Business apps for your customers or your team',
          'Apps that work offline and sync when back online',
          'In-app purchases, subscriptions and ads',
        ],
        tech: ['Kotlin', 'Java', 'Flutter / React Native on request'],
        proof: { text: 'Built by the team behind', products: ['mp3-cutter', 'video-to-audio', 'color-splash'] },
        image: heroAndroid,
        imageAlt: 'Android phone mockups (placeholder)',
      },
      {
        id: 'ios',
        icon: 'apple',
        eyebrow: 'iOS',
        title: 'iPhone and iPad apps that feel at home on iOS',
        text: 'We build native Swift apps that follow Apple’s design and review guidelines from day one, so launch day isn’t held up by rejections. iPad layouts, App Store pages and updates for every new iOS release are part of the job.',
        bullets: [
          'Native iPhone and iPad apps',
          'Photo, video and creative tools',
          'Subscription apps with StoreKit',
          'App Store listing and review handled for you',
        ],
        tech: ['Swift', 'Flutter / React Native on request'],
        proof: { text: 'Built by the team behind', products: ['no-crop-photo', 'photo-collage', 'coloring-book'] },
        image: heroIos,
        imageAlt: 'iPhone mockups (placeholder)',
      },
      {
        id: 'web',
        icon: 'globe',
        eyebrow: 'Web',
        title: 'Web apps and sites that are fast and easy to run',
        text: 'From admin panels that power your mobile app to a company website your team can update on its own, we build for the web with speed and simple maintenance in mind.',
        bullets: [
          'Custom web apps and dashboards',
          'Admin panels and APIs for mobile apps',
          'Company websites (custom, WordPress or Framer)',
        ],
        tech: ['Node.js', 'PHP', 'WordPress', 'Framer'],
        proof: { text: 'Fast, modern sites — like this one.' },
        image: heroWeb,
        imageAlt: 'Browser mockup of a web dashboard (placeholder)',
      },
    ] satisfies ServiceDetail[],
  },

  proof: {
    eyebrow: 'Our own apps',
    title: 'We build for ourselves, too',
    intro: 'The same team that builds for clients runs its own apps on Google Play and the App Store.',
    /** Max app icons in the row (featured first, then by order). */
    appLimit: 6,
    cta: { label: 'See all apps', href: '/products' },
  },

  /** Extended How We Work: home steps + "what you get" per step. */
  howWeWork: {
    ...homeHowWeWork,
    youGetLabel: 'What you get',
    steps: homeHowWeWork.steps.map((step, i) => ({
      ...step,
      youGet: [
        'A clear scope, timeline and quote',
        'A clickable prototype you approve before coding',
        'Regular builds you can test on your phone',
        'Store/server deployment handled for you',
        'Updates, fixes and new features',
      ][i],
    })) as (ProcessStep & { youGet?: string })[],
  },

  tech: {
    eyebrow: 'Tech stack',
    title: 'Technologies we use',
    intro: 'Native where it matters, cross-platform when it saves you time and budget.',
    items: ['Kotlin', 'Java', 'Swift', 'Flutter', 'React Native', 'Node.js', 'PHP', 'WordPress', 'Framer'] satisfies TechName[],
  },

  engagement: {
    eyebrow: 'Engagement',
    title: 'Flexible ways to work together',
    intro: 'Every project is different, so we adapt to what fits you.',
    cta: { label: 'Discuss your project', href: '/contact' },
    models: [
      { icon: 'list-check', title: 'Project-based', text: 'A defined scope, timeline and quote agreed up front.' },
      { icon: 'users', title: 'Dedicated team', text: 'Our developers working on your product month to month.' },
      { icon: 'refresh', title: 'Ongoing support', text: 'Maintenance, updates and improvements after launch.' },
    ] satisfies EngagementModel[],
  },

  faq: {
    eyebrow: 'FAQ',
    title: 'Questions we often get',
    intro: 'Something else on your mind? Ask us — we reply within one business day.',
    items: [
      {
        q: 'How long does it take to build an app?',
        a: 'It depends on the features and platforms. After a short discovery call we give you a clear timeline before any work starts.',
      },
      {
        q: 'How much does an app cost?',
        a: 'Every project is quoted individually based on scope. Tell us what you need and we’ll send a detailed estimate.',
      },
      {
        q: 'Who owns the code?',
        a: 'You do. Once the project is paid, full ownership of the source code and assets is yours.',
      },
      { q: 'Will you sign an NDA?', a: 'Yes. We’re happy to sign an NDA before you share project details.' },
      {
        q: 'Do you publish the app to the stores?',
        a: 'Yes. We handle App Store and Google Play submission, and server deployment for web apps, under your own accounts.',
      },
      {
        q: 'Do you support the app after launch?',
        a: 'Yes. We offer maintenance, OS updates, bug fixes and new features after launch.',
      },
      {
        q: 'Native or cross-platform — which should I choose?',
        a: 'We’ll recommend what fits your budget and goals: Kotlin/Swift for native performance, or Flutter/React Native to cover both platforms with one codebase.',
      },
    ] satisfies Faq[],
  },

  cta: {
    title: 'Have an idea? Let’s build it.',
    text: 'Tell us what you want to build — we’ll get back to you within one business day.',
    primary: { label: 'Let’s Talk', href: '/contact' },
  },
};
