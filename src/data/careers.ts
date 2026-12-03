// /careers + /careers/[slug] copy (docs/pages/careers.md). Jobs themselves live in src/content/jobs/*.md.
import type { IconName } from '../components/ui/Icon.astro';
import type { ProcessStep } from './home';

export const GENERAL_POSITION = 'General application';

export const careersPage = {
  seo: {
    absoluteTitle: 'Careers at Solution Cat — Join Our Team',
    description:
      'Join Solution Cat in Dhaka: a small, focused team building top-charted Android and iOS apps used by 20M+ people, plus apps for clients worldwide.',
  },

  header: {
    eyebrow: 'Careers',
    title: 'Build apps used by millions',
    text: 'Join a small, focused team building our own top-charted apps and products for clients around the world.',
    cta: { label: 'View open positions', href: '#open-positions' },
  },

  why: {
    eyebrow: 'Why join us',
    title: 'Grow with a team that ships',
    points: [
      { icon: 'users', title: 'Real impact', text: 'Work on apps used by 20M+ people.' },
      {
        icon: 'code',
        title: 'Learn from experienced developers',
        text: 'Mentorship, code reviews and real projects from day one.',
      },
      { icon: 'rocket', title: 'Full app lifecycle', text: 'From design to App Store and Google Play release.' },
      { icon: 'trending-up', title: 'Growing team', text: 'Room to take ownership and grow with the company.' },
    ] satisfies { icon: IconName; title: string; text: string }[],
  },

  process: {
    eyebrow: 'Our hiring process',
    title: 'Simple, quick and transparent',
    intro: 'Four steps from your application to an offer. We reply to every applicant who makes it to step two.',
    steps: [
      { icon: 'mail', title: 'Apply', text: 'Send the form with your CV link. It takes about five minutes.' },
      { icon: 'phone', title: 'Short call', text: 'A quick chat about you, your projects and what you want to learn.' },
      {
        icon: 'code',
        title: 'Technical task or interview',
        text: 'A small, practical task or a technical conversation — no trick questions.',
      },
      { icon: 'check-circle', title: 'Offer', text: 'If it’s a fit on both sides, we send an offer and plan your start.' },
    ] satisfies ProcessStep[],
  },

  positions: {
    eyebrow: 'We’re hiring',
    title: 'Open positions',
    viewDetails: 'View details',
    emptyTitle: 'No open positions right now',
    emptyText: 'We’re always happy to meet talented people.',
    emptyCta: 'Send a general application',
  },

  general: {
    title: 'Don’t see the right role?',
    text: 'Send us your CV and we’ll reach out when something fits.',
    button: 'Send a general application',
    formTitle: 'General application',
  },

  job: {
    breadcrumb: 'Careers',
    deadline: 'Apply by',
    summaryTitle: 'Job summary',
    apply: 'Apply now',
    share: 'Share this job',
    copyLink: 'Copy link',
    formEyebrow: 'Apply',
    formTitle: 'Apply for this position',
    formText: 'Fill in the form below — we read every application.',
  },

  /** ApplyForm copy. */
  form: {
    cvHelp: 'Upload your CV to Google Drive or Dropbox and paste a link that anyone can view.',
    submitLabel: 'Submit application',
    successTitle: 'Application received!',
    successText: 'Thanks for applying. We’ll review your application and get back to you if your profile is a match.',
    errorTitle: 'Something went wrong',
    errorText: 'Your application wasn’t sent. Please try again, or email it to',
    emailPrefix: 'Prefer email? Send your CV to',
    emailSuffix: 'with the subject',
  },
};
