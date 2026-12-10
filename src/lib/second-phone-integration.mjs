/*
 * Second phone number, shown beside the existing one (owner, 2026-12-09).
 *
 * (980) 460-5994 rings in the company CRM. It is ADDED next to (503) 358-0443
 * in the visible contact spots only: the header contact bar, the mobile
 * off-canvas menu, the home page call-us blocks, the category "Or reach us
 * directly" line, and the contact and about pages. The old number stays
 * everywhere it was.
 *
 * Deliberately untouched: schema.org `telephone`, the Merchant feed, the
 * Joinchat (WhatsApp) settings, meta descriptions and the hero call button.
 *
 * Pages in FROZEN (policy pages are set up for Merchant Center; checkout) get
 * only the rules marked `frozenOk`. Owner-approved exception, 2026-12-10: the
 * header contact bar on every one of them, and on the four policy pages the
 * number is added beside the old one where the policy text itself writes it.
 * Nothing else on those pages changes, and checkout content stays as it is.
 *
 * Done on the finished HTML because region() in chrome.js patches the header
 * and off-canvas by tag index; inserting markup in chrome.json would shift
 * every index in each page's chromeDiff. Each rule states how many times it
 * must match per page, and the build fails if the markup it expects moves.
 */
import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const NEW_TEL = 'tel:+19804605994';
const NEW_TEXT = '(980) 460-5994';
// inline mentions keep the new number on one line on phones
const NOWRAP = ' style="white-space:nowrap"';
const OLD_LINK = '<a href="tel:+15033580443">(503) 358-0443</a>';

const POLICY = ['privacy-policy/', 'refund_returns/', 'shipping-policy/', 'terms-conditions/'];
const FROZEN = new Set([
  'privacy-policy/',
  'refund_returns/',
  'shipping-policy/',
  'terms-conditions/',
  'checkout/',
  'checkout/order-received/',
]);

// [pattern, replacement, expected matches]; `pages` limits a rule to routes
const RULES = [
  {
    name: 'header + off-canvas contact bar',
    pages: 'all',
    re: /(<span class="contact-text">\s*<a class="contact-link" href="tel:\+15033580443">\(503\) 358-0443<\/a>)/g,
    to: `$1 <span class="ttp-phone2">or <a class="contact-link" href="${NEW_TEL}">${NEW_TEXT}</a></span>`,
    count: 2,
    frozenOk: true,
  },
  {
    name: 'policy text: Phone line',
    pages: POLICY,
    re: /(Phone:(?:<\/strong>)? ?<a (class="contact-link" )?href="tel:\+15033580443">\(503\) 358-0443<\/a>)/g,
    to: (m, link, cls) => `${link} or <a ${cls || ''}href="${NEW_TEL}"${NOWRAP}>${NEW_TEXT}</a>`,
    count: 1,
    frozenOk: true,
  },
  {
    name: 'home: quote panel call item',
    pages: [''],
    re: /(<a class="tp-quote__contactItem" href="tel:\+15033580443">)([\s\S]*?)<small>Call us<\/small>\(503\) 358-0443<\/span>(\s*<\/a>)/g,
    to: (m, open, inner, close) =>
      m + `\n          <a class="tp-quote__contactItem" href="${NEW_TEL}">${inner}<small>Or call</small>${NEW_TEXT}</span>${close}`,
    count: 1,
  },
  {
    name: 'home: trust CTA',
    pages: [''],
    re: /<span>Call <a href="tel:\+15033580443">\(503\) 358-0443<\/a> or email /g,
    to: `<span>Call ${OLD_LINK} or <a href="${NEW_TEL}"${NOWRAP}>${NEW_TEXT}</a>, or email `,
    count: 1,
  },
  {
    name: 'home: FAQ CTA',
    pages: [''],
    re: /<span>Call \(503\) 358-0443 or email /g,
    to: `<span>Call (503) 358-0443 or <a href="${NEW_TEL}"${NOWRAP}>${NEW_TEXT}</a>, or email `,
    count: 1,
  },
  {
    name: 'home: closing paragraph',
    pages: [''],
    re: /(by phone call at <a class="contact-link" href="tel:\+15033580443">\(503\) 358-0443<\/a>) or by email/g,
    to: `$1 or <a class="contact-link" href="${NEW_TEL}"${NOWRAP}>${NEW_TEXT}</a>, or by email`,
    count: 1,
  },
  {
    name: 'category: reach us directly',
    pages: ['shop/', 'product-category/custom-cardboard-tubes/', 'product-category/custom-paper-tubes/',
      'product-category/custom-plastic-tubes/', 'product-category/mailing-tubes/', 'product-category/specialty-tubes/'],
    re: /(<div class="ttp-cat__quoteDirect">\s*<span>Or reach us directly<\/span>\s*<a href="tel:\+15033580443">\(503\) 358-0443<\/a>)/g,
    to: `$1\n<a href="${NEW_TEL}">${NEW_TEXT}</a>`,
    count: 1,
  },
  {
    name: 'contact + about + policy: Get In touch icon list',
    pages: ['contact-us/', 'about-us/', 'privacy-policy/', 'refund_returns/', 'terms-conditions/'],
    re: /(<li class="elementor-icon-list-item">\s*<a href="tel:\+15033580443">\s*<span class="elementor-icon-list-text">\(503\) 358-0443<\/span>\s*<\/a>\s*<\/li>)/g,
    to: (m) => m + '\n\t\t\t\t\t\t\t\t' + m.replace('tel:+15033580443', NEW_TEL).replace('(503) 358-0443', NEW_TEXT),
    count: 1,
    frozenOk: true,
  },
  {
    name: 'contact: business information',
    pages: ['contact-us/'],
    re: /<strong>Phone:\(503\) 358-0443<\/strong>/g,
    to: `<strong>Phone:(503) 358-0443</strong> or <a href="${NEW_TEL}"${NOWRAP}><strong>${NEW_TEXT}</strong></a>`,
    count: 1,
  },
  {
    name: 'about: business details',
    pages: ['about-us/'],
    re: /<strong>Phone:<\/strong> \(503\) 358-0443<\/p>/g,
    to: `<strong>Phone:</strong> (503) 358-0443 or <a href="${NEW_TEL}"${NOWRAP}>${NEW_TEXT}</a></p>`,
    count: 1,
  },
  {
    name: 'about: contact list',
    pages: ['about-us/'],
    re: /<strong>Phone: <a href="tel:\+15033580443">\(503\) 358-0443<\/a><\/strong>/g,
    to: `<strong>Phone: ${OLD_LINK} or <a href="${NEW_TEL}"${NOWRAP}>${NEW_TEXT}</a></strong>`,
    count: 1,
  },
];

function walk(dir, out = []) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p, out);
    else if (name === 'index.html') out.push(p);
  }
  return out;
}

export function secondPhone() {
  return {
    name: 'ttp-second-phone',
    hooks: {
      'astro:build:done': ({ dir, logger }) => {
        const dist = fileURLToPath(dir);
        const errors = [];
        let pages = 0;
        for (const file of walk(dist)) {
          const route = relative(dist, file).split(sep).join('/').replace(/index\.html$/, '');
          if (route.startsWith('wp-')) continue;
          const frozen = FROZEN.has(route);
          let html = readFileSync(file, 'utf8');
          // only the site's own page template carries the contact bar
          if (!html.includes('<span class="contact-text">')) continue;
          for (const rule of RULES) {
            if (rule.pages !== 'all' && !rule.pages.includes(route)) continue;
            if (frozen && !rule.frozenOk) continue;
            let n = 0;
            html = html.replace(rule.re, (...a) => {
              n++;
              return typeof rule.to === 'function' ? rule.to(...a) : a[0].replace(rule.re, rule.to);
            });
            rule.re.lastIndex = 0;
            if (n !== rule.count) errors.push(`/${route}: "${rule.name}" matched ${n}, expected ${rule.count}`);
          }
          writeFileSync(file, html);
          pages++;
        }
        if (errors.length) throw new Error('second phone number:\n' + errors.join('\n'));
        logger.info(`second phone number added on ${pages} pages`);
      },
    },
  };
}
