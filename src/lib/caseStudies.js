import { pick } from '@/lib/work';

/**
 * Rich, narrative 4-part case studies (who, challenge, approach, outcome)
 * for featured Rubix Studios projects, plus a clean fallback builder so every
 * /werk/:slug page reads like a full editorial case-study landing page.
 */
const CASE_STORIES = {
  mreinstein: {
    nl: {
      who: 'MrEinstein Analytics is een modern analytics- en sturingsplatform voor teams en ondernemers die grip willen houden op projecten, uren, omzet en planning.',
      challenge: 'Cijfers, urenregistratie, klantprojecten en AI-inzichten zaten verspreid over losse tools en spreadsheets. Daardoor ontbrak realtime overzicht en kostte bijsturen elke week onnodig veel handwerk.',
      approach: 'We ontwierpen en bouwden een compleet eigen platform met een strakke dark-first interface, live dashboards, slimme AI-inzichten, uren- en projectsturing en realtime rapportages op maat.',
      outcome: 'Eén centrale cockpit waar teams direct zien waar ze staan, sneller beslissingen nemen en niet meer hoeven te schakelen tussen vijf losse pakketten.',
    },
    en: {
      who: 'MrEinstein Analytics is a modern analytics and operations platform for teams and founders who want clear control over projects, hours, revenue and planning.',
      challenge: 'Numbers, time tracking, client projects and insights were scattered across separate tools and spreadsheets, leaving no real-time overview and creating weekly manual busywork.',
      approach: 'We designed and engineered a custom platform featuring a crisp dark-first interface, live dashboards, practical AI insights, project/hour tracking and tailored real-time reporting.',
      outcome: 'One central cockpit where teams immediately see where things stand, make faster decisions and stop jumping between five disconnected tools.',
    },
  },
  jentetheplug: {
    nl: {
      who: 'Jente The Plug is een herkenbaar streetwear- en sneakermerk met een sterke eigen stijl en een actieve community die gewend is aan snelle drops.',
      challenge: 'Standaard webshop-templates voelden te generiek en deden de uitstraling van het merk tekort. Bovendien moest de winkel op mobiel razendsnel laden en zonder wrijving afrekenen.',
      approach: 'We hebben de visuele merkbeleving vertaald naar een maatwerk storefront met strakke productpresentatie, vloeiende animaties, snelle filtering en een geoptimaliseerde mobiele checkout.',
      outcome: 'Een eigenzinnige webshop die direct vertrouwen wekt, soepel draait op elke telefoon en het merk precies de professionele uitstraling geeft die bij de doelgroep past.',
    },
    en: {
      who: 'Jente The Plug is a distinctive streetwear and sneaker brand with a strong visual identity and an active community used to fast product drops.',
      challenge: 'Off-the-shelf webshop templates felt generic and fell short of the brand’s energy, while mobile visitors needed instant loading and frictionless checkout.',
      approach: 'We translated the brand identity into a custom storefront with sharp product showcases, smooth transitions, fast filtering and a streamlined mobile checkout.',
      outcome: 'A standout webshop that builds immediate trust, runs effortlessly on mobile and gives the brand the exact presence its audience expects.',
    },
  },
  sharkvisuals85mm: {
    nl: {
      who: 'SharkVisuals85mm (Rabbi) is een professionele fotograaf en visual creator die werk levert voor klanten, merken en evenementen.',
      challenge: 'Potentiële klanten konden het portfolio niet goed en overzichtelijk bekijken, en het aanvragen of inplannen van een shoot ging omslachtig via losse DM’s en berichtjes.',
      approach: 'We bouwden een snelle, beeldgedreven portfolio-website waar de fotografie de hoofdrol speelt, gecombineerd met een duidelijke en laagdrempelige boekingsflow.',
      outcome: 'Bezoekers bladeren moeiteloos door het werk en plaatsen binnen een minuut een concrete boekingsaanvraag — precies zoals de eigenaar het voor ogen had.',
    },
    en: {
      who: 'SharkVisuals85mm (Rabbi) is a professional photographer and visual creator shooting for clients, brands and events.',
      challenge: 'Prospective clients had no clean place to browse the portfolio properly, and booking a shoot meant back-and-forth DMs and scattered messages.',
      approach: 'We built a fast, visual-first portfolio website where the photography takes center stage, paired with a clear, effortless booking flow.',
      outcome: 'Visitors can inspect the work properly and submit a booking request quickly and easily — exactly what the founder wanted.',
    },
  },
  leadstorm: {
    nl: {
      who: 'Leadstorm is een B2B lead-intelligence- en outreach-SaaS voor teams die gericht nieuwe zakelijke klanten willen vinden en opvolgen.',
      challenge: 'Handmatig bedrijven zoeken, websites checken, beslissers vinden en outreach bijhouden in losse sheets kost salesteams uren per dag en leidt tot gemiste opvolging.',
      approach: 'We bouwden een volledige SaaS-pipeline: bedrijven en vacatures vinden per branche en regio, automatische verrijking met bronvermelding, ICP-scoring, e-mail/LinkedIn-flows met goedkeuringsstap en een 3-koloms inbox.',
      outcome: 'Een schaalbaar B2B-platform dat het hele traject van doelgroep zoeken tot eerste reactie in één overzichtelijke workflow samenbrengt.',
    },
    en: {
      who: 'Leadstorm is a B2B lead-intelligence and outreach SaaS built for teams that want to discover and follow up with qualified business prospects.',
      challenge: 'Manually finding companies, checking websites, identifying decision-makers and tracking outreach across spreadsheets costs sales teams hours every day.',
      approach: 'We engineered an end-to-end SaaS pipeline: discovering companies and vacancies by industry and region, automated enrichment with source attribution, ICP scoring, approval-gated outreach flows and a 3-column inbox.',
      outcome: 'A scalable B2B platform uniting everything from prospect discovery to reply management in one focused workspace.',
    },
  },
  crashville: {
    nl: {
      who: 'CashVille / VIBE RP is een ambitieus Nederlands Minecraft roleplay-ecosysteem met een grote community en eigen in-game economie.',
      challenge: 'Standaard servers en losse plugins liepen vast op schaalbaarheid, gebruikerservaring en installatiegemak: nieuwe spelers moesten handmatig mods en resourcepacks installeren.',
      approach: 'We bouwden het complete ecosysteem van nul af aan: een Next.js website met live stadskaart en shop, een eigen Tauri/Rust launcher met 1-klik updates, een eigen Fabric client en 40+ maatwerk roleplay-systemen.',
      outcome: 'Een professioneel game-platform waar website, betalingen (Mollie), launcher, client en server naadloos op elkaar aansluiten — met meer dan 1.380 commits aan eigen engineering.',
    },
    en: {
      who: 'CashVille / VIBE RP is an ambitious Dutch Minecraft roleplay ecosystem with an active community and its own in-game economy.',
      challenge: 'Standard servers and disconnected plugins broke down on scale, UX and onboarding: new players had to manually install mods and resource packs.',
      approach: 'We built the entire ecosystem from the ground up: a Next.js website with live city map and store, a custom Tauri/Rust launcher with one-click updates, a custom Fabric client and 40+ custom roleplay systems.',
      outcome: 'A cohesive gaming platform where website, payments (Mollie), launcher, client and server work as one — backed by 1,380+ commits of custom engineering.',
    },
  },
  rebuild: {
    nl: {
      who: 'Rebuild is een merk en platform gericht op vernieuwing, coaching en groei, met een sterke focus op heldere communicatie en professionele uitstraling.',
      challenge: 'De online presentatie en klantreis sloten niet meer aan bij het niveau van de dienstverlening, waardoor potentiële klanten te veel moesten zoeken naar de juiste informatie.',
      approach: 'We ontwierpen een frisse, moderne website met heldere structuur, sterke visuele hiërarchie en slimme conversie-elementen die bezoekers direct naar de juiste stap leiden.',
      outcome: 'Een strak digitaal visitekaartje dat direct autoriteit uitstraalt en bezoekers moeiteloos omzet in concrete aanvragen.',
    },
    en: {
      who: 'Rebuild is a brand and platform focused on transformation and growth, relying on clear communication and a high-trust digital presence.',
      challenge: 'The previous online presence no longer matched the quality of the service, making visitors work too hard to understand the offer and next step.',
      approach: 'We designed and built a clean, modern website with clear narrative hierarchy and focused conversion paths that guide visitors smoothly.',
      outcome: 'A sharp digital home that immediately projects authority and turns interested visitors into real conversations.',
    },
  },
  daybreak: {
    nl: {
      who: 'Daybreak Trader is een datagedreven trading- en analytics-omgeving voor actieve handelaren die snelheid, overzicht en discipline nodig hebben.',
      challenge: 'Handelsdata, signalen en prestaties waren lastig in één oogopslag te analyseren, waardoor patronen en risico’s te laat zichtbaar werden.',
      approach: 'We bouwden een overzichtelijk maatwerk dashboard met strakke datavisualisatie, snelle filters en logische structuur zodat elke beslissing direct wordt ondersteund door feiten.',
      outcome: 'Direct inzicht in prestaties en signalen vanuit één snelle interface zonder ruis of onoverzichtelijke tabellen.',
    },
    en: {
      who: 'Daybreak Trader is a data-driven trading and analytics workspace built for active traders who rely on speed, clarity and discipline.',
      challenge: 'Trading data, signals and performance metrics were hard to read at a glance, making patterns and risks slower to spot.',
      approach: 'We built a tailored dashboard with crisp data visualization, fast filtering and clear structure so every decision is backed by live context.',
      outcome: 'Immediate visibility into performance and signals inside one fast, distraction-free interface.',
    },
  },
  iumo: {
    nl: {
      who: 'iumo is een slimme communicatie- en e-mailautomatiseringstool gebouwd voor teams die grote volumes berichten snel en foutloos willen verwerken.',
      challenge: 'Handmatig e-mails sorteren, labelen en beantwoorden kostte dagelijks veel tijd en zorgde ervoor dat belangrijke berichten te lang bleven liggen.',
      approach: 'We ontwikkelden een strakke webapplicatie met slimme domein- en adresfilters, automatische labels, veilige auto-reply flows en een directe undo-functie.',
      outcome: 'Minder handmatig inbox-beheer, snellere reactietijden en volledige controle over elke automatische actie.',
    },
    en: {
      who: 'iumo is a smart communication and email automation tool built for teams processing high volumes of messages every day.',
      challenge: 'Manually sorting, labeling and replying to emails ate up hours daily and left important messages waiting too long.',
      approach: 'We engineered a clean web app featuring domain and address filters, automated labeling, safe auto-reply workflows and instant undo controls.',
      outcome: 'Far less manual inbox triage, faster response times and full transparency over every automated action.',
    },
  },
  drivin2solutions: {
    nl: {
      who: 'Drivin2Solutions is een rijschool en mobiliteitsplatform dat leerlingen op een moderne, duidelijke manier wil begeleiden van eerste proefles tot rijbewijs.',
      challenge: 'Veel rijschoolwebsites zijn verouderd en onoverzichtelijk, waardoor nieuwe leerlingen afhaken voordat ze een proefles aanvragen.',
      approach: 'We bouwden een frisse, vertrouwenwekkende website met heldere pakketten, snelle mobiele ervaring en een directe aanmeld- en contactflow.',
      outcome: 'Een moderne online uitstraling die direct aanspreekt bij nieuwe leerlingen en aanvragen veel laagdrempeliger maakt.',
    },
    en: {
      who: 'Drivin2Solutions is a driving school platform helping students go from their first trial lesson to their license in a clear, modern way.',
      challenge: 'Most driving school sites feel outdated and cluttered, causing prospective students to drop off before booking a trial lesson.',
      approach: 'We built a fresh, high-trust website with clear packages, fast mobile performance and a direct sign-up flow.',
      outcome: 'A modern digital presence that resonates with new students and makes requesting a lesson effortless.',
    },
  },
};

export function getCaseStudy(project, lang = 'nl') {
  const custom = CASE_STORIES[project.key]?.[lang] || CASE_STORIES[project.key]?.nl;
  if (custom) return custom;

  const title = pick(project.title, lang);
  const tag = pick(project.tag, lang);
  const summary = pick(project.summary, lang);
  const highlights = pick(project.highlights, lang) || [];

  if (lang === 'en') {
    return {
      who: `${title} is a ${tag.toLowerCase()} project built in close collaboration with the people behind it.`,
      challenge: 'Existing off-the-shelf tools and standard templates fell short on speed, flexibility and how the product needed to work in practice.',
      approach: summary || `We designed and engineered a custom solution tailored to ${title}, focusing on clean architecture and everyday usability.`,
      outcome: highlights[0]
        ? `Delivered a complete, working system — including ${highlights[0].toLowerCase()} — built cleanly so the team can keep expanding without friction.`
        : 'A fast, reliable custom build that works straight away and gives the team full control going forward.',
    };
  }

  return {
    who: `${title} is een ${tag.toLowerCase()}-traject dat we in korte lijn met de mensen achter het project hebben neergezet.`,
    challenge: 'Standaardpakketten en losse tools schoten tekort op snelheid, uitstraling en hoe het proces in de praktijk echt moest werken.',
    approach: summary || `We ontwierpen en bouwden een maatwerkoplossing rond ${title}, met focus op strak design, schone code en direct gebruiksgemak.`,
    outcome: highlights[0]
      ? `Een compleet werkend geheel — met onder andere ${highlights[0].toLowerCase()} — schoon gebouwd zodat er makkelijk verder op doorgebouwd kan worden.`
      : 'Een snelle, betrouwbare maatwerkoplossing die direct werkt en ruimte biedt om verder te groeien.',
  };
}
