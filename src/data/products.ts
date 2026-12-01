// Copy for /products, /products/android, /products/ios, /products/web (docs/pages/products.md). DRAFT copy.
import type { Platform } from '../lib/products';

export type ProductsTab = 'all' | Platform;

export const productsPage = {
  header: {
    eyebrow: 'Our products',
    title: 'Apps used by millions',
    text: 'Photo, video, audio and utility apps we design, build and grow ourselves — on Android and iOS.',
  },
  tabsLabel: 'Filter apps by platform',
  tabs: [
    { id: 'all', label: 'All apps', href: '/products' },
    { id: 'android', label: 'Android', href: '/products/android' },
    { id: 'ios', label: 'iOS', href: '/products/ios' },
    { id: 'web', label: 'Web', href: '/products/web' },
  ] as { id: ProductsTab; label: string; href: string }[],
  /** Per-route <title> (SEO appends " | Solution Cat", e.g. "Android Apps | Solution Cat") + meta description. */
  seo: {
    all: {
      title: 'Our Apps',
      description: 'Android and iOS apps by Solution Cat — photo editors, video and audio tools used by millions worldwide.',
    },
    android: {
      title: 'Android Apps',
      description: 'Android apps by Solution Cat on Google Play — photo editing, collage, audio and video tools.',
    },
    ios: {
      title: 'iOS Apps',
      description: 'iPhone and iPad apps by Solution Cat on the App Store — photo editing, coloring, VPN and AI tools.',
    },
    web: {
      title: 'Web Apps',
      description: 'Web products by Solution Cat are on the way. Need a web app built? Talk to our team in Dhaka.',
    },
  } satisfies Record<ProductsTab, { title: string; description: string }>,
  empty: {
    title: 'Our web products are on the way',
    text: 'We’re building our first web apps now. In the meantime, we build fast, modern web apps for clients.',
    lead: 'Need a web app built?',
    cta: 'Let’s talk',
  },
  cta: {
    title: 'Have an app idea? Let’s build it.',
    text: 'The team behind these apps can design, build and launch yours — Android, iOS and web.',
    primary: { label: 'Let’s Talk', href: '/contact' },
    secondary: { label: 'Our services', href: '/services' },
  },
};
