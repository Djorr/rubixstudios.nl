export const en = {
  code: 'en',
  label: 'English',
  short: 'EN',

  brand: {
    tagline: 'Websites · Software · Bots · AI',
    blurb: 'Websites and software that go live within two weeks. One person, direct contact, no agency.',
  },

  nav: {
    problems: 'Sound familiar?',
    services: 'What I build',
    portfolio: 'Work',
    work: 'All work',
    founder: 'About me',
    contact: 'Book a call',
    cta: 'Book a call',
    menu: 'Menu',
  },

  hero: {
    badge: 'Available · new projects start within a week',
    line1: 'Been wanting a new website forever?',
    lineGradient: 'Within 2 weeks',
    line2: 'it’s live.',
    lead: 'A new website, a refresh, or finally that one change that has been on your list for months: I build it. No agency, no middle layer, you call and build with one person. Don’t know where to start? Then I’ll figure it out with you.',
    ctaPrimary: 'Book a call',
    ctaSecondary: 'See the work',
    stats: [
      { value: '2 weeks', label: 'From idea to live' },
      { value: '1 person', label: 'No agency, no middle layer' },
      { value: '15-30 min', label: 'Free intro call' },
    ],
    terminal: {
      title: 'rubix ~ new-website',
      lines: [
        { p: '$', t: 'rubix init "my website"' },
        { p: '✓', t: 'Day 0 · 20-minute call' },
        { p: '✓', t: 'Day 1 · plan, advice and fixed price' },
        { p: '✓', t: 'Day 2-12 · design and build, you follow along' },
        { p: '✓', t: 'Day 13 · tested on mobile and desktop' },
        { p: '→', t: 'Day 14 · live on your domain.' },
      ],
    },
  },

  marquee: [
    'NEW WEBSITE',
    'REDESIGN',
    'LIVE WITHIN 2 WEEKS',
    'WEBSHOPS',
    'WEB APPS',
    'DISCORD BOTS',
    'AI & AUTOMATION',
    'GAMES',
  ],

  partners: {
    eyebrow: '// Trusted by',
    title: 'Partners who build with me',
    hint: 'Hover a logo to pause, click to visit.',
  },

  pain: {
    eyebrow: '// Sound familiar?',
    titleBefore: 'You’ve wanted to do something about your website for ages. ',
    titleGradient: 'And it never happens.',
    lead: 'Almost everyone who gets in touch recognises at least one of these. Do you?',
    items: {
      waiting: {
        title: 'You’ve wanted to change your website for months',
        desc: 'That one text, those old photos, that form that doesn’t work. It has been on your list forever, but it never gets done.',
      },
      none: {
        title: 'You don’t have a website at all yet',
        desc: 'Customers look you up and find nothing, or just a social page. You know you need one, but it stays a plan.',
      },
      start: {
        title: 'You have an idea, but no idea where to start',
        desc: 'Domain, hosting, design, copy, tech… There is so much to it that you keep pushing it back.',
      },
      expensive: {
        title: 'Agencies are ridiculously expensive',
        desc: 'Quotes of thousands of euros, an account manager in between and an invoice before anything is online.',
      },
      slow: {
        title: 'It takes months',
        desc: 'First an intake, then a strategy session, then a wireframe… and three months later nothing is live.',
      },
      ghosted: {
        title: 'Half-finished work, or you get ghosted',
        desc: 'Your previous builder is unreachable, the password is lost and nobody dares to touch the site.',
      },
    },
    turnTitle: 'That’s what Rubix Studios is for.',
    turnBody: 'You call me, not an agency. I give you advice, think along about what you really need and build it. Within two weeks your website is live.',
    turnCta: 'Book a call',
  },

  services: {
    eyebrow: '// What I build',
    titleBefore: 'Websites first. ',
    titleGradient: 'And everything around them.',
    lead: 'No off-the-shelf packages. Everything custom, built for you, and in most cases live within two weeks.',
    more: 'Discuss this →',
    items: {
      website: {
        title: 'Websites',
        tag: 'Live within 2 weeks',
        desc: 'A new website, a full redesign or finally that change that has been waiting for months. Fast, mobile-friendly, findable on Google and easy to maintain yourself.',
        bullets: ['New website or redesign', 'Webshops & landing pages', 'SEO, speed & mobile', 'Changes to your current site'],
      },
      software: {
        title: 'Web apps & software',
        tag: 'Software',
        desc: 'Dashboards, client portals, SaaS platforms and internal tools. Built to last for years.',
        bullets: ['Dashboards & portals', 'SaaS platforms', 'Integrations & APIs'],
      },
      discord: {
        title: 'Discord bots',
        tag: 'Community',
        desc: 'Tickets, moderation, verification, economy and payments. Built to handle tens of thousands of members.',
        bullets: ['Ticket systems', 'Moderation & verification', 'Dashboards'],
      },
      minecraft: {
        title: 'Minecraft & games',
        tag: 'Games',
        desc: 'Custom plugins, full gamemodes, your own client and servers. From Minetopia to GTA-in-Minecraft.',
        bullets: ['Plugins & gamemodes', 'Custom client', 'Launchers'],
      },
      ai: {
        title: 'AI & LLM',
        tag: 'AI',
        desc: 'AI agents and chatbots that know your knowledge, answer questions and take work off your plate, in your tone.',
        bullets: ['AI chatbot on your site', 'LLM integrations (GPT, Claude)', 'Smart support'],
      },
      automation: {
        title: 'Automation & integrations',
        tag: 'Flow',
        desc: 'Processes that run themselves and tools that talk to each other: invoices, e-mails, reports, webshop ↔ CRM, website ↔ Discord. Less manual work, fewer mistakes.',
        bullets: ['Workflows', 'Reporting', 'Payments & webhooks', 'Data sync'],
      },
    },
  },

  showcase: {
    eyebrow: '// Work',
    titleBefore: 'Less talk, ',
    titleGradient: 'more proof.',
    lead: (projects, images) =>
      `${projects} projects and ${images} real screenshots, straight from the browser, the game, Discord and the dashboard. Click a project to see everything.`,
    allTitleBefore: 'All the work, ',
    allTitleGradient: 'in detail.',
    allMoreTitle: 'All projects',
    viewAllWork: (n) => `View all work (${n} projects)`,
    visitLive: 'Visit live',
    moreTitle: 'Featured work',
    viewAll: (n) => `View all ${n} images`,
    open: 'View project',
    builtWith: 'Built with',
    cta: 'I want something like this',
    close: 'Close',
    prev: 'Previous image',
    next: 'Next image',
  },

  reviews: {
    eyebrow: '// What clients say',
    titleBefore: 'In their ',
    titleGradient: 'own words.',
  },

  founder: {
    eyebrow: '// Behind Rubix Studios',
    titleBefore: 'Hi, I’m La‑Shawn. Everyone knows me as ',
    titleGradient: 'Djorr.',
    role: 'Founder & Software Engineer',
    bio: [
      'Rubix Studios is me. No team, no agency: one person. I’ve been programming since 2017 and started, like so many developers, with Minecraft plugins. Then came websites, Discord bots, games, launchers and now AI and complete software.',
      'No account managers, no middle layers. You call me and you talk directly to the person building your website. That keeps it fast, honest and affordable. And because I don’t have to wait on an agency, your site is usually live within two weeks.',
    ],
    facts: [
      { value: '2017', label: 'First commit' },
      { value: '215', label: 'Repos on GitHub' },
      { value: '178', label: 'Private (client work)' },
      { value: '10', label: 'Organisations' },
    ],
    factsNote: '37 public and 178 private repos, including every organisation. Most projects are for clients and therefore not public.',
    languagesTitle: 'Languages in my repos',
    repos: (n) => `${n} repo${n === 1 ? '' : 's'}`,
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
    stack: ['React', 'Node.js', 'Next.js', 'Discord.js', 'Spigot/Paper', 'Fabric', 'Tauri', 'Docker', 'MySQL', 'PostgreSQL', 'LLMs'],
    github: 'View my GitHub',
  },

  process: {
    eyebrow: '// How it works',
    titleBefore: 'From a call to live, in ',
    titleGradient: 'four steps.',
    steps: {
      call: {
        title: 'Intro call',
        desc: 'You pick when I call you. In 15 to 30 minutes we go through what you want and what is already there. Free, no obligation.',
      },
      plan: {
        title: 'Advice & plan',
        desc: 'I tell you honestly what you need, what you don’t, and what it costs. A fixed price up front, no surprises afterwards.',
      },
      build: {
        title: 'Build in 2 weeks',
        desc: 'I build, you follow along and give feedback. Straight to the developer, no middle layer.',
      },
      launch: {
        title: 'Live & support',
        desc: 'Tested and live on your own domain. After that I stay reachable for updates and changes.',
      },
    },
  },

  contact: {
    eyebrow: '// Book a call',
    titleBefore: 'When can I ',
    titleGradient: 'call you?',
    lead: 'Leave your details and pick when you want to be called. I call you at that moment and in 15 to 30 minutes you know where you stand. Free and without obligation.',
    steps: [
      { title: 'Pick a moment', desc: 'As soon as possible, or a day and time that suits you.' },
      { title: 'I call you', desc: '15 to 30 minutes about your website or idea. No sales pitch.' },
      { title: 'You know where you stand', desc: 'Advice, a plan and an honest price. You decide.' },
    ],
    mailDirect: 'Prefer to e-mail? Write to',
    blocks: {
      'Website': 'Website',
      'SaaS platform': 'Web app / software',
      'Discord bot': 'Discord bot',
      'Game development': 'Minecraft / games',
      'Automation': 'Automation',
      'AI agent': 'AI / LLM',
    },
    blocksLabel: 'What is it about? (optional)',
    fields: {
      firstName: 'First name *',
      lastName: 'Last name *',
      email: 'E-mail *',
      phone: 'Phone number *',
      message: 'What do you want to talk about? *',
      upload: 'Attach a file (PDF or Word, optional)',
    },
    placeholders: {
      firstName: 'First name',
      lastName: 'Last name',
      email: 'name@company.com',
      phone: '+31 6 12 34 56 78',
      message: 'E.g. “My website is outdated and I want a new one” or “I don’t have a site yet, where do I start?”',
      upload: 'Click to choose a file',
    },
    call: {
      title: 'When do you want to be called? *',
      lead: 'I call on working days between 09:00 and 17:00 (Dutch time).',
      asap: 'As soon as possible',
      asapDesc: 'I call you on the next working day.',
      pick: 'Pick a day and time',
      pickDesc: 'You choose a moment in the next two weeks.',
      note: 'Choose “as soon as possible” or a day and time.',
      noTime: 'Now pick a time as well.',
      chosen: (when) => `I’ll call you ${when}. You get a confirmation by e-mail.`,
      chosenAsap: 'I’ll call you as soon as possible, on the next working day at the latest. You get a confirmation by e-mail.',
      clear: 'Clear',
    },
    submit: 'Book my call',
    sending: 'Sending…',
    errorRequired: 'Please fill in your first and last name, e-mail, phone number and topic.',
    errorCall: 'Choose when you want to be called: as soon as possible, or a day and time.',
    errorGeneric: 'Something went wrong. Try again, or e-mail directly.',
    successTitle: 'Done, your call is requested! 📞',
    successBody: (name, when, phone) => `Thanks ${name}! I’ll call you ${when} on ${phone}. You’ll receive a confirmation from me by e-mail.`,
    successAsap: (name, phone) =>
      `Thanks ${name}! I’ll call you as soon as possible on ${phone}, on the next working day at the latest. You’ll receive a confirmation from me by e-mail.`,
    successAgain: 'Request another call',
  },

  footer: {
    navTitle: 'Navigation',
    reachTitle: 'Reach me',
    days: 'Monday to Friday',
    hours: '09:00 - 17:00',
    followTitle: 'Follow Rubix Studios',
    cta: 'Book a call →',
    terms: 'Terms & conditions',
    privacy: 'Privacy policy',
    toTop: 'Back to top',
  },

  seo: {
    home: {
      title: 'Rubix Studios | New website live within 2 weeks',
      description:
        'A new website, a redesign or that change that has been waiting for months? Rubix Studios builds it and puts it live within two weeks. One person, direct contact, free 15 to 30 minute intro call.',
    },
    work: {
      title: 'All work | Rubix Studios',
      description: 'Every Rubix Studios project with real screenshots: websites and platforms, Minecraft servers and plugins, Discord bots.',
    },
    terms: {
      title: 'Terms & Conditions | Rubix Studios',
      description: 'The terms and conditions that apply to every quote, offer and agreement with Rubix Studios.',
    },
    privacy: {
      title: 'Privacy Policy | Rubix Studios',
      description: 'How Rubix Studios collects, uses and protects the personal data you send through the contact form.',
    },
  },

  language: {
    label: 'Language',
    switchTo: 'Switch to Dutch',
  },
};
