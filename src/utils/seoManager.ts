import { HOME_SEO_CONFIG, SeoConversionPage, SeoFaqItem } from '../data/seoConversions';

function setMetaTag(selector: string, createAttrs: Record<string, string>, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement('meta');
    for (const [k, v] of Object.entries(createAttrs)) {
      el.setAttribute(k, v);
    }
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function setCanonicalLink(href: string) {
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

function setJsonLd(payload: object) {
  const scriptId = 'clearunit-jsonld';
  let script = document.getElementById(scriptId) as HTMLScriptElement | null;
  if (!script) {
    script = document.createElement('script');
    script.id = scriptId;
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(payload);
}

export function syncHeadSeo(seoPage: SeoConversionPage | null) {
  const title = seoPage ? seoPage.metaTitle : HOME_SEO_CONFIG.metaTitle;
  const description = seoPage ? seoPage.metaDescription : HOME_SEO_CONFIG.metaDescription;
  const faqs: SeoFaqItem[] = seoPage ? seoPage.faqs : HOME_SEO_CONFIG.faqs;

  const origin = typeof window !== 'undefined' ? window.location.origin : 'https://clearunit.app';
  const pathname = seoPage ? `/convert/${seoPage.slug}` : '/';
  const canonicalUrl = `${origin}${pathname}`;

  document.title = title;

  setMetaTag('meta[name="description"]', { name: 'description' }, description);
  setMetaTag('meta[property="og:title"]', { property: 'og:title' }, title);
  setMetaTag('meta[property="og:description"]', { property: 'og:description' }, description);
  setMetaTag('meta[property="og:url"]', { property: 'og:url' }, canonicalUrl);
  setMetaTag('meta[name="twitter:title"]', { name: 'twitter:title' }, title);
  setMetaTag('meta[name="twitter:description"]', { name: 'twitter:description' }, description);

  setCanonicalLink(canonicalUrl);

  const schemaGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebApplication',
        name: seoPage ? `${seoPage.h1} — ClearUnit` : 'ClearUnit — Precision Unit Converter',
        url: canonicalUrl,
        applicationCategory: 'UtilitiesApplication',
        operatingSystem: 'All',
        description,
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
        },
      },
      {
        '@type': 'FAQPage',
        mainEntity: faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      },
    ],
  };

  setJsonLd(schemaGraph);
}
