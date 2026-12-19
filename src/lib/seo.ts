import { SITE_CONFIG, type Locale } from '../data/siteConfig';

export interface BreadcrumbSchemaItem {
  name: string;
  url: string;
}

export interface SeoPayload {
  locale: Locale;
  title: string;
  description: string;
  canonicalPath: string;
  alternatePaths: { pt: string; en: string };
  ogImage?: string;
  ogImageAlt?: string;
  breadcrumbs?: BreadcrumbSchemaItem[];
  imageObjects?: Array<{ url: string; caption: string }>;
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string): void {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLink(rel: string, href: string, hreflang?: string): void {
  const selector = hreflang
    ? `link[rel="${rel}"][hreflang="${hreflang}"]`
    : `link[rel="${rel}"]:not([hreflang])`;
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    if (hreflang) el.setAttribute('hreflang', hreflang);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export function applySeo(payload: SeoPayload): void {
  const {
    locale,
    title,
    description,
    canonicalPath,
    alternatePaths,
    ogImage = '/assets/brand/og-image.jpg',
    ogImageAlt = 'Hotel Executivo, Restinga, Lobito, Angola',
    breadcrumbs = [],
    imageObjects = [],
  } = payload;

  const base = SITE_CONFIG.siteUrl;
  const canonicalUrl = `${base}${canonicalPath}`;
  const fullOgImage = ogImage.startsWith('http') ? ogImage : `${base}${ogImage}`;

  document.documentElement.lang = locale === 'pt' ? 'pt-AO' : 'en';
  document.title = title;

  upsertMeta('name', 'description', description);
  upsertMeta('property', 'og:type', 'website');
  upsertMeta('property', 'og:site_name', SITE_CONFIG.brandName);
  upsertMeta('property', 'og:locale', locale === 'pt' ? 'pt_AO' : 'en_GB');
  upsertMeta('property', 'og:locale:alternate', locale === 'pt' ? 'en_GB' : 'pt_AO');
  upsertMeta('property', 'og:title', title);
  upsertMeta('property', 'og:description', description);
  upsertMeta('property', 'og:url', canonicalUrl);
  upsertMeta('property', 'og:image', fullOgImage);
  upsertMeta('property', 'og:image:alt', ogImageAlt);

  upsertMeta('name', 'twitter:card', 'summary_large_image');
  upsertMeta('name', 'twitter:title', title);
  upsertMeta('name', 'twitter:description', description);
  upsertMeta('name', 'twitter:image', fullOgImage);

  upsertLink('canonical', canonicalUrl);
  upsertLink('alternate', `${base}${alternatePaths.pt}`, 'pt');
  upsertLink('alternate', `${base}${alternatePaths.en}`, 'en');
  upsertLink('alternate', `${base}${alternatePaths.pt}`, 'x-default');

  const graph: Array<Record<string, unknown>> = [
    {
      '@type': 'Hotel',
      '@id': `${base}/#hotel`,
      name: SITE_CONFIG.brandName,
      description:
        locale === 'pt'
          ? 'Hotel de 3 estrelas na Restinga, Lobito, província de Benguela, Angola, próximo da praia e da Baía do Lobito.'
          : 'Three-star hotel located in Restinga, Lobito, Benguela Province, Angola, near the beach and Lobito Bay.',
      url: `${base}/${locale}/`,
      telephone: SITE_CONFIG.primaryContacts.telephone,
      email: SITE_CONFIG.primaryContacts.email,
      image: fullOgImage,
      starRating: {
        '@type': 'Rating',
        ratingValue: '3',
      },
      address: {
        '@type': 'PostalAddress',
        streetAddress: `${SITE_CONFIG.address.street}, ${SITE_CONFIG.address.neighborhood}`,
        addressLocality: SITE_CONFIG.address.city,
        addressRegion: SITE_CONFIG.address.region,
        addressCountry: SITE_CONFIG.address.countryCode,
      },
      contactPoint: {
        '@type': 'ContactPoint',
        telephone: SITE_CONFIG.primaryContacts.telephone,
        email: SITE_CONFIG.primaryContacts.email,
        contactType: 'reservations',
        availableLanguage: ['Portuguese', 'English'],
      },
    },
    {
      '@type': 'Organization',
      '@id': `${base}/#organization`,
      name: SITE_CONFIG.brandName,
      url: base,
      logo: `${base}/assets/brand/he-crest-gold.svg`,
      email: SITE_CONFIG.primaryContacts.email,
      telephone: SITE_CONFIG.primaryContacts.telephone,
      address: {
        '@type': 'PostalAddress',
        streetAddress: `${SITE_CONFIG.address.street}, ${SITE_CONFIG.address.neighborhood}`,
        addressLocality: SITE_CONFIG.address.city,
        addressRegion: SITE_CONFIG.address.region,
        addressCountry: SITE_CONFIG.address.countryCode,
      },
    },
  ];

  if (breadcrumbs.length > 0) {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: breadcrumbs.map((crumb, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: crumb.name,
        item: `${base}${crumb.url}`,
      })),
    });
  }

  for (const img of imageObjects) {
    graph.push({
      '@type': 'ImageObject',
      contentUrl: img.url.startsWith('http') ? img.url : `${base}${img.url}`,
      caption: img.caption,
    });
  }

  let scriptEl = document.getElementById('schema-jsonld') as HTMLScriptElement | null;
  if (!scriptEl) {
    scriptEl = document.createElement('script');
    scriptEl.id = 'schema-jsonld';
    scriptEl.type = 'application/ld+json';
    document.head.appendChild(scriptEl);
  }
  scriptEl.textContent = JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': graph,
  });
}
