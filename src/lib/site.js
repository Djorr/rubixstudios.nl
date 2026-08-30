/** Single source of truth for studio-wide constants used across sections. */

export const LOGO_URL =
  'https://media.base44.com/images/public/user_6a2439d3aa2a9c1a7ebf3010/9b881a731_IMG_9422.jpeg';

export const CONTACT_EMAIL = 'contact@rubixstudios.nl';

export const LINKEDIN_URL = 'https://www.linkedin.com/company/70387745';

export const NAV_LINKS = [
  { key: 'services', href: '#diensten' },
  { key: 'story', href: '#reis' },
  { key: 'portfolio', href: '#portfolio' },
  { key: 'team', href: '#team' },
  { key: 'contact', href: '#contact' },
];

/**
 * Live products and delivered work. Copy lives in the locale files under
 * `portfolio.projects.<key>`; everything version-agnostic lives here.
 */
export const FLAGSHIP_PROJECTS = [
  {
    key: 'bloom',
    url: 'https://bloomcloud.pro/',
    year: '2026',
    status: 'live',
    builtBy: 'La-Shawn',
    color: '#FF0055',
    icon: 'saas',
    // Older names this product shipped under, so CMS entries do not show up twice.
    aliases: ['bloom license manager', 'bloomcloud', 'bloom'],
  },
  {
    key: 'pearls',
    url: 'https://www.matrixpearls.com/',
    year: '2026',
    status: 'building',
    builtBy: 'Jaimy & La-Shawn',
    color: '#00C2A8',
    icon: 'game',
    aliases: ['matrix pearls', 'custom pearl', 'custompearl'],
  },
  {
    key: 'stairoids',
    url: 'https://www.stairoids.com/',
    year: '2024',
    status: 'live',
    builtBy: 'Thomas',
    color: '#1E90FF',
    icon: 'web',
    aliases: ['steroids', 'stairoid'],
  },
];

export const PAST_WORK = [
  { key: 'gamemodes', color: '#1E90FF', icon: 'game' },
  { key: 'serverSites', color: '#00C2A8', icon: 'web' },
  { key: 'bots', color: '#5865F2', icon: 'bot' },
  { key: 'stats', color: '#FFB400', icon: 'stats' },
  { key: 'cropAi', color: '#16A34A', icon: 'ai' },
];

/**
 * All three are owners of the studio.
 *
 * `photo` is optional: drop a file in `public/team/` and point at it
 * (for example '/team/la-shawn.jpg'), or use a hosted URL. Without one the card
 * falls back to the initial on a coloured tile.
 */
export const TEAM_MEMBERS = [
  {
    key: 'lashawn',
    photo: null,
    name: 'La-Shawn',
    color: '#FF0055',
    linkedin: 'https://www.linkedin.com/in/la-shawn-p-671a63131/',
  },
  {
    key: 'jaimy',
    photo: null,
    name: 'Jaimy',
    color: '#FFB400',
    linkedin: 'https://www.linkedin.com/in/jaimy-putter-845659181/',
  },
  {
    key: 'thomas',
    photo: null,
    name: 'Thomas',
    color: '#00C2A8',
    linkedin: 'https://www.linkedin.com/in/thomas-berrens-4698141a4/',
  },
];

/** Canonical service keys stored on the Lead entity; labels are translated. */
export const SERVICE_BLOCKS = [
  { key: 'SaaS platform', icon: 'saas', color: '#FF0055' },
  { key: 'Website', icon: 'web', color: '#00C2A8' },
  { key: 'Discord bot', icon: 'bot', color: '#5865F2' },
  { key: 'Game development', icon: 'game', color: '#1E90FF' },
  { key: 'Automation', icon: 'automation', color: '#FFB400' },
  { key: 'AI agent', icon: 'ai', color: '#16A34A' },
];
