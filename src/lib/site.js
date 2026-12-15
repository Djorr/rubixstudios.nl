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
  { key: 'problems', href: '/#herkenbaar' },
  { key: 'services', href: '/#diensten' },
  { key: 'work', href: '/work' },
  { key: 'founder', href: '/#founder' },
  { key: 'contact', href: '/#contact' },
];

/** The three founders behind Rubix Studios. */
export const FOUNDERS = [
  {
    key: 'la-shawn',
    name: 'Djorr',
    realName: 'La-Shawn',
    avatar: '/team/la-shawn.webp',
    linkedin: 'https://www.linkedin.com/in/la-shawn-pufflijk/',
    github: GITHUB_URL,
    website: null,
    accent: '#FF0055',
    since: 2017,
  },
  {
    key: 'thomas-berrens',
    name: 'Thomas',
    realName: 'Thomas Berrens',
    avatar: '/team/thomas-berrens.webp',
    linkedin: 'https://www.linkedin.com/in/thomas-berrens-4698141a4/',
    github: null,
    website: null,
    accent: '#1E90FF',
    since: 2020,
  },
  {
    key: 'jaimy-putter',
    name: 'Jaimy',
    realName: 'Jaimy Putter',
    avatar: '/team/jaimy-putter.webp',
    linkedin: 'https://www.linkedin.com/in/jaimy-putter-845659181/',
    github: null,
    website: 'https://jaimyputter.nl',
    accent: '#FFD600',
    since: 2016,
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
      en: 'I came to Djorr with an idea, and within three days there was already something standing. It looked so good I couldn’t believe my eyes. He built all of CashVille in two weeks, something I expected to take months, if not years. After all these years of working together he keeps getting better. He really knows what he’s doing, and we’re incredibly happy with him.',
      nl: 'Ik kwam bij Djorr met een idee en binnen drie dagen stond er al iets. Het zag er zo goed uit dat ik mijn ogen niet kon geloven. Hij heeft heel CashVille in twee weken neergezet, iets waarvan ik dacht dat het maanden, zo niet jaren zou duren. Na al die jaren samenwerken wordt hij nog steeds beter. Hij weet echt wat hij doet en we zijn ontzettend blij met hem.',
    },
  },
  {
    key: 'sololegends',
    name: 'PatroxWarez',
    role: { nl: 'Eigenaar van SoloLegends · YouTube-creator', en: 'Owner of SoloLegends · YouTube creator' },
    logo: '/partners/patroxwarez.webp',
    approved: true,
    quote: {
      en: 'It started with ChunkHoppers, a plugin Djorr built: hoppers that pick up every item in a chunk. It worked so well that I asked him to work for me and build abilities for my server. He made one after another, like a grenade you throw that, in a set radius, turns everyone invisible, lets them deal extra damage to each other or sets them on fire. Holy damn, I didn’t know this was even possible in Minecraft.',
      nl: 'Het begon met ChunkHoppers, een plugin die Djorr had gemaakt: hoppers die alle items in een chunk oppakken. Dat werkte zo goed dat ik hem vroeg om voor mij te werken en abilities voor mijn server te bouwen. Hij maakte de ene na de andere, zoals een granaat die je gooit en die iedereen binnen een bepaalde radius onzichtbaar maakt, extra schade laat doen of in brand zet. Holy damn, ik wist niet eens dat dit mogelijk was in Minecraft.',
    },
  },
  {
    key: 'bart',
    name: 'Bart',
    role: { nl: 'Eigenaar van ZoutePopcorn · YouTube-creator', en: 'Owner of ZoutePopcorn · YouTube creator' },
    logo: '/partners/zoutepopcorn.webp',
    approved: true,
    quote: {
      en: 'Djorr started with us as a system administrator, not a developer, but he was full of creative ideas. Waiting on developers took too long, so he decided to learn it himself. It wasn’t easy: plenty of ups and downs, and plenty of people telling him he’d never make it. Look at him now. He has built so much great work, and you can see how much he enjoys it.',
      nl: 'Djorr begon bij ons als systeembeheerder, niet als developer, maar hij zat vol creatieve ideeën. Wachten op developers duurde te lang, dus besloot hij het zelf te leren. Dat ging niet vanzelf: veel ups en downs, en genoeg mensen die zeiden dat het hem nooit zou lukken. Kijk hem nu. Hij heeft zoveel vets gebouwd, en je ziet hoeveel plezier hij erin heeft.',
    },
  },
];
