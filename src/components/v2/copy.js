/** Texts that only the /v2 page uses. Everything else comes from the site dictionaries. */
export const V2_COPY = {
  en: {
    heroLine1: 'Six sides.',
    heroLine2: 'One studio.',
    heroSub: 'Turn the cube. Every side is something we build.',
    scroll: 'Scroll to turn',
    introSub: 'Branding, websites, software, marketing, content and AI.',
    introCta: 'Enter the website',
    tap: 'Open',
    nav: { services: 'Expertise', work: 'Work', process: 'Process', start: 'Start' },
    whatWeDo: 'What we do',
    seeWork: 'See the work',
    discuss: 'Discuss this',
    workTitle: ['Built for real.', 'Not mock-ups.'],
    openProject: 'Open all projects',
    visit: 'Visit live',
    processTitle: ['Four steps.', 'Then it fits.'],
    step: 'Step',
    startTitle: 'Three ways to start',
    starts: [
      { key: 'ai', title: 'Free AI analysis', desc: 'Describe your problem and see straight away how we can solve it.', cta: 'Try it', href: '/#top' },
      { key: 'call', title: 'Plan a call', desc: 'Pick a day and time. A free intro call, no obligations.', cta: 'Pick a moment', href: '/#contact' },
      { key: 'idea', title: 'Send your idea', desc: 'Tell us what you need. We reply within 24 hours.', cta: 'Send it', href: '/#contact' },
    ],
    current: 'Back to the current site',
    seoTitle: 'Rubix Studios | Six sides, one studio',
  },
  nl: {
    heroLine1: 'Zes kanten.',
    heroLine2: 'Eén studio.',
    heroSub: 'Draai de kubus. Elke kant is iets dat wij bouwen.',
    scroll: 'Scroll om te draaien',
    introSub: 'Branding, websites, software, marketing, content en AI.',
    introCta: 'Naar de website',
    tap: 'Bekijk',
    nav: { services: 'Expertises', work: 'Werk', process: 'Werkwijze', start: 'Start' },
    whatWeDo: 'Wat we doen',
    seeWork: 'Bekijk het werk',
    discuss: 'Bespreek dit',
    workTitle: ['Echt gebouwd.', 'Geen mock-ups.'],
    openProject: 'Bekijk alle projecten',
    visit: 'Bekijk live',
    processTitle: ['Vier stappen.', 'Dan klopt het.'],
    step: 'Stap',
    startTitle: 'Drie manieren om te beginnen',
    starts: [
      { key: 'ai', title: 'Gratis AI-analyse', desc: 'Beschrijf je probleem en zie direct hoe wij het kunnen oplossen.', cta: 'Probeer het', href: '/#top' },
      { key: 'call', title: 'Plan een call', desc: 'Kies een dag en tijd. Een gratis kennismaking, zonder verplichtingen.', cta: 'Kies een moment', href: '/#contact' },
      { key: 'idea', title: 'Stuur je idee', desc: 'Vertel wat je nodig hebt. We reageren binnen 24 uur.', cta: 'Verstuur', href: '/#contact' },
    ],
    current: 'Terug naar de huidige site',
    seoTitle: 'Rubix Studios | Zes kanten, één studio',
  },
};

/** Projects shown in the work chapter, in this order. */
export const V2_WORK = ['crashville', 'rebuild', 'mreinstein', 'drivin2solutions', 'angel-makelaar'];

/** The big number for projects without their own figures on the work page. */
export const V2_STATS = {
  mreinstein: { value: '4', label: { en: 'data sources read every day', nl: 'bronnen die dagelijks worden uitgelezen' } },
  drivin2solutions: { value: '4', label: { en: 'roles in one app', nl: 'rollen in één app' } },
  'angel-makelaar': { value: '1', label: { en: 'day to the first version', nl: 'dag tot de eerste versie' } },
};

/** The tiles around the cube: the six expertises plus the two community specialities. */
export const V2_TILES = [
  { key: 'branding', color: '#B4546C' },
  { key: 'web', color: '#5A86C4' },
  { key: 'software', color: '#BFA462' },
  { key: 'marketing', color: '#C08355' },
  { key: 'content', color: '#8878B4' },
  { key: 'ai', color: '#4C9C90' },
  { key: 'bot', color: '#7C85B8' },
  { key: 'game', color: '#5E9C74' },
];
