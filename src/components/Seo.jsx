import { useEffect } from 'react';
import { useI18n } from '@/lib/i18n';

export const SITE_URL = 'https://rubixstudios.nl';

function setMeta(selector, attr, value) {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement('meta');
    const [, key, name] = selector.match(/\[(\w+)="([^"]+)"\]/) || [];
    if (!key) return;
    el.setAttribute(key, name);
    document.head.appendChild(el);
  }
  el.setAttribute(attr, value);
}

function setLink(rel, href) {
  let el = document.head.querySelector(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

/**
 * Per-page title, description and canonical URL. The crawlable defaults live in
 * index.html; this keeps them correct per route and per language.
 */
export default function Seo({ titleKey, title, description, path = '/' }) {
  const { lang, t } = useI18n();
  const fallback = (titleKey && t.seo[titleKey]) || t.seo.home;
  const pageTitle = title || fallback.title;
  const pageDesc = description || fallback.description;
  const url = `${SITE_URL}${path === '/' ? '/' : path}`;

  useEffect(() => {
    document.title = pageTitle;
    setMeta('meta[name="description"]', 'content', pageDesc);
    setMeta('meta[property="og:title"]', 'content', pageTitle);
    setMeta('meta[property="og:description"]', 'content', pageDesc);
    setMeta('meta[property="og:url"]', 'content', url);
    setMeta('meta[property="og:locale"]', 'content', lang === 'nl' ? 'nl_NL' : 'en_US');
    setMeta('meta[property="og:locale:alternate"]', 'content', lang === 'nl' ? 'en_US' : 'nl_NL');
    setMeta('meta[name="twitter:title"]', 'content', pageTitle);
    setMeta('meta[name="twitter:description"]', 'content', pageDesc);
    setLink('canonical', url);
  }, [pageTitle, pageDesc, url, lang]);

  return null;
}
