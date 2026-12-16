/** Single source of truth for studio-wide constants used across sections. */

export const LOGO_URL =
  'https://media.base44.com/images/public/user_6a2439d3aa2a9c1a7ebf3010/9b881a731_IMG_9422.jpeg';

export const CONTACT_EMAIL = 'contact@rubixstudios.nl';

// Where contact-form notifications are sent. Temporarily a separate inbox;
// set back to CONTACT_EMAIL when contact@rubixstudios.nl should receive them again.
export const LEAD_INBOX = 'kifzsolutions@gmail.com';

export const LINKEDIN_URL = 'https://www.linkedin.com/company/70387745';

export const GITHUB_URL = 'https://github.com/djorr';

/**
 * The idea typed in the hero travels to the contact form through these.
 * The payload is { message, services } (services are SERVICE_BLOCKS keys).
 */
export const IDEA_EVENT = 'rubix:idea';
export const IDEA_STORAGE_KEY = 'rubix-idea';

export const NAV_LINKS = [
  { key: 'about', href: '/over-ons' },
  { key: 'services', href: '/#diensten' },
  { key: 'work', href: '/work' },
  { key: 'founder', href: '/#founder' },
  { key: 'contact', href: '/#contact' },
];

/** Dedicated /diensten/:slug metadata linking each expertise to its exact 3D cube face & portfolio cases. */
export const SERVICE_PAGES = [
  {
    slug: 'branding',
    expertiseKey: 'branding',
    contactKey: 'Branding',
    face: 4,
    color: '#FF0055',
    projectKeys: ['jentetheplug', 'sharkvisuals85mm', 'rebuild'],
  },
  {
    slug: 'websites',
    expertiseKey: 'web',
    contactKey: 'Website',
    face: 0,
    color: '#1E90FF',
    projectKeys: ['jentetheplug', 'sharkvisuals85mm', 'rebuild', 'drivin2solutions'],
  },
  {
    slug: 'software',
    expertiseKey: 'software',
    contactKey: 'Automation',
    face: 2,
    color: '#FFD600',
    projectKeys: ['bouwplanner', 'daybreak', 'leadstorm', 'iumo'],
  },
  {
    slug: 'marketing',
    expertiseKey: 'marketing',
    contactKey: 'Online marketing',
    face: 1,
    color: '#FF8A00',
    projectKeys: ['leadstorm', 'rebuild', 'angel-makelaar'],
  },
  {
    slug: 'content',
    expertiseKey: 'content',
    contactKey: 'Content creation',
    face: 3,
    color: '#A855F7',
    projectKeys: ['jentetheplug', 'sharkvisuals85mm', 'crashville'],
  },
  {
    slug: 'ai',
    expertiseKey: 'ai',
    contactKey: 'AI agent',
    face: 5,
    color: '#00C2A8',
    projectKeys: ['mreinstein', 'bouwplanner', 'rebuild', 'daybreak'],
  },
];

export const SERVICE_SLUG_BY_EXPERTISE = Object.fromEntries(
  SERVICE_PAGES.map((s) => [s.expertiseKey, s.slug])
);

/** The three founders behind Rubix Studios. */
export const FOUNDERS = [
  {
    key: 'la-shawn',
    name: 'Djorr',
    realName: 'La-Shawn',
    handle: '@Djorr',
    avatar: '/team/la-shawn.webp',
    linkedin: 'https://www.linkedin.com/in/la-shawn-pufflijk/',
    github: GITHUB_URL,
    website: null,
    accent: '#FF0055',
    accentSoft: '#FF4D85',
    since: 2017,
  },
  {
    key: 'thomas-berrens',
    name: 'Thomas',
    realName: 'Thomas Berrens',
    handle: '@thomasberrens',
    avatar: '/team/thomas-berrens.webp',
    linkedin: 'https://www.linkedin.com/in/thomas-berrens-4698141a4/',
    github: 'https://github.com/thomasberrens',
    website: null,
    accent: '#1E90FF',
    accentSoft: '#60B2FF',
    since: 2020,
  },
  {
    key: 'jaimy-putter',
    name: 'Spraxs',
    realName: 'Jaimy Putter',
    handle: '@Spraxs',
    avatar: '/team/jaimy-putter.webp',
    linkedin: 'https://www.linkedin.com/in/jaimy-putter-845659181/',
    github: 'https://github.com/spraxs',
    website: 'https://jaimyputter.nl',
    accent: '#FFD600',
    accentSoft: '#FFE45E',
    since: 2020,
  },
];

export const FOUNDER = FOUNDERS[0];

/** Canonical service keys stored on the Lead entity; labels are translated. */
export const SERVICE_BLOCKS = [
  { key: 'Branding', icon: 'branding', color: '#FF0055' },
  { key: 'Website', icon: 'web', color: '#1E90FF' },
  { key: 'Automation', icon: 'automation', color: '#FFB400' },
  { key: 'Online marketing', icon: 'marketing', color: '#FF8A00' },
  { key: 'Content creation', icon: 'content', color: '#A855F7' },
  { key: 'AI agent', icon: 'ai', color: '#00C2A8' },
  { key: 'Discord bot', icon: 'bot', color: '#5865F2' },
  { key: 'Game development', icon: 'game', color: '#16A34A' },
];

/** Which contact form block belongs to each expertise the AI analyser can suggest. */
export const SERVICE_FOR_EXPERTISE = {
  branding: 'Branding',
  web: 'Website',
  software: 'Automation',
  marketing: 'Online marketing',
  content: 'Content creation',
  ai: 'AI agent',
};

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
    url: null,
    color: '#2563EB',
    tag: { nl: 'Rijschoolplatform', en: 'Driving school platform' },
  },
];

/**
 * Client reviews for the landing page. Wording is drafted from what each client said;
 * set `approved: true` only after that client has read and approved their quote.
 */
export const TESTIMONIALS = [
  {
    key: 'bugss',
    name: 'Bugss',
    role: { nl: 'Eigenaar van CashVille', en: 'Owner of CashVille' },
    logo: '/partners/cashville.webp',
    approved: true,
    quote: {
      en: 'We came to Rubix Studios with an idea, and within three days there was already something standing. It looked so good I couldn’t believe my eyes. The team built all of CashVille in two weeks, something I expected to take months, if not years. After all these years of working together they keep getting better. They really know what they’re doing, and we’re incredibly happy with the team.',
      nl: 'Ik kwam bij Rubix Studios met een idee en binnen drie dagen stond er al iets. Het zag er zo goed uit dat ik mijn ogen niet kon geloven. Het team heeft heel CashVille in twee weken neergezet, iets waarvan ik dacht dat het maanden, zo niet jaren zou duren. Na al die jaren samenwerken worden ze nog steeds beter. Ze weten echt wat ze doen en we zijn ontzettend blij met het team.',
    },
  },
  {
    key: 'sololegends',
    name: 'PatroxWarez',
    role: { nl: 'Eigenaar van SoloLegends · YouTube-creator', en: 'Owner of SoloLegends · YouTube creator' },
    logo: '/partners/patroxwarez.webp',
    approved: true,
    quote: {
      en: 'It started with ChunkHoppers, a plugin built by Rubix Studios: hoppers that pick up every item in a chunk. It worked so well that I asked the team to build custom abilities for my server. They delivered one after another, like a grenade you throw that, in a set radius, turns everyone invisible, lets them deal extra damage to each other or sets them on fire. Holy damn, I didn’t know this was even possible in Minecraft.',
      nl: 'Het begon met ChunkHoppers, een plugin die Rubix Studios had gebouwd: hoppers die alle items in een chunk oppakken. Dat werkte zo goed dat ik het team vroeg om custom abilities voor mijn server te bouwen. Ze maakten de ene na de andere, zoals een granaat die je gooit en die iedereen binnen een bepaalde radius onzichtbaar maakt, extra schade laat doen of in brand zet. Holy damn, ik wist niet eens dat dit mogelijk was in Minecraft.',
    },
  },
  {
    key: 'bart',
    name: 'Bart',
    role: { nl: 'Eigenaar van ZoutePopcorn · YouTube-creator', en: 'Owner of ZoutePopcorn · YouTube creator' },
    logo: '/partners/zoutepopcorn.webp',
    approved: true,
    quote: {
      en: 'The guys behind Rubix Studios started out with us early on, full of creative ideas. Waiting on outside developers took too long, so they decided to build everything themselves. It wasn’t easy: plenty of ups and downs, and plenty of people doubting them. Look at the team now. They have built so much great work together, and you can see how much they enjoy it.',
      nl: 'De mannen achter Rubix Studios begonnen al vroeg bij ons op het netwerk, vol creatieve ideeën. Wachten op externe developers duurde te lang, dus besloten ze het zelf te gaan bouwen. Dat ging niet vanzelf: veel ups en downs, en genoeg mensen die eraan twijfelden. Kijk waar het team nu staat. Ze hebben samen zoveel vets gebouwd, en je ziet hoeveel plezier ze erin hebben.',
    },
  },
];
