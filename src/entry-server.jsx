import React from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server';
import { AppShell } from '@/App.jsx';
import { SERVICE_PAGES } from '@/lib/site';
import { PROJECTS } from '@/lib/work';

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

export function render(url) {
  return renderToString(
    <StaticRouter location={url}>
      <AppShell />
    </StaticRouter>
  );
}
