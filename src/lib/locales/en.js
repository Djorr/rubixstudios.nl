export const en = {
  code: 'en',
  label: 'English',
  short: 'EN',

  brand: {
    tagline: 'Branding · Web · Software · AI',
    blurb: 'Branding, websites, software, marketing, content and AI from one studio. From idea to live.',
  },

  nav: {
    problems: 'Sound familiar?',
    services: 'Expertises',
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
    line2: 'builds',
    rotating: ['your website.', 'your webshop.', 'your brand.', 'your software.', 'your automation.', 'your AI chatbot.'],
    lead: 'Tell us in one sentence what you are stuck on or what you want to build. We will take it from there.',
    ctaSecondary: 'See the work',
    prompt: {
      label: 'Describe your idea or problem',
      kindLabel: 'What is it about?',
      kinds: { business: 'My business', idea: 'A new idea' },
      send: 'Start',
      examples: {
        business: [
          'We spend hours sending invoices by hand.',
          'Our customers keep asking the same questions.',
          'Our planning lives in three different spreadsheets.',
          'Our website does not bring in any customers.',
        ],
        idea: [
          'I have an idea for an app.',
          'I want to start a webshop for my brand.',
          'I want an AI assistant for my industry.',
          'I want a platform, but I do not know where to start.',
        ],
      },
    },
    stats: [
      { value: '2017', label: 'Building since' },
      { value: '1-on-1', label: 'Straight to the developers' },
      { value: '60K+', label: 'Users served by one bot' },
    ],
  },

  marquee: [
    'BRANDING',
    'WEBSITES',
    'WEBSHOPS',
    'SOFTWARE',
    'AUTOMATION',
    'ONLINE MARKETING',
    'CONTENT',
    'AI',
  ],

  partners: {
    eyebrow: '// Trusted by',
    title: 'Partners who build with us',
    hint: 'Hover a logo to pause, click to visit.',
  },

  pain: {
    eyebrow: '// Sound familiar?',
    titleBefore: 'You have an idea. ',
    titleGradient: 'Then the hassle starts.',
    lead: 'Everyone with a good idea or a growing business runs into the same walls. Recognise any of these?',
    items: {
      start: {
        title: 'You don’t know where to start',
        desc: 'The idea is in your head, but which tech, which steps, what first? You get stuck planning.',
      },
      search: {
        title: 'Hours searching for a developer',
        desc: 'Fiverr, LinkedIn, freelance sites… Everyone promises everything, nobody shows what you’re after.',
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
        desc: 'Sending invoices, retyping data, answering the same e-mails, planning in spreadsheets. The same chores every day.',
      },
      ai: {
        title: 'AI? No idea how to start with it',
        desc: 'Everyone talks about AI and chatbots, but how do you actually put it to work in your business?',
      },
    },
    turnTitle: 'That’s what Rubix Studios is for.',
    turnBody: 'A studio that thinks along, tells you honestly what it costs and just builds it. From idea to live, and we stay reachable afterwards.',
    turnCta: 'How we help',
  },

  services: {
    eyebrow: '// Expertises',
    titleBefore: 'Six sides, ',
    titleGradient: 'one studio.',
    lead: 'Everything your business needs online, from your brand to the software behind it. No off-the-shelf packages: everything is built around how your business actually works.',
    hint: 'Point at an expertise to turn the cube.',
    more: 'Discuss this →',
    items: {
      branding: {
        title: 'Branding',
        tag: 'Brand',
        desc: 'A brand people recognise: a logo, a visual identity and a clear tone of voice, so everything you put out looks and sounds like you.',
        bullets: ['Logo & visual identity', 'Brand guidelines', 'Tone of voice'],
      },
      web: {
        title: 'Websites & webshops',
        tag: 'Web',
        desc: 'Websites, webshops and web apps that are fast, easy to find and built to last. Including the smart extras, like a dashboard that predicts your week so you can adjust your planning.',
        bullets: ['Websites', 'Webshops', 'Web apps & dashboards'],
      },
      software: {
        title: 'Software & automation',
        tag: 'Software',
        desc: 'Custom software and processes that run themselves: invoices that go out automatically, systems that talk to each other and no more retyping.',
        bullets: ['Invoices sent automatically', 'Integrations & APIs', 'Custom software & SaaS'],
      },
      marketing: {
        title: 'Online marketing',
        tag: 'Marketing',
        desc: 'Getting found and getting chosen: search engine optimisation, campaigns and social media that bring the right visitors to your site.',
        bullets: ['SEO', 'Campaigns & ads', 'Social media'],
      },
      content: {
        title: 'Content creation',
        tag: 'Content',
        desc: 'Images and video for your website and socials, made with AI through a Higgsfield integration. Requests go into a queue and the result shows up on your website by itself.',
        bullets: ['AI images & video', 'Higgsfield integration', 'Automatically on your website'],
      },
      ai: {
        title: 'AI & innovation',
        tag: 'AI',
        desc: 'AI chatbots and agents that know your business, answer your customers and take work off your plate. And new ideas tried out fast, so you know what works.',
        bullets: ['AI chatbots', 'AI agents', 'LLM integrations (GPT, Claude)'],
      },
    },
    community: {
      title: 'Also: Discord bots & games',
      desc: 'Where it all started, and still possible: Discord bots for large communities and complete Minecraft servers, plugins, launchers and clients.',
      cta: 'See that work',
    },
  },

  showcase: {
    eyebrow: '// Work',
    titleBefore: 'Less talk, ',
    titleGradient: 'more proof.',
    lead: (projects, images) =>
      `${projects} projects and ${images} real screenshots, straight from the websites, dashboards, Discord and the game. Click a project to see everything.`,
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
    eyebrow: '// The people behind Rubix Studios',
    titleBefore: 'A studio of developers, ',
    titleGradient: 'built on one idea.',
    role: 'Founder & developer',
    knownAs: 'Known online as Djorr',
    bio: [
      'Rubix Studios was founded in 2017 by La‑Shawn, known online as Djorr. What started with one developer and a few Minecraft plugins has grown into a studio of developers, designers and AI specialists who build brands, websites, software and AI for businesses.',
      'We are small enough that you always talk to the people who build your project, and big enough to take it from the first idea to a product that runs every day.',
    ],
    quoteLabel: 'A word from the founder',
    quote: [
      'I started Rubix Studios with one idea: nothing is impossible.',
      'Back then it was just me, a laptop and a problem nobody wanted to solve. So I solved it myself.',
      'Today we are a studio of developers, and that idea is still the rule we work by. If it does not exist yet, we build it. If it cannot be done yet, we keep going until it can.',
      'You bring the idea. We make it possible.',
    ],
    quoteBy: 'La‑Shawn "Djorr", founder and developer',
    videoLabel: 'Video: a word from the founder of Rubix Studios',
    facts: [
      { value: '2017', label: 'First commit' },
      { value: '215', label: 'Repos on GitHub' },
      { value: '178', label: 'Private (client work)' },
      { value: '10', label: 'Organisations' },
    ],
    factsNote: 'The founder’s GitHub: 37 public and 178 private repos, including every organisation. Most projects are for clients and therefore not public.',
    languagesTitle: 'Languages in those repos',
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
    stack: ['React', 'Next.js', 'Node.js', 'Laravel', 'Vue', 'Supabase', 'PostgreSQL', 'MySQL', 'Docker', 'LLMs', 'Discord.js', 'Spigot/Paper', 'Tauri'],
    github: 'View the GitHub',
    linkedin: 'Connect on LinkedIn',
  },

  process: {
    eyebrow: '// How it works',
    titleBefore: 'From idea to live, in ',
    titleGradient: 'four steps.',
    steps: {
      intro: { title: 'Intro call', desc: 'Tell us your idea. Free call, no obligation, no jargon.' },
      design: { title: 'Plan & price', desc: 'A clear plan with an honest price up front. No surprises.' },
      build: { title: 'Build', desc: 'We build, you see the progress. Feedback along the way, always reachable.' },
      launch: { title: 'Live & support', desc: 'Tested, live and ready to grow. We stay available for updates.' },
    },
  },

  contact: {
    eyebrow: '// Contact',
    titleBefore: 'Ready for the ',
    titleGradient: 'next level?',
    lead: 'Pick what you need, tell us about your idea and we’ll reply within 24 hours. No obligation, nothing is paid for here.',
    mailDirect: 'Or mail directly at',
    blocks: {
      'Branding': 'Branding',
      'Website': 'Website / webshop',
      'Automation': 'Software / automation',
      'Online marketing': 'Online marketing',
      'Content creation': 'Content creation',
      'AI agent': 'AI chatbot / agent',
      'Discord bot': 'Discord bot',
      'Game development': 'Minecraft / games',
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
      message: 'Tell us what you want built or automated…',
      upload: 'Click to choose a file',
    },
    call: {
      title: 'Book an intro call right away',
      lead: 'Pick a day and time that suits you (optional). We will confirm the call by e-mail.',
      note: 'No time picked? Then we will e-mail you to plan one.',
      chosen: (when) => `Picked: ${when}. After sending, we will confirm it by e-mail.`,
      clear: 'Clear',
      success: (name, when, email) =>
        `Thanks ${name}! Your request for a call on ${when} has been sent. We will confirm it as soon as possible via ${email}.`,
    },
    submit: 'Send my idea',
    sending: 'Sending…',
    errorRequired: 'Please fill in your first and last name, e-mail and idea.',
    errorEmail: 'That e-mail address does not look right. Check it and try again.',
    removeFile: 'Remove file',
    errorGeneric: 'Something went wrong. Try again, or mail directly.',
    successTitle: 'Nice, your idea landed! 🎉',
    successBody: (name, email) => `Thanks ${name}! We’ll get back to you at ${email} to plan a call.`,
    successAgain: 'Send another idea',
  },

  footer: {
    navTitle: 'Navigation',
    reachTitle: 'Reach us',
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
      title: 'Rubix Studios | Branding, websites, software & AI',
      description:
        'Rubix Studios does branding, websites and webshops, software and automation, online marketing, content creation and AI. One studio, direct contact, fair prices.',
    },
    work: {
      title: 'All work | Rubix Studios',
      description: 'Every Rubix Studios project with real screenshots: websites and platforms, AI and automation, Discord bots and Minecraft servers.',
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
