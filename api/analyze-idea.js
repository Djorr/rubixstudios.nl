import { buildPrompt } from '../src/lib/analyzer-prompt.js';

const KEYS = ['branding', 'web', 'software', 'marketing', 'content', 'ai'];
const clean = (v, max) => String(v ?? '').replace(/[–—]/g, ',').trim().slice(0, max);

/**
 * Smart domain-aware fallback analyzer when no external LLM key is configured yet.
 * Matches real business bottlenecks to Rubix Studios' 6 expertises and real Dutch/global tools.
 */
function buildRuleBasedAnalysis({ text, kind, lang }) {
  const lower = String(text || '').toLowerCase();
  const isEn = lang === 'en';
  const solutions = [];

  const hasInvoice = /factu|boekhoud|exact|moneybird|yuki|betal|incasso|mollie|stripe|administrat|invoice|billing/.test(lower);
  const hasAi = /\bai\b|chatbot|agent|vragen|support|klantenservice|whatsapp|mail|inbox|automatisch antwoorden|assistant/.test(lower);
  const hasWeb = /website|webshop|winkel|shopify|woocommerce|site|landing|bezoekers|conversie|boeken|reserver/.test(lower);
  const hasSoftware = /software|app|platform|portal|dashboard|planning|spreadsheet|excel|crm|hubspot|koppeling|api|automatis|handmatig|hand/.test(lower);
  const hasBrand = /merk|logo|huisstijl|brand|design|uitstraling|rebrand/.test(lower);
  const hasMarketing = /klanten|leads|marketing|seo|google|ads|campagne|groei|vindbaar|social/.test(lower);

  if (hasInvoice) {
    solutions.push(
      isEn
        ? {
            expertise: 'software',
            title: 'Automated invoicing & accounting sync',
            description:
              'We connect your workflow directly to tools like Exact Online, Moneybird, Yuki or Mollie so invoices are generated, sent and reconciled automatically.',
          }
        : {
            expertise: 'software',
            title: 'Facturatie automatisch koppelen',
            description:
              'We koppelen je proces direct met systemen zoals Exact Online, Moneybird, Yuki of Mollie zodat facturen automatisch worden aangemaakt, verstuurd en bijgehouden.',
          }
    );
  }

  if (hasAi) {
    solutions.push(
      isEn
        ? {
            expertise: 'ai',
            title: '24/7 AI assistant on your tools',
            description:
              'We build a practical AI agent connected to your inbox, WhatsApp Business or CRM like HubSpot to answer recurring questions and route leads automatically.',
          }
        : {
            expertise: 'ai',
            title: '24/7 AI-assistent op je kanalen',
            description:
              'We bouwen een praktische AI-agent gekoppeld aan je inbox, WhatsApp Business of CRM zoals HubSpot die terugkerende vragen direct oppakt en leads doorzet.',
          }
    );
  }

  if (hasWeb) {
    solutions.push(
      isEn
        ? {
            expertise: 'web',
            title: 'Fast custom website or storefront',
            description:
              'We design and engineer a custom React/Next.js website or webshop (or Shopify/Mollie storefront) built for sub-second speed, SEO and direct conversions.',
          }
        : {
            expertise: 'web',
            title: 'Snelle maatwerk website of webshop',
            description:
              'We ontwerpen en bouwen een razendsnelle maatwerk website of webshop (React/Next.js of Shopify met Mollie) gericht op vindbaarheid en directe aanvragen.',
          }
    );
  }

  if (hasSoftware && !solutions.some((s) => s.expertise === 'software')) {
    solutions.push(
      isEn
        ? {
            expertise: 'software',
            title: 'Custom dashboard & system integrations',
            description:
              'We replace loose spreadsheets with one custom web app or portal connected via APIs to tools like HubSpot, Notion, Outlook or Exact Online.',
          }
        : {
            expertise: 'software',
            title: 'Maatwerk dashboard en koppelingen',
            description:
              'We vervangen losse spreadsheets door een eigen webapp of portaal, direct gekoppeld via APIs aan tools zoals HubSpot, Notion, Outlook of Exact Online.',
          }
    );
  }

  if (hasBrand) {
    solutions.push(
      isEn
        ? {
            expertise: 'branding',
            title: 'Sharp brand identity & design system',
            description:
              'We craft a distinctive logo, color palette and reusable design system so your brand looks unmistakable across web, socials and product.',
          }
        : {
            expertise: 'branding',
            title: 'Sterke huisstijl en design system',
            description:
              'We ontwerpen een herkenbaar logo, kleurenpalet en design system zodat je merk op website, socials en in je product direct professioneel staat.',
          }
    );
  }

  if (hasMarketing) {
    solutions.push(
      isEn
        ? {
            expertise: 'marketing',
            title: 'SEO, GEO & conversion pipeline',
            description:
              'We optimize your site for Google, Edge, Brave and AI search engines and connect lead tracking straight into your CRM or Discord/Slack.',
          }
        : {
            expertise: 'marketing',
            title: 'SEO, GEO en conversie-opvolging',
            description:
              'We optimaliseren je vindbaarheid in Google, Edge, Brave en AI-zoekmachines en koppelen aanvragen direct door naar je CRM of teamkanaal.',
          }
    );
  }

  // Ensure at least 2 concrete Rubix solutions
  if (solutions.length === 0) {
    solutions.push(
      isEn
        ? {
            expertise: kind === 'idea' ? 'web' : 'software',
            title: kind === 'idea' ? 'Custom MVP web app & brand' : 'Custom workflow automation',
            description:
              kind === 'idea'
                ? 'We turn your concept into a fast, working web platform with clean UX so you can launch and validate with real users quickly.'
                : 'We map out your manual bottlenecks and build custom software or API integrations (such as HubSpot, Exact Online or Mollie) to remove repetitive work.',
          }
        : {
            expertise: kind === 'idea' ? 'web' : 'software',
            title: kind === 'idea' ? 'Werkende eerste versie (MVP)' : 'Slimme procesautomatisering',
            description:
              kind === 'idea'
                ? 'We vertalen je idee naar een snelle, werkende webapp of website met strak ontwerp zodat je snel live kunt en direct gebruikers kunt testen.'
                : 'We brengen je handmatige knelpunten in kaart en bouwen maatwerk software of API-koppelingen (zoals Exact Online, HubSpot of Mollie) die tijd besparen.',
          }
    );
  }

  if (solutions.length === 1) {
    const hasAiAlready = solutions.some((s) => s.expertise === 'ai');
    solutions.push(
      hasAiAlready
        ? isEn
          ? {
              expertise: 'web',
              title: 'Conversion-focused web experience',
              description:
                'We pair your automation with a fast, clear website or client portal so visitors immediately understand your offer and take action.',
            }
          : {
              expertise: 'web',
              title: 'Conversiegerichte website of portaal',
              description:
                'We combineren de automatisering met een snelle, duidelijke website of klantportaal zodat bezoekers direct begrijpen wat je doet en contact opnemen.',
            }
        : isEn
          ? {
              expertise: 'ai',
              title: 'Practical AI agent layer',
              description:
                'We add a tailored AI assistant that handles intake, summarizes requests or connects directly with your existing tools.',
            }
          : {
              expertise: 'ai',
              title: 'Praktische AI-laag erop aansluiten',
              description:
                'We voegen een slimme AI-assistent toe die aanvragen voorbereidt, vragen beantwoordt of direct samenwerkt met je bestaande systemen.',
            }
    );
  }

  return {
    onTopic: true,
    summary: isEn
      ? kind === 'idea'
        ? 'You want to turn your new idea into a clean, working digital product without getting stuck in slow agency cycles.'
        : 'You want to remove manual bottlenecks and upgrade your digital setup with software, web and practical AI that actually fits your business.'
      : kind === 'idea'
        ? 'Je wilt je nieuwe idee snel en strak vertalen naar een werkend digitaal product zonder vast te lopen in trage trajecten.'
        : 'Je wilt handmatig werk weghalen en je bedrijf slimmer inrichten met maatwerk web, software en praktische AI die echt aansluit op je praktijk.',
    solutions: solutions.slice(0, 3),
    firstStep: isEn
      ? 'Let us jump on a quick phone call so we can map out your exact systems and outline the smartest first version together.'
      : 'Laten we kort telefonisch sparren, dan kijken we direct welke systemen je nu gebruikt en zetten we samen de slimste eerste stap uit.',
  };
}

async function callOpenAI({ prompt, apiKey }) {
  const res = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: 'gpt-4o-mini',
      temperature: 0.4,
      response_format: { type: 'json_object' },
      messages: [
        {
          role: 'system',
          content:
            'Always reply with valid JSON matching: {"on_topic": boolean, "summary": string, "solutions": [{"expertise": "branding"|"web"|"software"|"marketing"|"content"|"ai", "title": string, "description": string}], "first_step": string}.',
        },
        { role: 'user', content: prompt },
      ],
    }),
    signal: AbortSignal.timeout(15000),
  });
  if (!res.ok) throw new Error(`OpenAI ${res.status}`);
  const json = await res.json();
  const content = json?.choices?.[0]?.message?.content;
  return JSON.parse(content);
}

async function callGemini({ prompt, apiKey }) {
  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(apiKey)}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: `${prompt}\n\nRespond ONLY with valid JSON: {"on_topic": boolean, "summary": string, "solutions": [{"expertise": "branding"|"web"|"software"|"marketing"|"content"|"ai", "title": string, "description": string}], "first_step": string}.` }] }],
        generationConfig: { responseMimeType: 'application/json', temperature: 0.4 },
      }),
      signal: AbortSignal.timeout(15000),
    }
  );
  if (!res.ok) throw new Error(`Gemini ${res.status}`);
  const json = await res.json();
  const text = json?.candidates?.[0]?.content?.parts?.[0]?.text;
  return JSON.parse(text);
}

function normalizeModelOutput(data) {
  const solutions = (Array.isArray(data?.solutions) ? data.solutions : [])
    .filter((s) => KEYS.includes(s?.expertise) && s.title && s.description)
    .slice(0, 3)
    .map((s) => ({
      expertise: s.expertise,
      title: clean(s.title, 80),
      description: clean(s.description, 400),
    }));
  const summary = clean(data?.summary, 400);
  if (!summary) return null;
  return {
    onTopic: Boolean(data?.on_topic) && solutions.length > 0,
    summary,
    solutions,
    firstStep: clean(data?.first_step, 300),
  };
}

export async function runAnalyzeIdea({ text, kind = 'business', lang = 'nl' }, env = process.env) {
  const cleanText = String(text || '').trim().slice(0, 600);
  if (cleanText.length < 12) {
    return { ok: false, status: 400, error: 'Text too short' };
  }

  const prompt = buildPrompt({ text: cleanText, kind, lang });

  // 1. Prefer OpenAI if OPENAI_API_KEY is configured
  if (env.OPENAI_API_KEY) {
    try {
      const raw = await callOpenAI({ prompt, apiKey: env.OPENAI_API_KEY });
      const parsed = normalizeModelOutput(raw);
      if (parsed) return { ok: true, status: 200, data: parsed };
    } catch {
      // Fall through to Gemini or smart built-in analyzer
    }
  }

  // 2. Or Gemini if GEMINI_API_KEY is configured
  if (env.GEMINI_API_KEY) {
    try {
      const raw = await callGemini({ prompt, apiKey: env.GEMINI_API_KEY });
      const parsed = normalizeModelOutput(raw);
      if (parsed) return { ok: true, status: 200, data: parsed };
    } catch {
      // Fall through to built-in analyzer
    }
  }

  // 3. Built-in Rubix Strategist fallback (100% uptime, zero Base44 dependency)
  return {
    ok: true,
    status: 200,
    data: buildRuleBasedAnalysis({ text: cleanText, kind, lang }),
  };
}

/** Vercel Serverless Function handler for POST /api/analyze-idea */
export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body || {};
    const result = await runAnalyzeIdea(body, process.env);
    if (!result.ok) {
      res.status(result.status || 400).json({ error: result.error });
      return;
    }
    res.status(200).json(result.data);
  } catch (err) {
    res.status(500).json({ error: err?.message || 'Unexpected error' });
  }
}
