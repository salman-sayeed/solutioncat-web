import type { CollectionEntry } from 'astro:content';
import type { IconName } from '../components/ui/Icon.astro';

/** First + last initial ("Asif Amin" → "AA"). */
export function initials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .map((w) => w[0])
    .filter((_, i, a) => i === 0 || i === a.length - 1)
    .join('')
    .toUpperCase();
}

export type SocialLink = { key: string; href: string; label: string; icon: IconName; color: string; external: boolean };

/** Team member socials → links (only filled fields). Used by TeamCard and the blog author card. */
export function socialLinks(member: CollectionEntry<'team'>): SocialLink[] {
  const { name, socials } = member.data;
  return [
    { key: 'linkedin', icon: 'linkedin' as const, color: '#0A66C2', name: 'LinkedIn' },
    { key: 'github', icon: 'github' as const, color: '#181717', name: 'GitHub' },
    { key: 'facebook', icon: 'facebook' as const, color: '#1877F2', name: 'Facebook' },
    { key: 'email', icon: 'mail' as const, color: '#E31E24', name: 'Email' },
  ].flatMap((s) => {
    const value = socials[s.key as keyof typeof socials];
    if (!value) return [];
    const email = s.key === 'email';
    return [
      {
        key: s.key,
        icon: s.icon,
        color: s.color,
        external: !email,
        href: email ? `mailto:${value}` : value,
        label: email ? `Email ${name}` : `${name} on ${s.name} (opens in a new tab)`,
      },
    ];
  });
}
