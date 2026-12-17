/*
 * Policy pages: keep their own phone lines exactly as they have been live
 * since 2026-12-10.
 *
 * The site's one phone number is (980) 460-5994 (owner, 2026-12-17). It is
 * written straight into src/data (header, footer, page content), so nothing is
 * added at build time on ordinary pages any more.
 *
 * The four policy pages are frozen for Merchant Center. Their captured text
 * still reads (503) 358-0443, and since 2026-12-10 (owner-approved) the new
 * number is printed beside it in the policy text's "Phone:" line and in the
 * "Get In touch" list. This step reproduces only that, so the policy body
 * stays byte-for-byte what it was. Nothing else on any page is touched.
 *
 * Done on the finished HTML, like the other integrations. Each rule states how
 * many times it must match per page, and the build fails if the markup moves.
 */
import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const NEW_TEL = 'tel:+19804605994';
const NEW_TEXT = '(980) 460-5994';
// inline mentions keep the new number on one line on phones
const NOWRAP = ' style="white-space:nowrap"';

const POLICY = ['privacy-policy/', 'refund_returns/', 'shipping-policy/', 'terms-conditions/'];
// [pattern, replacement, expected matches]; `pages` limits a rule to routes
const RULES = [
  {
    name: 'policy text: Phone line',
    pages: POLICY,
    re: /(Phone:(?:<\/strong>)? ?<a (class="contact-link" )?href="tel:\+15033580443">\(503\) 358-0443<\/a>)/g,
    to: (m, link, cls) => `${link} or <a ${cls || ''}href="${NEW_TEL}"${NOWRAP}>${NEW_TEXT}</a>`,
    count: 1,
  },
  {
    name: 'policy: Get In touch icon list',
    pages: ['privacy-policy/', 'refund_returns/', 'terms-conditions/'],
    re: /(<li class="elementor-icon-list-item">\s*<a href="tel:\+15033580443">\s*<span class="elementor-icon-list-text">\(503\) 358-0443<\/span>\s*<\/a>\s*<\/li>)/g,
    to: (m) => m + '\n\t\t\t\t\t\t\t\t' + m.replace('tel:+15033580443', NEW_TEL).replace('(503) 358-0443', NEW_TEXT),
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

export function policyPhone() {
  return {
    name: 'ttp-policy-phone',
    hooks: {
      'astro:build:done': ({ dir, logger }) => {
        const dist = fileURLToPath(dir);
        const errors = [];
        let pages = 0;
        for (const file of walk(dist)) {
          const route = relative(dist, file).split(sep).join('/').replace(/index\.html$/, '');
          if (route.startsWith('wp-')) continue;
          let html = readFileSync(file, 'utf8');
          if (!POLICY.includes(route)) continue;
          for (const rule of RULES) {
            if (!rule.pages.includes(route)) continue;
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
        if (errors.length) throw new Error('policy phone lines:\n' + errors.join('\n'));
        logger.info(`policy phone lines kept on ${pages} pages`);
      },
    },
  };
}
