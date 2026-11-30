import { useEffect } from 'react';
import { SITE_CONFIG } from '@/lib/seo';

function upsertHeadTag(tagName, attrName, attrValue, targetAttr, targetValue) {
  if (typeof document === 'undefined' || !document.head) return;
  let el = document.head.querySelector(`${tagName}[${attrName}="${attrValue}"]`);
  if (!el) {
    el = document.createElement(tagName);
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute(targetAttr, targetValue);
}

/**
 * Updates per-route document title, meta description, canonical URL, Open Graph /
 * Twitter cards, and JSON-LD structured data scripts.
 */
export function SeoHead({
  title,
  description = SITE_CONFIG.description,
  path = '/',
  image = '/og-image.svg',
  type = 'website',
  jsonLd = null,
  noindex = false,
}) {
  const canonicalUrl = `${SITE_CONFIG.url}${path}`;
  const imageUrl = `${SITE_CONFIG.url}${image}`;
  const serializedJsonLd = jsonLd ? JSON.stringify(jsonLd) : '';

  useEffect(() => {
    if (typeof document === 'undefined') return;
    document.title = title;

    upsertHeadTag('meta', 'name', 'description', 'content', description);
    upsertHeadTag('meta', 'name', 'robots', 'content', noindex ? 'noindex, nofollow' : 'index, follow');
    upsertHeadTag('link', 'rel', 'canonical', 'href', canonicalUrl);

    upsertHeadTag('meta', 'property', 'og:title', 'content', title);
    upsertHeadTag('meta', 'property', 'og:description', 'content', description);
    upsertHeadTag('meta', 'property', 'og:type', 'content', type);
    upsertHeadTag('meta', 'property', 'og:url', 'content', canonicalUrl);
    upsertHeadTag('meta', 'property', 'og:image', 'content', imageUrl);

    upsertHeadTag('meta', 'name', 'twitter:card', 'content', 'summary_large_image');
    upsertHeadTag('meta', 'name', 'twitter:title', 'content', title);
    upsertHeadTag('meta', 'name', 'twitter:description', 'content', description);
    upsertHeadTag('meta', 'name', 'twitter:image', 'content', imageUrl);

    document.head
      .querySelectorAll('script[type="application/ld+json"][data-aagomon-seo="true"]')
      .forEach((node) => node.remove());

    if (serializedJsonLd) {
      const parsed = JSON.parse(serializedJsonLd);
      const blocks = Array.isArray(parsed) ? parsed : [parsed];
      blocks.forEach((block) => {
        const script = document.createElement('script');
        script.type = 'application/ld+json';
        script.dataset.aagomonSeo = 'true';
        script.textContent = JSON.stringify(block);
        document.head.appendChild(script);
      });
    }
  }, [title, description, canonicalUrl, imageUrl, type, serializedJsonLd, noindex]);

  return null;
}
