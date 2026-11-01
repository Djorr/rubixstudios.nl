export const nl = {
  code: 'nl',
  label: 'Nederlands',
  short: 'NL',

  brand: {
    tagline: 'Software · Bots · Games · AI',
    blurb: 'Jouw idee, gebouwd tot op het laatste blokje. Van Discord bot tot Minecraft-server en AI-automatisering.',
  },

  nav: {
    problems: 'Herkenbaar?',
    services: 'Wat ik bouw',
    portfolio: 'Projecten',
    work: 'Al het werk',
    founder: 'Over',
    contact: 'Contact',
    cta: 'Plan een gesprek',
    menu: 'Menu',
    skip: 'Ga naar de inhoud',
  },

  hero: {
    badge: 'Beschikbaar voor nieuwe projecten',
    line1: 'Jij hebt het idee.',
    lineGradient: 'Rubix Studios',
    line2: 'bouwt het.',
    lead: 'Discord bots, Minecraft-servers, integraties, AI-automatisering en complete software. Eén developer, direct contact, geen bureau-tarieven, en alles naar het volgende level.',
    ctaPrimary: 'Vertel je idee',
    ctaSecondary: 'Bekijk projecten',
    stats: [
      { value: '60K+', label: 'Discord-members bediend' },
      { value: '2017', label: 'Aan het bouwen sinds' },
      { value: '1-op-1', label: 'Direct met de developer' },
    ],
    terminal: {
      title: 'rubix ~ nieuw-project',
      lines: [
        { p: '$', t: 'rubix init "mijn idee"' },
        { p: '✓', t: 'Discord bot · 60.000 members' },
        { p: '✓', t: 'Minecraft plugins + custom client' },
        { p: '✓', t: 'AI-agent gekoppeld aan je tools' },
        { p: '✓', t: 'Automatisering: 12 uur/week bespaard' },
        { p: '→', t: 'Live. Volgende level bereikt.' },
      ],
    },
  },

  marquee: [
    'DISCORD BOTS',
    'MINECRAFT',
    'CUSTOM CLIENTS',
    'INTEGRATIES',
    'AI & LLM',
    'AUTOMATISERING',
    'WEB APPS',
    'GAMES',
  ],

  partners: {
    eyebrow: '// Vertrouwd door',
    title: 'Partners die op mij bouwen',
    hint: 'Beweeg over een logo om te pauzeren, klik om te bekijken.',
  },

  pain: {
    eyebrow: '// Herkenbaar?',
    titleBefore: 'Je hebt een idee. ',
    titleGradient: 'En dan begint het gedoe.',
    lead: 'Iedereen met een goed idee loopt tegen dezelfde muren aan. Klinkt dit bekend?',
    items: {
      start: {
        title: 'Je weet niet waar je moet beginnen',
        desc: 'Het idee zit in je hoofd, maar welke tech, welke stappen, wat eerst? Je blijft hangen in plannen maken.',
      },
      search: {
        title: 'Uren googlen naar een developer',
        desc: 'Fiverr, Discord, freelance-sites… Iedereen belooft alles, niemand laat iets zien wat jij zoekt.',
      },
      expensive: {
        title: 'Developers zijn belachelijk duur',
        desc: 'Bureaus vragen €100+ per uur en een offerte van tienduizenden euro’s voordat er één regel code staat.',
      },
      ghosted: {
        title: 'Half werk, of je wordt geghost',
        desc: 'Project half af, developer onbereikbaar. Nu zit je met code die niemand meer snapt.',
      },
      manual: {
        title: 'Alles gaat nog met de hand',
        desc: 'Copy-pasten tussen systemen, tickets beantwoorden, rollen uitdelen. Elke dag dezelfde klusjes.',
      },
      ai: {
        title: 'AI? Je weet niet hoe je ermee begint',
        desc: 'Iedereen praat over AI en LLM’s, maar hoe zet je het écht in voor jouw community of bedrijf?',
      },
    },
    turnTitle: 'Daar is Rubix Studios voor.',
    turnBody: 'Eén developer die meedenkt, eerlijk zegt wat het kost en het gewoon bouwt. Van idee tot live, en daarna blijf ik bereikbaar.',
    turnCta: 'Zo help ik je',
  },

  services: {
    eyebrow: '// Wat ik bouw',
    titleBefore: 'Van Discord tot AI: ',
    titleGradient: 'ik bouw het voor je.',
    lead: 'Geen standaardpakketjes. Alles op maat, gebouwd voor jouw community, server of bedrijf.',
    more: 'Bespreek dit →',
    items: {
      discord: {
        title: 'Discord bots',
        tag: 'Community',
        desc: 'Tickets, moderatie, verificatie, economie, rollen-sync en betalingen. Gebouwd om tienduizenden members aan te kunnen.',
        bullets: ['Ticketsystemen', 'Moderatie & verificatie', 'Slash commands & dashboards'],
      },
      minecraft: {
        title: 'Minecraft & games',
        tag: 'Games',
        desc: 'Custom plugins, complete gamemodes, eigen clients, resourcepacks en servers. Van Minetopia tot GTA-in-Minecraft.',
        bullets: ['Plugins & gamemodes', 'Custom client & accessoires', '1.7 t/m nieuwste versie'],
      },
      ai: {
        title: 'AI & LLM-oplossingen',
        tag: 'AI',
        desc: 'AI-agents en chatbots die jouw kennis kennen, vragen beantwoorden en werk uit handen nemen, in jouw toon.',
        bullets: ['AI-agents & chatbots', 'LLM-koppelingen (GPT, Claude)', 'Slimme support'],
      },
      automation: {
        title: 'Automatisering',
        tag: 'Flow',
        desc: 'Processen die zichzelf draaien: facturen, e-mails, rapportages, hand-offs. Minder handwerk, minder fouten.',
        bullets: ['Workflows', 'Rapportages', 'Notificaties'],
      },
      integrations: {
        title: 'Integraties & API’s',
        tag: 'Koppelingen',
        desc: 'Jouw tools laten praten: Discord ↔ webshop, Minecraft ↔ website, CRM ↔ mail. Alles gekoppeld.',
        bullets: ['REST & webhooks', 'Betalingen', 'Data-sync'],
      },
      software: {
        title: 'Software & web apps',
        tag: 'Software',
        desc: 'Websites, dashboards, SaaS-platformen en interne tools. Snel, schaalbaar en gebouwd om jaren mee te gaan.',
        bullets: ['Web apps & dashboards', 'SaaS-platformen', 'Websites & webshops'],
      },
    },
  },

  showcase: {
    eyebrow: '// Projecten',
    titleBefore: 'Niet praten, ',
    titleGradient: 'laten zien.',
    lead: (projects, images) =>
      `${projects} projecten en ${images} echte screenshots, rechtstreeks uit de game, Discord en het dashboard. Klik op een project om alles te zien.`,
    allTitleBefore: 'Al het werk, ',
    allTitleGradient: 'tot in detail.',
    allMoreTitle: 'Alle projecten',
    viewAllWork: (n) => `Bekijk al het werk (${n} projecten)`,
    visitLive: 'Bekijk live',
    moreTitle: 'Uitgelicht werk',
    viewAll: (n) => `Bekijk alle ${n} beelden`,
    open: 'Bekijk project',
    builtWith: 'Gebouwd met',
    cta: 'Ik wil ook zoiets',
    close: 'Sluiten',
    prev: 'Vorige afbeelding',
    next: 'Volgende afbeelding',
    filterLabel: 'Projecten filteren',
    imageCount: (n) => `${n} afbeelding${n === 1 ? '' : 'en'}`,
  },

  reviews: {
    eyebrow: '// Wat klanten zeggen',
    titleBefore: 'In hun ',
    titleGradient: 'eigen woorden.',
  },

  founder: {
    eyebrow: '// Achter Rubix Studios',
    titleBefore: 'Hoi, ik ben La‑Shawn. Iedereen kent me als ',
    titleGradient: 'Djorr.',
    role: 'Founder & Software Engineer',
    bio: [
      'Rubix Studios, dat ben ik. Ik programmeer sinds 2017 en begon, zoals zoveel developers, met Minecraft-plugins. Daarna kwamen websites, Discord bots, games, launchers en nu AI en complete software.',
      'Geen accountmanagers, geen tussenlagen. Je praat direct met degene die jouw project bouwt. Dat houdt het snel, eerlijk en betaalbaar.',
    ],
    facts: [
      { value: '2017', label: 'Eerste commit' },
      { value: '215', label: 'Repo’s op GitHub' },
      { value: '178', label: 'Privé (klantwerk)' },
      { value: '10', label: 'Organisaties' },
    ],
    factsNote: '37 publieke en 178 privé-repo’s, inclusief alle organisaties. De meeste projecten zijn voor klanten en daarom niet openbaar.',
    languagesTitle: 'Talen in mijn repo’s',
    repos: (n) => `${n} repo${n === 1 ? '' : '’s'}`,
    languages: [
      { name: 'Java', repos: 101 },
      { name: 'JavaScript', repos: 31 },
      { name: 'TypeScript', repos: 18 },
      { name: 'Python', repos: 8 },
      { name: 'Vue', repos: 4 },
      { name: 'PHP', repos: 3 },
      { name: 'C#', repos: 2 },
      { name: 'Kotlin', repos: 1 },
      { name: 'Lua', repos: 1 },
    ],
    stack: ['React', 'Node.js', 'Next.js', 'Discord.js', 'Spigot/Paper', 'Fabric', 'Tauri', 'Docker', 'MySQL', 'PostgreSQL', 'LLM’s'],
    github: 'Bekijk mijn GitHub',
    linkedin: 'Connect op LinkedIn',
  },

  process: {
    eyebrow: '// Zo werkt het',
    titleBefore: 'Van idee naar live, in ',
    titleGradient: 'vier stappen.',
    steps: {
      intro: { title: 'Kennismaking', desc: 'Vertel je idee. Gratis gesprek, geen verplichtingen, geen jargon.' },
      design: { title: 'Plan & prijs', desc: 'Een helder plan met een eerlijke prijs vooraf. Geen verrassingen.' },
      build: { title: 'Bouwen', desc: 'Ik bouw, jij ziet de voortgang. Tussentijds feedback, altijd bereikbaar.' },
      launch: { title: 'Live & support', desc: 'Getest, live en klaar om te groeien. Ik blijf beschikbaar voor updates.' },
    },
  },

  contact: {
    eyebrow: '// Contact',
    titleBefore: 'Klaar voor het ',
    titleGradient: 'volgende level?',
    lead: 'Kies wat je nodig hebt, vertel over je idee en ik reageer binnen 24 uur. Vrijblijvend, hier wordt niets afgerekend.',
    mailDirect: 'Of mail direct naar',
    blocks: {
      'SaaS platform': 'Software / SaaS',
      'Website': 'Website',
      'Discord bot': 'Discord bot',
      'Game development': 'Minecraft / games',
      'Automation': 'Automatisering',
      'AI agent': 'AI / LLM',
    },
    fields: {
      firstName: 'Voornaam *',
      lastName: 'Achternaam *',
      email: 'E-mail *',
      phone: 'Telefoonnummer',
      message: 'Je idee *',
      upload: 'Upload je idee (PDF of Word, optioneel)',
    },
    placeholders: {
      firstName: 'Voornaam',
      lastName: 'Achternaam',
      email: 'naam@bedrijf.nl',
      phone: '06 12 34 56 78',
      message: 'Vertel wat je wilt laten bouwen of automatiseren…',
      upload: 'Klik om een bestand te kiezen',
    },
    call: {
      title: 'Plan direct een kennismakingscall',
      lead: 'Kies een dag en tijd die jou uitkomt (optioneel). Ik bevestig de call per mail.',
      note: 'Geen moment gekozen? Dan neem ik per mail contact op om iets te plannen.',
      chosen: (when) => `Gekozen: ${when}. Na het versturen bevestig ik dit per mail.`,
      clear: 'Wissen',
      success: (name, when, email) =>
        `Bedankt ${name}! Je verzoek voor een call op ${when} is verstuurd. Ik bevestig het zo snel mogelijk via ${email}.`,
    },
    submit: 'Verstuur mijn idee',
    sending: 'Bezig met versturen…',
    errorRequired: 'Vul voor- en achternaam, e-mail en je idee in.',
    errorEmail: 'Dat e-mailadres lijkt niet te kloppen. Controleer het en probeer opnieuw.',
    removeFile: 'Bestand verwijderen',
    errorGeneric: 'Er ging iets mis. Probeer het opnieuw of mail direct.',
    successTitle: 'Top, je idee is binnen! 🎉',
    successBody: (name, email) => `Bedankt ${name}! Ik neem via ${email} contact met je op om een gesprek in te plannen.`,
    successAgain: 'Nog een idee insturen',
  },

  footer: {
    navTitle: 'Navigatie',
    reachTitle: 'Bereikbaar',
    days: 'Maandag t/m vrijdag',
    hours: '09:00 - 17:00',
    followTitle: 'Volg Rubix Studios',
    cta: 'Start je project →',
    terms: 'Algemene voorwaarden',
    privacy: 'Privacybeleid',
    toTop: 'Naar boven',
  },

  seo: {
    home: {
      title: 'Rubix Studios | Discord bots, Minecraft, AI & software op maat',
      description:
        'Rubix Studios bouwt Discord bots, Minecraft-plugins en -clients, integraties, AI/LLM-oplossingen, automatisering en software op maat. Eén developer, direct contact, eerlijke prijzen.',
    },
    work: {
      title: 'Al het werk | Rubix Studios',
      description: 'Alle projecten van Rubix Studios met echte screenshots: Minecraft-servers en plugins, Discord bots, websites en platforms.',
    },
    terms: {
      title: 'Algemene voorwaarden | Rubix Studios',
      description: 'De algemene voorwaarden die gelden voor elke offerte, aanbieding en overeenkomst met Rubix Studios.',
    },
    privacy: {
      title: 'Privacybeleid | Rubix Studios',
      description: 'Hoe Rubix Studios de persoonsgegevens uit het contactformulier verzamelt, gebruikt en beschermt.',
    },
  },

  language: {
    label: 'Taal',
    switchTo: 'Wissel naar Engels',
  },
};
