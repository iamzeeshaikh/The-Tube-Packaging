/*
 * The article template.
 *
 * Articles carry the same components as the resource pages -- direct answer,
 * question H2s, tables, decision tables, diagrams, limitations, dates, sources,
 * related products, FAQs and schema -- so a reader who arrives on an article
 * from search meets the same shape as a reader who arrives on a pillar page.
 *
 * They differ in two ways: the schema type is BlogPosting rather than Article,
 * and they appear in the guides archive alongside the posts migrated from
 * WordPress.
 */
import { renderResource, SITE } from './resource-page.js';

export { renderResource };

export function blogSchema(copy) {
  const url = SITE + copy.route;
  const data = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    '@id': url + '#article',
    headline: copy.h1,
    description: copy.description,
    inLanguage: 'en-US',
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    datePublished: copy.published,
    dateModified: copy.updated,
    author: { '@type': 'Organization', name: 'The Tube Packaging', url: SITE + '/' },
    publisher: { '@type': 'Organization', name: 'The Tube Packaging', url: SITE + '/' },
    articleSection: copy.section,
    about: copy.about,
    speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.ttp-res__answer'] },
  };
  if (copy.reviewer) data.reviewedBy = { '@type': 'Person', name: copy.reviewer };
  if (copy.citations) data.citation = copy.citations.map((c) => c.url);
  if (copy.image) data.image = copy.image;
  return `<script type="application/ld+json">${JSON.stringify(data)}</script>`;
}

// The class on the element that wraps the article's own copy (intro, sections,
// FAQs) and nothing else. The blog automation's checker reads the post through it.
export const PROSE_CLASS = 'ttp-post__body';

// contentPage() borrows the /about-us/ head, which has no og:image and carries
// that page's modified date. Give the article its own image and dates, so the
// share card shows the post and the sitemap's lastmod is the post's.
export function blogHead(head, copy) {
  const iso = (d) => d + 'T00:00:00+00:00';
  let out = head.replace(/<meta property="article:modified_time"[^>]*>/,
    `<meta property="article:published_time" content="${iso(copy.published)}" />\n`
    + `<meta property="article:modified_time" content="${iso(copy.updated || copy.published)}" />`);
  if (copy.image) {
    out = out
      .replace(/(<meta property="og:site_name"[^>]*>)/, `$1\n<meta property="og:image" content="${copy.image}" />`)
      .replace(/(<meta name="twitter:card"[^>]*>)/, `$1\n<meta name="twitter:image" content="${copy.image}" />`);
  }
  return out;
}
