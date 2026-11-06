// Home page copy (DRAFT — replace with approved copy). One block per section.
// Site-wide info (contact, stats, stores…) lives in ./site.ts.

import type { ImageMetadata } from 'astro';
import type { IconName } from '../components/ui/Icon.astro';
import heroCompany from '../assets/hero/hero-company.svg';
import heroAndroid from '../assets/hero/hero-android.svg';
import heroIos from '../assets/hero/hero-ios.svg';
import heroWeb from '../assets/hero/hero-web.svg';
import teamPhoto from '../assets/placeholders/team-photo.svg';

export type HeroCta = {
  label: string;
  href: string;
  /** Opens the Let's Talk modal (href is the no-JS fallback). */
  letsTalk?: boolean;
};

export type HeroSlide = {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  primary: HeroCta;
  secondary?: HeroCta;
  /** Placeholder visual — swap for a real image with the same 6:5 aspect ratio (1200×1000). */
  image: ImageMetadata;
  imageAlt: string;
  /** Light slide background tint + accent shape color. */
  tint: string;
  accent: string;
  /** Two small floating badges over the visual. */
  badges: { icon: IconName; label: string; value: string }[];
};

const letsTalk: HeroCta = { label: "Let's Talk", href: '/contact', letsTalk: true };

export const hero: { label: string; autoplayMs: number; slides: HeroSlide[] } = {
  label: 'Highlights',
  autoplayMs: 6000,
  slides: [
    {
      id: 'company',
      eyebrow: 'Software development company',
      title: 'We build apps people love to use',
      description:
        'From our own top-charted apps to custom products for businesses — Android, iOS and web, designed and built end to end.',
      primary: letsTalk,
      secondary: { label: 'View our apps', href: '/products' },
      image: heroCompany,
      imageAlt: 'Phone and browser mockups of apps built by Solution Cat',
      tint: '#fff6f5',
      accent: '#fde3e1',
      badges: [
        { icon: 'users', value: '20M+', label: 'Users worldwide' },
        { icon: 'download', value: '30M+', label: 'Downloads' },
      ],
    },
    {
      id: 'android',
      eyebrow: 'Android development',
      title: 'Android apps built for millions',
      description:
        'Native Android apps that stay fast on every device — from first build to Play Store launch, reviews and updates.',
      primary: { label: 'Android apps', href: '/products/android' },
      secondary: letsTalk,
      image: heroAndroid,
      imageAlt: 'Android phone mockups',
      tint: '#f3f8f3',
      accent: '#dcefdf',
      badges: [
        { icon: 'grid', value: '20+ apps', label: 'Built in-house' },
        { icon: 'android', value: 'Play Store', label: 'Published & managed' },
      ],
    },
    {
      id: 'ios',
      eyebrow: 'iOS development',
      title: 'iOS apps that reach the top charts',
      description:
        'Swift-native iPhone and iPad apps that feel at home on iOS — polished App Store pages included.',
      primary: { label: 'iOS apps', href: '/products/ios' },
      secondary: letsTalk,
      image: heroIos,
      imageAlt: 'iPhone mockups',
      tint: '#f3f6fc',
      accent: '#dde6f8',
      badges: [
        { icon: 'trophy', value: '8 apps', label: 'Top-chart apps' },
        { icon: 'apple', value: 'Swift', label: 'Native iOS' },
      ],
    },
    {
      id: 'web',
      eyebrow: 'Web development',
      title: 'Web apps that scale with you',
      description:
        'Fast, modern web apps and dashboards — built to load instantly, grow with your users and stay easy to maintain.',
      primary: { label: 'Web apps', href: '/products/web' },
      secondary: letsTalk,
      image: heroWeb,
      imageAlt: 'Browser mockup of a web dashboard',
      tint: '#faf6ef',
      accent: '#f3e7cf',
      badges: [
        { icon: 'globe', value: 'Any device', label: 'Responsive by default' },
        { icon: 'headset', value: '24/7', label: 'Support' },
      ],
    },
  ],
};

export type ServiceTile = {
  icon: IconName;
  title: string;
  text: string;
  tags?: string[];
  /** Bento size: large (2×2), medium (1×1), wide (full row). */
  size: 'large' | 'medium' | 'wide';
  /** Optional decorative visual (large tile, desktop only). */
  image?: ImageMetadata;
};

export const whatWeDo: { eyebrow: string; title: string; intro: string; linkLabel: string; tiles: ServiceTile[] } = {
  eyebrow: 'What we do',
  title: 'Apps for every screen, built end to end',
  intro: 'We design, build, launch and look after apps — our own and yours.',
  linkLabel: 'Learn more',
  tiles: [
    {
      icon: 'android',
      title: 'Android development',
      text: 'Native Android apps that run smoothly on thousands of devices, published and managed on Google Play.',
      tags: ['Kotlin', 'Jetpack Compose', 'Play Store'],
      size: 'large',
      image: heroAndroid,
    },
    {
      icon: 'apple',
      title: 'iOS development',
      text: 'Swift apps for iPhone and iPad with the polish App Store users expect.',
      size: 'medium',
    },
    {
      icon: 'globe',
      title: 'Web development',
      text: 'Fast web apps, dashboards and sites that scale with your business.',
      size: 'medium',
    },
    {
      icon: 'headset',
      title: 'Excellent support',
      text: "We're here 24/7 after launch — updates, fixes and monitoring so your app keeps running.",
      size: 'wide',
    },
  ],
};

export const featuredApps = {
  eyebrow: 'Our products',
  title: 'Featured apps',
  intro: 'Apps we design, build and run ourselves — used by millions of people on the App Store and Google Play.',
  cta: { label: 'View all apps', href: '/products' },
};

export type ProcessStep = { icon: IconName; title: string; text: string };

export const howWeWork: { eyebrow: string; title: string; intro: string; steps: ProcessStep[] } = {
  eyebrow: 'How we work',
  title: 'From first idea to a live app',
  intro: 'The same process we use for our own apps — clear steps, regular check-ins, no surprises.',
  steps: [
    { icon: 'search', title: 'Discover', text: 'We learn your goals, users and market, then agree on scope and timeline.' },
    { icon: 'pen', title: 'Design', text: 'Wireframes and polished UI you can click through before any code is written.' },
    { icon: 'code', title: 'Develop', text: 'Native or web builds in short sprints, with a test build you can try every week.' },
    { icon: 'rocket', title: 'Launch', text: 'Store listings, review submission and release — handled for you.' },
    { icon: 'headset', title: 'Support', text: 'Updates, fixes and monitoring so your app keeps running smoothly.' },
  ],
};

export type WhyPoint = { icon: IconName; title: string; text: string };

export const whyUs: {
  eyebrow: string;
  title: string;
  intro: string;
  cta: HeroCta;
  points: WhyPoint[];
} = {
  eyebrow: 'Why Solution Cat',
  title: 'A team that ships apps people actually use',
  intro:
    "We don't just build apps for clients — we run our own. Everything we learn growing them goes into the products we build for you.",
  cta: letsTalk,
  points: [
    { icon: 'users', title: 'Proven at scale', text: 'Our apps are used by 20M+ people worldwide.' },
    { icon: 'trophy', title: 'Store-ready expertise', text: '8 of our apps have reached the top charts.' },
    { icon: 'layers', title: 'End to end', text: 'Strategy, design, development and publishing — one team.' },
    { icon: 'headset', title: 'Support after launch', text: 'Updates, fixes and monitoring long after release day.' },
    { icon: 'list-check', title: 'Clear process', text: 'Regular updates and realistic timelines you can plan around.' },
    { icon: 'trending-up', title: 'Long-term thinking', text: 'Clean, documented code built to grow and be maintained.' },
  ],
};

export const ratings = {
  eyebrow: 'Ratings',
  title: 'Loved by millions of users',
  intro: 'Star ratings from real users on the app stores, refreshed every time the site is built.',
  /** Max rating cards shown. */
  limit: 4,
  storeLabel: { appStore: 'App Store rating', playStore: 'Google Play rating' },
};

export const latestPosts = {
  eyebrow: 'Blog',
  title: 'Latest from the blog',
  intro: 'Notes on building, launching and growing apps.',
  cta: { label: 'View all posts', href: '/blog' },
};

export const joinTeam: {
  eyebrow: string;
  title: string;
  text: string;
  cta: HeroCta;
  /** Placeholder — swap for a real team photo with the same 4:3 ratio (1200×900). */
  image: ImageMetadata;
  imageAlt: string;
} = {
  eyebrow: 'Careers',
  title: 'Join a fast-growing team',
  text: 'Work on apps used by millions of people, alongside a small team that ships every week. We hire Android, iOS and web developers, designers and testers in Dhaka.',
  cta: { label: 'Visit careers', href: '/careers' },
  image: teamPhoto,
  imageAlt: 'The Solution Cat team at work',
};

export const contactSection = {
  eyebrow: 'Contact',
  title: 'Have a project in mind?',
  text: 'Tell us what you want to build. We reply within one business day, and the first call is free.',
};
