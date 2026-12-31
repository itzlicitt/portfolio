export const SITE = {
  name: 'itzlicitt',
  url: 'https://itzlicitt.dev',
  title: 'itzlicitt — Independent developer',
  description:
    'itzlicitt is an independent developer building practical software and curious experiments — SONORA, StorOS, and more from Arch Linux.',
  ogImage: '/og/og-home.png',
} as const;

export type IconName =
  | 'arrow-right'
  | 'arrow-up-right'
  | 'arrow-down'
  | 'arrow-left'
  | 'arrow-up'
  | 'github'
  | 'instagram'
  | 'twitch'
  | 'youtube'
  | 'mail'
  | 'copy'
  | 'check'
  | 'menu'
  | 'close'
  | 'spark';

export interface SocialLink {
  label: string;
  handle: string;
  href: string;
  icon: IconName;
  note: string;
}

export const SOCIALS: SocialLink[] = [
  {
    label: 'GitHub',
    handle: '@itzlicitt',
    href: 'https://github.com/itzlicitt',
    icon: 'github',
    note: 'Code, experiments and whatever is next.',
  },
  {
    label: 'Instagram',
    handle: '@itzlicitt',
    href: 'https://instagram.com/itzlicitt',
    icon: 'instagram',
    note: 'The shorter, visual side of the build.',
  },
  {
    label: 'Twitch',
    handle: 'itzlicitt',
    href: 'https://twitch.tv/itzlicitt',
    icon: 'twitch',
    note: 'Streams when there is something to share.',
  },
  {
    label: 'YouTube',
    handle: '@itslicitt',
    href: 'https://youtube.com/@itslicitt',
    icon: 'youtube',
    note: 'Videos from the same corner of the internet.',
  },
];

const rawEmail = (import.meta.env.PUBLIC_CONTACT_EMAIL ?? '').trim();
export const CONTACT_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(rawEmail) ? rawEmail : '';

export const NAV_ITEMS = [
  { label: 'Work', id: 'work' },
  { label: 'About', id: 'about' },
  { label: 'Stack', id: 'stack' },
  { label: 'Lab', id: 'lab' },
] as const;

export const MOTTO =
  'Jack of all trades, master of none, but still better than master of one.';
