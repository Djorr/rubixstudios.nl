export const en = {
  code: 'en',
  label: 'English',
  short: 'EN',

  brand: {
    tagline: 'Software · Bots · Games · AI',
    blurb: 'Your idea, built down to the last block. From Discord bots to Minecraft servers and AI automation.',
  },

  nav: {
    problems: 'Sound familiar?',
    services: 'What I build',
    portfolio: 'Work',
    work: 'All work',
    founder: 'About',
    contact: 'Contact',
    cta: 'Book a call',
    menu: 'Menu',
    skip: 'Skip to content',
  },

  hero: {
    badge: 'Available for new projects',
    line1: 'You have the idea.',
    lineGradient: 'Rubix Studios',
    line2: 'builds it.',
    lead: 'Discord bots, Minecraft servers, integrations, AI automation and complete software. One developer, direct contact, no agency rates, and everything taken to the next level.',
    ctaPrimary: 'Tell me your idea',
    ctaSecondary: 'See the work',
    stats: [
      { value: '60K+', label: 'Discord members served' },
      { value: '2017', label: 'Building since' },
      { value: '1-on-1', label: 'Straight to the developer' },
    ],
    terminal: {
      title: 'rubix ~ new-project',
      lines: [
        { p: '$', t: 'rubix init "my idea"' },
        { p: '✓', t: 'Discord bot · 60,000 members' },
        { p: '✓', t: 'Minecraft plugins + custom client' },
        { p: '✓', t: 'AI agent wired into your tools' },
        { p: '✓', t: 'Automation: 12 hours/week saved' },
        { p: '→', t: 'Live. Next level reached.' },
      ],
    },
  },

  marquee: [
    'DISCORD BOTS',
    'MINECRAFT',
    'CUSTOM CLIENTS',
    'INTEGRATIONS',
    'AI & LLM',
    'AUTOMATION',
    'WEB APPS',
    'GAMES',
  ],

  partners: {
    eyebrow: '// Trusted by',
    title: 'Partners who build with me',
    hint: 'Hover a logo to pause, click to visit.',
  },

  pain: {
    eyebrow: '// Sound familiar?',
    titleBefore: 'You have an idea. ',
    titleGradient: 'Then the hassle starts.',
    lead: 'Everyone with a good idea runs into the same walls. Recognise any of these?',
    items: {
      start: {
        title: 'You don’t know where to start',
        desc: 'The idea is in your head, but which tech, which steps, what first? You get stuck planning.',
      },
      search: {
        title: 'Hours searching for a developer',
        desc: 'Fiverr, Discord, freelance sites… Everyone promises everything, nobody shows what you’re after.',
      },
      expensive: {
        title: 'Developers are ridiculously expensive',
        desc: 'Agencies charge €100+ an hour and quote tens of thousands before a single line of code exists.',
      },
      ghosted: {
        title: 'Half-finished work, or you get ghosted',
        desc: 'Project half done, developer gone. Now you’re stuck with code nobody understands.',
      },
      manual: {
        title: 'Everything is still done by hand',
        desc: 'Copy-pasting between systems, answering tickets, handing out roles. The same chores every day.',
      },
      ai: {
        title: 'AI? No idea how to start with it',
        desc: 'Everyone talks about AI and LLMs, but how do you actually use it for your community or business?',
      },
    },
    turnTitle: 'That’s what Rubix Studios is for.',
    turnBody: 'One developer who thinks along, tells you honestly what it costs and just builds it. From idea to live, and I stay reachable afterwards.',
    turnCta: 'How I help',
  },

  services: {
    eyebrow: '// What I build',
    titleBefore: 'From Discord to AI: ',
    titleGradient: 'I build it for you.',
    lead: 'No off-the-shelf packages. Everything custom, built for your community, server or business.',
    more: 'Discuss this →',
    items: {
      discord: {
        title: 'Discord bots',
        tag: 'Community',
        desc: 'Tickets, moderation, verification, economy, role sync and payments. Built to handle tens of thousands of members.',
        bullets: ['Ticket systems', 'Moderation & verification', 'Slash commands & dashboards'],
      },
      minecraft: {
        title: 'Minecraft & games',
        tag: 'Games',
        desc: 'Custom plugins, full gamemodes, your own client, resource packs and servers. From Minetopia to GTA-in-Minecraft.',
        bullets: ['Plugins & gamemodes', 'Custom client & accessories', '1.7 up to the latest version'],
      },
      ai: {
        title: 'AI & LLM solutions',
        tag: 'AI',
        desc: 'AI agents and chatbots that know your knowledge, answer questions and take work off your plate, in your tone.',
        bullets: ['AI agents & chatbots', 'LLM integrations (GPT, Claude)', 'Smart support'],
      },
      automation: {
        title: 'Automation',
        tag: 'Flow',
        desc: 'Processes that run themselves: invoices, e-mails, reports, hand-offs. Less manual work, fewer mistakes.',
        bullets: ['Workflows', 'Reporting', 'Notifications'],
      },
      integrations: {
        title: 'Integrations & APIs',
        tag: 'Connect',
        desc: 'Make your tools talk: Discord ↔ webshop, Minecraft ↔ website, CRM ↔ mail. Everything connected.',
        bullets: ['REST & webhooks', 'Payments', 'Data sync'],
      },
      software: {
        title: 'Software & web apps',
        tag: 'Software',
        desc: 'Websites, dashboards, SaaS platforms and internal tools. Fast, scalable and built to last for years.',
        bullets: ['Web apps & dashboards', 'SaaS platforms', 'Websites & stores'],
      },
    },
  },

  showcase: {
    eyebrow: '// Work',
    titleBefore: 'Less talk, ',
    titleGradient: 'more proof.',
    lead: (projects, images) =>
      `${projects} projects and ${images} real screenshots, straight from the game, Discord and the dashboard. Click a project to see everything.`,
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
    filterLabel: 'Filter projects',
    imageCount: (n) => `${n} image${n === 1 ? '' : 's'}`,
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
      'Rubix Studios is me. I’ve been programming since 2017 and started, like so many developers, with Minecraft plugins. Then came websites, Discord bots, games, launchers and now AI and complete software.',
      'No account managers, no middle layers. You talk directly to the person building your project. That keeps it fast, honest and affordable.',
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
    linkedin: 'Connect on LinkedIn',
  },

  process: {
    eyebrow: '// How it works',
    titleBefore: 'From idea to live, in ',
    titleGradient: 'four steps.',
    steps: {
      intro: { title: 'Intro call', desc: 'Tell me your idea. Free call, no obligation, no jargon.' },
      design: { title: 'Plan & price', desc: 'A clear plan with an honest price up front. No surprises.' },
      build: { title: 'Build', desc: 'I build, you see the progress. Feedback along the way, always reachable.' },
      launch: { title: 'Live & support', desc: 'Tested, live and ready to grow. I stay available for updates.' },
    },
  },

  contact: {
    eyebrow: '// Contact',
    titleBefore: 'Ready for the ',
    titleGradient: 'next level?',
    lead: 'Pick what you need, tell me about your idea and I’ll reply within 24 hours. No obligation, nothing is paid for here.',
    mailDirect: 'Or mail directly at',
    blocks: {
      'SaaS platform': 'Software / SaaS',
      'Website': 'Website',
      'Discord bot': 'Discord bot',
      'Game development': 'Minecraft / games',
      'Automation': 'Automation',
      'AI agent': 'AI / LLM',
    },
    fields: {
      firstName: 'First name *',
      lastName: 'Last name *',
      email: 'E-mail *',
      phone: 'Phone number',
      message: 'Your idea *',
      upload: 'Upload your idea (PDF or Word, optional)',
    },
    placeholders: {
      firstName: 'First name',
      lastName: 'Last name',
      email: 'name@company.com',
      phone: '+31 6 12 34 56 78',
      message: 'Tell me what you want built or automated…',
      upload: 'Click to choose a file',
    },
    call: {
      title: 'Book an intro call right away',
      lead: 'Pick a day and time that suits you (optional). I will confirm the call by e-mail.',
      note: 'No time picked? Then I will e-mail you to plan one.',
      chosen: (when) => `Picked: ${when}. After sending, I will confirm it by e-mail.`,
      clear: 'Clear',
      success: (name, when, email) =>
        `Thanks ${name}! Your request for a call on ${when} has been sent. I will confirm it as soon as possible via ${email}.`,
    },
    submit: 'Send my idea',
    sending: 'Sending…',
    errorRequired: 'Please fill in your first and last name, e-mail and idea.',
    errorEmail: 'That e-mail address does not look right. Check it and try again.',
    removeFile: 'Remove file',
    errorGeneric: 'Something went wrong. Try again, or mail directly.',
    successTitle: 'Nice, your idea landed! 🎉',
    successBody: (name, email) => `Thanks ${name}! I’ll get back to you at ${email} to plan a call.`,
    successAgain: 'Send another idea',
  },

  footer: {
    navTitle: 'Navigation',
    reachTitle: 'Reach me',
    days: 'Monday to Friday',
    hours: '09:00 - 17:00',
    followTitle: 'Follow Rubix Studios',
    cta: 'Start your project →',
    terms: 'Terms & conditions',
    privacy: 'Privacy policy',
    toTop: 'Back to top',
  },

  seo: {
    home: {
      title: 'Rubix Studios | Custom Discord bots, Minecraft, AI & software',
      description:
        'Rubix Studios builds Discord bots, Minecraft plugins and clients, integrations, AI/LLM solutions, automation and custom software. One developer, direct contact, fair prices.',
    },
    work: {
      title: 'All work | Rubix Studios',
      description: 'Every Rubix Studios project with real screenshots: Minecraft servers and plugins, Discord bots, websites and platforms.',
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
