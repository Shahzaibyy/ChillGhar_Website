import { useEffect } from 'react';
import { getSiteUrl, SITE } from '../lib/site';

function setMeta(attr, key, content) {
  let tag = document.querySelector(`meta[${attr}="${key}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attr, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

function setLink(rel, href) {
  let tag = document.querySelector(`link[rel="${rel}"]`);
  if (!tag) {
    tag = document.createElement('link');
    tag.setAttribute('rel', rel);
    document.head.appendChild(tag);
  }
  tag.setAttribute('href', href);
}

/**
 * Updates document title, meta description, robots directive, canonical link,
 * and Open Graph / Twitter metadata for the active route.
 */
export function usePageMeta(title, description, { noindex = false, path } = {}) {
  useEffect(() => {
    const fullTitle = title
      ? `${title} | ${SITE.name}`
      : `${SITE.name} | Trusted home services, delivered by women pros`;
    const metaDesc = description || SITE.description;
    const siteUrl = getSiteUrl();
    const pathname = path ?? (typeof window !== 'undefined' ? window.location.pathname : '/');
    const canonicalUrl = siteUrl ? `${siteUrl}${pathname === '/' ? '/' : pathname}` : '';

    document.title = fullTitle;
    setMeta('name', 'description', metaDesc);
    setMeta('name', 'robots', noindex ? 'noindex, nofollow' : 'index, follow');

    setMeta('property', 'og:title', fullTitle);
    setMeta('property', 'og:description', metaDesc);
    setMeta('name', 'twitter:title', fullTitle);
    setMeta('name', 'twitter:description', metaDesc);

    if (canonicalUrl) {
      setLink('canonical', canonicalUrl);
      setMeta('property', 'og:url', canonicalUrl);
    }
  }, [title, description, noindex, path]);
}
