// Home page copy (DRAFT — replace with approved copy). One block per section.
// Site-wide info (contact, stats, stores…) lives in ./site.ts.

import type { ImageMetadata } from 'astro';
import type { IconName } from '../components/ui/Icon.astro';
import heroCompany from '../assets/hero/hero-company.svg';
import heroAndroid from '../assets/hero/hero-android.svg';
import heroIos from '../assets/hero/hero-ios.svg';
import heroWeb from '../assets/hero/hero-web.svg';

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
