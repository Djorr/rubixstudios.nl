/** Single source of truth for studio-wide constants used across sections. */

export const LOGO_URL =
  'https://media.base44.com/images/public/user_6a2439d3aa2a9c1a7ebf3010/9b881a731_IMG_9422.jpeg';

export const CONTACT_EMAIL = 'contact@rubixstudios.nl';

// Where contact-form notifications are sent. Temporarily a separate inbox;
// set back to CONTACT_EMAIL when contact@rubixstudios.nl should receive them again.
export const LEAD_INBOX = 'kifzsolutions@gmail.com';

export const LINKEDIN_URL = 'https://www.linkedin.com/company/70387745';

export const GITHUB_URL = 'https://github.com/djorr';

export const NAV_LINKS = [
  { key: 'problems', href: '/#herkenbaar' },
  { key: 'services', href: '/#diensten' },
  { key: 'work', href: '/work' },
  { key: 'founder', href: '/#founder' },
  { key: 'contact', href: '/#contact' },
];

/** Rubix Studios is a one-person studio. */
export const FOUNDER = {
  name: 'Djorr',
  // First name only, by request; Djorr is the nickname everyone uses.
  realName: 'La-Shawn',
  github: GITHUB_URL,
  avatar: 'https://github.com/djorr.png',
  // First commit on GitHub; used for "years building" counters.
  since: 2017,
};

/** Canonical service keys stored on the Lead entity; labels are translated. */
export const SERVICE_BLOCKS = [
  { key: 'SaaS platform', icon: 'saas', color: '#FF0055' },
  { key: 'Website', icon: 'web', color: '#00C2A8' },
  { key: 'Discord bot', icon: 'bot', color: '#5865F2' },
  { key: 'Game development', icon: 'game', color: '#1E90FF' },
  { key: 'Automation', icon: 'automation', color: '#FFB400' },
  { key: 'AI agent', icon: 'ai', color: '#16A34A' },
];

/**
 * Clients and partners shown in the "trusted by" strip.
 * `review` is optional and must be a real quote from that partner: { nl, en }.
 */
export const PARTNERS = [
  {
    key: 'sololegends',
    name: 'SoloLegends',
    logo: '/partners/sololegends.webp',
    url: 'https://www.youtube.com/@sololegends8869',
    color: '#FF0055',
    tag: { nl: 'YouTube & Minecraft', en: 'YouTube & Minecraft' },
  },
  {
    key: 'patroxwarez',
    name: 'PatroxWarez',
    logo: '/partners/patroxwarez.webp',
    url: 'https://www.youtube.com/@PatroxWarezOficial',
    color: '#1E90FF',
    tag: { nl: 'YouTube', en: 'YouTube' },
  },
  {
    key: 'zoutepopcorn',
    name: 'ZoutePopcorn',
    logo: '/partners/zoutepopcorn.webp',
    url: 'https://www.youtube.com/@ZoutePopcorn',
    color: '#FFD600',
    tag: { nl: 'YouTube', en: 'YouTube' },
  },
  {
    key: 'turtlemc',
    name: 'TurtleMC',
    logo: '/partners/turtlemc.webp',
    url: null,
    color: '#22C55E',
    tag: { nl: 'Minecraft-netwerk', en: 'Minecraft network' },
  },
  {
    key: 'drivin2solutions',
    name: 'Drivin2Solutions',
    logo: '/partners/drivin2solutions.webp',
    url: 'https://driven2solutions.nl',
    color: '#2563EB',
    tag: { nl: 'Rijschoolplatform', en: 'Driving school platform' },
  },
];
