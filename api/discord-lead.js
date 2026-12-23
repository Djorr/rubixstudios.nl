const LOGO_URL =
  'https://media.base44.com/images/public/user_6a2439d3aa2a9c1a7ebf3010/9b881a731_IMG_9422.jpeg';

const PERSONAL_DOMAINS = new Set([
  'gmail.com',
  'googlemail.com',
  'outlook.com',
  'outlook.nl',
  'hotmail.com',
  'hotmail.nl',
  'live.com',
  'live.nl',
  'icloud.com',
  'me.com',
  'yahoo.com',
  'yahoo.nl',
  'proton.me',
  'protonmail.com',
  'ziggo.nl',
  'kpnmail.nl',
  'xs4all.nl',
  'planet.nl',
  'home.nl',
  'upcmail.nl',
  'msn.com',
]);

function clip(text, max = 900) {
  const s = String(text || '').trim();
  if (!s) return '-';
  return s.length > max ? `${s.slice(0, max - 1)}…` : s;
}

function formatDuration(sec) {
  const n = Number(sec);
  if (!Number.isFinite(n) || n <= 0) return '< 1s';
  if (n < 60) return `${n}s`;
  const m = Math.floor(n / 60);
  const r = n % 60;
  return r ? `${m}m ${r}s` : `${m}m`;
}

function formatOffset(sec) {
  const n = Math.max(0, Number(sec) || 0);
  const m = Math.floor(n / 60);
  const s = String(n % 60).padStart(2, '0');
  return `${m}:${s}`;
}

function formatDutchDateTime(iso) {
  try {
    const d = iso ? new Date(iso) : new Date();
    return new Intl.DateTimeFormat('nl-NL', {
      timeZone: 'Europe/Amsterdam',
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(d);
  } catch {
    return new Date().toISOString();
  }
}

function extractCompanyDomain(email) {
  const clean = String(email || '').trim().toLowerCase();
  const at = clean.indexOf('@');
  if (at === -1) return null;
  const domain = clean.slice(at + 1).trim();
  if (!domain || !domain.includes('.') || PERSONAL_DOMAINS.has(domain)) return null;
  return domain;
}

function formatWhatsAppUrl(phone) {
  const digits = String(phone || '').replace(/[^\d+]/g, '');
  if (!digits) return null;
  let intl = digits;
  if (intl.startsWith('06')) intl = `31${intl.slice(1)}`;
  else if (intl.startsWith('+')) intl = intl.slice(1);
  else if (intl.startsWith('00')) intl = intl.slice(2);
  return intl.length >= 9 ? `https://wa.me/${intl}` : null;
}

/**
 * Optional fast LinkedIn profile lookup via Brave Search API (when BRAVE_SEARCH_API_KEY is set).
 * Returns up to 3 likely LinkedIn profiles so the team knows who they are calling beforehand.
 */
async function lookupLinkedInCandidates({ name, companyDomain }, braveKey) {
  if (!braveKey || !name || name === 'Onbekende bezoeker') return [];
  try {
    const companyHint = companyDomain ? ` "${companyDomain.split('.')[0]}"` : '';
    const q = `site:linkedin.com/in "${name}"${companyHint}`;
    const url = `https://api.search.brave.com/res/v1/web/search?q=${encodeURIComponent(q)}&count=5&country=nl`;
    const res = await fetch(url, {
      headers: {
        Accept: 'application/json',
        'X-Subscription-Token': braveKey,
      },
      signal: AbortSignal.timeout(2500),
    });
    if (!res.ok) return [];
    const data = await res.json();
    const results = data?.web?.results || [];
    return results
      .filter((r) => typeof r?.url === 'string' && /linkedin\.com\/in\//i.test(r.url))
      .slice(0, 3)
      .map((r) => ({
        title: String(r.title || name).replace(/\s*\|\s*LinkedIn.*$/i, '').trim(),
        url: r.url,
      }));
  } catch {
    return [];
  }
}

/**
 * Builds ONE single, clean Discord embed designed as a complete call-prep briefing:
 * - Contact details + exact NL timestamp
 * - AI Analysis block (when used)
 * - Call-prep / LinkedIn matches + 1-click lookup links + company website
 * - Site journey metrics (duration, referrer, device, route, chronological steps)
 * - Reaction status legend
 */
export function buildDiscordPayload({ lead = {}, journey = {}, linkedinMatches = [] }) {
  const fullName =
    lead.name ||
    [lead.first_name, lead.last_name && lead.last_name !== '-' ? lead.last_name : '']
      .filter(Boolean)
      .join(' ')
      .trim() ||
    'Onbekende bezoeker';

  const ai = journey.ai || {};
  const aiUsed = Boolean(ai.used);
  const hasMessage = Boolean(String(lead.message || '').trim());
  const companyDomain = extractCompanyDomain(lead.email);
  const submittedLabel = formatDutchDateTime(journey.submittedAt);

  const accentColor = aiUsed ? 0xff0055 : 0x1e90ff;
  const routeBadge = aiUsed
    ? `🔥 **Via AI-analyse** · Direct terugbellen\n🕒 **Ingezonden:** ${submittedLabel} (NL)`
    : `📞 **Direct terugbelverzoek** · Alleen gegevens achtergelaten\n🕒 **Ingezonden:** ${submittedLabel} (NL)`;

  const fields = [
    {
      name: '📱 Telefoon',
      value: lead.phone ? `**\`${clip(lead.phone, 50)}\`**` : '-',
      inline: true,
    },
    {
      name: '✉️ E-mail',
      value: lead.email ? clip(lead.email, 120) : '*Niet ingevuld*',
      inline: true,
    },
    {
      name: '🤖 AI gebruikt?',
      value: aiUsed ? `✅ **Ja** (${ai.handoffClicked ? 'via AI-knop' : 'zelf gescrold'})` : '❌ Nee',
      inline: true,
    },
  ];

  // AI Analysis block (only when used)
  if (aiUsed) {
    const aiParts = [];
    if (ai.prompt) aiParts.push(`> ${clip(ai.prompt, 260)}`);
    if (Array.isArray(ai.solutions) && ai.solutions.length) {
      aiParts.push(ai.solutions.map((x) => `• ${x}`).join('\n'));
    } else if (ai.summary) {
      aiParts.push(clip(ai.summary, 220));
    }
    fields.push({
      name: `🤖 AI-Analyse · ${ai.kind === 'idea' ? 'Nieuw idee' : 'Bestaand bedrijf'}`,
      value: clip(aiParts.join('\n\n') || 'AI-analyse gestart', 900),
      inline: false,
    });
  }

  // Optional custom message block
  if (hasMessage) {
    fields.push({
      name: '💬 Bericht',
      value: `> ${clip(lead.message, 600).replace(/\n/g, '\n> ')}`,
      inline: false,
    });
  }

  // Call-prep / Person & LinkedIn intelligence block
  const linkedInSearchUrl = `https://www.linkedin.com/search/results/people/?keywords=${encodeURIComponent(
    companyDomain ? `${fullName} ${companyDomain.split('.')[0]}` : fullName
  )}`;
  const googleSearchUrl = `https://www.google.com/search?q=${encodeURIComponent(
    `"${fullName}" ${companyDomain || 'Nederland'} linkedin`
  )}`;
  const waUrl = formatWhatsAppUrl(lead.phone);

  const prepLines = [];
  if (companyDomain) {
    prepLines.push(`🏢 **Zakelijk domein:** [${companyDomain}](https://${companyDomain})`);
  }
  if (linkedinMatches.length) {
    prepLines.push(
      `**Mogelijke LinkedIn-profielen:**\n${linkedinMatches
        .map((m, i) => `${i + 1}. [${clip(m.title, 80)}](${m.url})`)
        .join('\n')}`
    );
  }
  const quickLinks = [
    `[🔎 LinkedIn zoeken](${linkedInSearchUrl})`,
    `[🌐 Google check](${googleSearchUrl})`,
    ...(waUrl ? [`[💬 WhatsApp](${waUrl})`] : []),
  ];
  prepLines.push(quickLinks.join('  ·  '));

  fields.push({
    name: '🔍 Gespreks-voorbereiding (wie bel je?)',
    value: clip(prepLines.join('\n'), 900),
    inline: false,
  });

  // Compact 3-block visitor stats row
  const pages = Array.isArray(journey.pages) && journey.pages.length ? journey.pages : ['/'];
  const introLabel =
    journey.intro?.status === 'completed'
      ? 'Afgekeken'
      : journey.intro?.status === 'skipped'
        ? 'Overgeslagen'
        : '-';

  const events = Array.isArray(journey.events) ? journey.events.slice(-6) : [];
  const timeline = events.length
    ? events.map((ev) => `\`${formatOffset(ev.t)}\`  ${ev.label}`).join('\n')
    : 'Direct naar contactformulier gegaan';

  fields.push(
    { name: '⏱️ Tijd op site', value: formatDuration(journey.durationSec), inline: true },
    { name: '🌐 Herkomst', value: clip(journey.referrer || 'Direct', 40), inline: true },
    { name: '💻 Apparaat', value: `${(journey.lang || 'nl').toUpperCase()} · ${clip(journey.device || 'Onbekend', 30)}`, inline: true },
    {
      name: '🧭 Gevolgd traject',
      value: `\`${clip(pages.join(' → '), 160)}\`  ·  Intro: **${introLabel}**\n\n${clip(timeline, 520)}`,
      inline: false,
    },
    {
      name: '🏷️ Status (reageer met emoji)',
      value: '📞 Gebeld  ·  ✅ Gesproken  ·  🔁 Terugbellen  ·  ❌ Geen gehoor',
      inline: false,
    }
  );

  return {
    username: 'Rubix Studios · Leads',
    avatar_url: LOGO_URL,
    embeds: [
      {
        author: {
          name: 'RUBIX STUDIOS · NIEUWE LEAD',
          icon_url: LOGO_URL,
        },
        title: `📞  ${clip(fullName, 100)}`,
        description: routeBadge,
        color: accentColor,
        thumbnail: { url: LOGO_URL },
        fields,
        footer: {
          text: 'rubixstudios.nl · Live Lead Briefing',
        },
        timestamp: journey.submittedAt || new Date().toISOString(),
      },
    ],
  };
}

export async function sendDiscordLead(webhookUrl, payload, { braveApiKey } = {}) {
  if (!webhookUrl) {
    return { ok: false, status: 500, error: 'DISCORD_WEBHOOK_URL is not configured' };
  }

  const fullName =
    payload?.lead?.name ||
    [payload?.lead?.first_name, payload?.lead?.last_name].filter((v) => v && v !== '-').join(' ').trim();
  const companyDomain = extractCompanyDomain(payload?.lead?.email);
  const linkedinMatches = await lookupLinkedInCandidates(
    { name: fullName, companyDomain },
    braveApiKey || process.env.BRAVE_SEARCH_API_KEY
  );

  const discordBody = buildDiscordPayload({ ...payload, linkedinMatches });
  const res = await fetch(webhookUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(discordBody),
  });
  if (!res.ok) {
    const text = await res.text().catch(() => '');
    return { ok: false, status: res.status, error: text || 'Discord webhook rejected payload' };
  }
  return { ok: true, status: 200 };
}

/** Vercel Serverless Function handler for POST /api/discord-lead */
export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }

  const webhookUrl = process.env.DISCORD_WEBHOOK_URL;
  if (!webhookUrl) {
    res.status(503).json({ error: 'DISCORD_WEBHOOK_URL is not configured' });
    return;
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body || {};
    if (!body?.lead?.phone && !body?.lead?.email) {
      res.status(400).json({ error: 'Missing required contact details' });
      return;
    }

    const result = await sendDiscordLead(webhookUrl, body, {
      braveApiKey: process.env.BRAVE_SEARCH_API_KEY,
    });
    if (!result.ok) {
      res.status(502).json({ error: result.error });
      return;
    }
    res.status(200).json({ ok: true });
  } catch (err) {
    res.status(500).json({ error: err?.message || 'Unexpected error' });
  }
}
