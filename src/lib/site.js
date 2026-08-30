/** Single source of truth for studio-wide constants used across sections. */

export const LOGO_URL =
  'https://media.base44.com/images/public/user_6a2439d3aa2a9c1a7ebf3010/9b881a731_IMG_9422.jpeg';

export const CONTACT_EMAIL = 'contact@rubixstudios.nl';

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
    builtBy: 'Djorr',
    color: '#FF0055',
    icon: 'saas',
  },
  {
    key: 'pearls',
    url: 'https://www.matrixpearls.com/',
    year: '2026',
    status: 'building',
    builtBy: 'Jaimy & Djorr',
    color: '#00C2A8',
    icon: 'game',
  },
  {
    key: 'stairoids',
    url: 'https://www.stairoids.com/',
    year: '2024',
    status: 'live',
    builtBy: 'Thomas',
    color: '#1E90FF',
    icon: 'web',
  },
];

export const PAST_WORK = [
  { key: 'gamemodes', color: '#1E90FF', icon: 'game' },
  { key: 'serverSites', color: '#00C2A8', icon: 'web' },
  { key: 'bots', color: '#5865F2', icon: 'bot' },
  { key: 'stats', color: '#FFB400', icon: 'stats' },
  { key: 'cropAi', color: '#16A34A', icon: 'ai' },
  { key: 'leadgen', color: '#FF3366', icon: 'web' },
];

export const TEAM_MEMBERS = [
  { key: 'djorr', name: 'Djorr', color: '#FF0055' },
  { key: 'jaimy', name: 'Jaimy', color: '#FFB400' },
  { key: 'thomas', name: 'Thomas', color: '#00C2A8' },
  { key: 'lashawn', name: 'La-Shawn', color: '#1E90FF' },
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
