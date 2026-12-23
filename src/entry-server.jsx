import React from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server';
import { AppShell } from '@/App.jsx';
import { nl } from '@/lib/locales/nl';
import { SERVICE_PAGES } from '@/lib/site';
import { PROJECTS, pick } from '@/lib/work';

const SITE_URL = 'https://rubixstudios.nl';
const DEFAULT_IMAGE =
  'https://media.base44.com/images/public/user_6a2439d3aa2a9c1a7ebf3010/9b881a731_IMG_9422.jpeg';

export const PRERENDER_ROUTES = [
  '/',
  '/over-ons',
  '/work',
  '/analyse',
  '/algemene-voorwaarden',
  '/privacybeleid',
  ...SERVICE_PAGES.map((s) => `/diensten/${s.slug}`),
  ...PROJECTS.map((p) => `/werk/${p.key}`),
];

function buildBreadcrumb(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

/**
 * Returns exact per-route SEO metadata, OpenGraph image, sitemap priority,
 * and route-specific JSON-LD so Google, Bing/Edge, Brave and AI crawlers
 * see rich, unique metadata in the static pre-rendered HTML without JS.
 */
export function getRouteMeta(route) {
  const canonical = `${SITE_URL}${route === '/' ? '/' : route}`;

  if (route === '/') {
    return {
      title: nl.seo.home.title,
      description: nl.seo.home.description,
      canonical,
      ogImage: DEFAULT_IMAGE,
      priority: '1.0',
      changefreq: 'weekly',
      jsonLd: [],
    };
  }

  if (route === '/over-ons') {
    return {
      title: nl.seo.about.title,
      description: nl.seo.about.description,
      canonical,
      ogImage: DEFAULT_IMAGE,
      priority: '0.9',
      changefreq: 'monthly',
      jsonLd: [
        buildBreadcrumb([
          { name: 'Home', url: `${SITE_URL}/` },
          { name: 'Over ons', url: canonical },
        ]),
      ],
    };
  }

  if (route === '/work') {
    return {
      title: nl.seo.work.title,
      description: nl.seo.work.description,
      canonical,
      ogImage: DEFAULT_IMAGE,
      priority: '0.9',
      changefreq: 'weekly',
      jsonLd: [
        buildBreadcrumb([
          { name: 'Home', url: `${SITE_URL}/` },
          { name: 'Al het werk', url: canonical },
        ]),
      ],
    };
  }

  if (route === '/analyse') {
    return {
      title: 'AI Idee-Analyse | Rubix Studios',
      description:
        'Test jouw idee of bedrijfsproces met de gratis AI-analyzer van Rubix Studios en zie direct hoe we dit kunnen bouwen of automatiseren.',
      canonical,
      ogImage: DEFAULT_IMAGE,
      priority: '0.8',
      changefreq: 'monthly',
      jsonLd: [
        buildBreadcrumb([
          { name: 'Home', url: `${SITE_URL}/` },
          { name: 'AI-Analyse', url: canonical },
        ]),
      ],
    };
  }

  if (route === '/algemene-voorwaarden') {
    return {
      title: nl.seo.terms.title,
      description: nl.seo.terms.description,
      canonical,
      ogImage: DEFAULT_IMAGE,
      priority: '0.3',
      changefreq: 'yearly',
      jsonLd: [],
    };
  }

  if (route === '/privacybeleid') {
    return {
      title: nl.seo.privacy.title,
      description: nl.seo.privacy.description,
      canonical,
      ogImage: DEFAULT_IMAGE,
      priority: '0.3',
      changefreq: 'yearly',
      jsonLd: [],
    };
  }

  if (route.startsWith('/diensten/')) {
    const slug = route.replace('/diensten/', '');
    const page = SERVICE_PAGES.find((s) => s.slug === slug);
    const copy = nl.servicePages?.[slug];
    const name = copy?.seoTitle || copy?.title || `${slug} | Rubix Studios`;
    const desc = copy?.seoDesc || copy?.lead || nl.seo.home.description;
    return {
      title: name.includes('Rubix Studios') ? name : `${name} | Rubix Studios`,
      description: desc,
      canonical,
      ogImage: DEFAULT_IMAGE,
      priority: '0.9',
      changefreq: 'monthly',
      jsonLd: [
        buildBreadcrumb([
          { name: 'Home', url: `${SITE_URL}/` },
          { name: 'Diensten', url: `${SITE_URL}/#diensten` },
          { name: copy?.title || slug, url: canonical },
        ]),
        {
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: copy?.title || slug,
          description: desc,
          url: canonical,
          provider: {
            '@type': 'Organization',
            '@id': `${SITE_URL}/#organization`,
            name: 'Rubix Studios',
          },
          areaServed: 'Netherlands',
          serviceType: page?.contactKey || slug,
        },
      ],
    };
  }

  if (route.startsWith('/werk/')) {
    const slug = route.replace('/werk/', '');
    const project = PROJECTS.find((p) => p.key === slug);
    if (project) {
      const title = pick(project.title, 'nl');
      const summary = pick(project.summary, 'nl');
      const tag = pick(project.tag, 'nl');
      const ogImage = project.images?.[0]?.src
        ? `${SITE_URL}${project.images[0].src}`
        : DEFAULT_IMAGE;
      return {
        title: `${title} (${tag}) | Rubix Studios`,
        description: summary,
        canonical,
        ogImage,
        priority: '0.8',
        changefreq: 'monthly',
        jsonLd: [
          buildBreadcrumb([
            { name: 'Home', url: `${SITE_URL}/` },
            { name: 'Al het werk', url: `${SITE_URL}/work` },
            { name: title, url: canonical },
          ]),
          {
            '@context': 'https://schema.org',
            '@type': 'CreativeWork',
            name: title,
            description: summary,
            url: canonical,
            image: ogImage,
            creator: {
              '@type': 'Organization',
              '@id': `${SITE_URL}/#organization`,
              name: 'Rubix Studios',
            },
            keywords: (project.stack || []).join(', '),
          },
        ],
      };
    }
  }

  return {
    title: nl.seo.home.title,
    description: nl.seo.home.description,
    canonical,
    ogImage: DEFAULT_IMAGE,
    priority: '0.5',
    changefreq: 'monthly',
    jsonLd: [],
  };
}

export function render(url) {
  return renderToString(
    <StaticRouter location={url}>
      <AppShell />
    </StaticRouter>
  );
}
