#!/usr/bin/env python3
"""30 December 2026 search recovery pass. Search copy only.

Google clicks fell 1,043 -> 780 -> 611 over three 28-day periods. Most of the
loss sits in free product listings and in the November core update, neither
of which this script can touch. It makes the page-level fixes the Search
Console data supports, and nothing else.

1. /product/cardboard-paper-tubes/ -- title and meta description go back to
   the wording used before 11 December.
   Per day, 24 Nov - 10 Dec against 17 - 20 Dec (before the holiday week):
   page impressions 228 -> 64 (the site as a whole 4,416 -> 3,190),
   "paper tubes" 12.1 a day at position 8.0 -> 0 (the page stopped showing
   for it on 16 Dec), "cardboard tubes for crafts" 12.0 at 12.1 -> 1.5 at
   15.5, the very query the new title was written for. The crafts section
   and FAQs added on 16 December stay; only the four head tags are reverted.

2. Four product titles tidied without changing their leading keyword:
   a stray full stop after the brand on paper-towel-tubes and
   white-paper-tubes, and "X - The Tube Packaging" on deodorant-paper-tubes
   and empty-lotion-tubes brought to the site pattern
   "X Wholesale | The Tube Packaging". og:title follows.

3. /product/poster-mailing-tubes/ -- the title says "Poster Tubes" but the
   body used "poster tube(s)" once and "poster shipping tubes" never, while
   those queries bring most of the page's impressions ("poster tube" 2,590,
   "poster shipping tubes" 1,392, "poster tubes" 1,346 over four 28-day
   periods, positions 6 to 11). Adds one section with tube sizes per poster
   format (same figures as the kraft mailing tubes page and the size guide),
   one link to the poster packing guide, and three FAQs in the existing FAQ
   tab. Nothing is removed; title and meta stay as they are.

4. /product/large-cardboard-tubes/ -- "cardboard cylinder(s)" brings about
   1,400 impressions at positions 4 to 10 and the body never used the word.
   One FAQ added to the existing FAQ tab.

Product JSON-LD, prices, reviews, the Merchant feed and the policy pages are
not touched. Idempotent: every edit checks for its own marker first.
Usage: python3 scripts/dec-2026-search-recovery-pass.py [--check]
"""
import json
import pathlib
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
PAGES = ROOT / "src" / "data" / "pages.json"
SITE = "https://thetubepackaging.com"
BRAND = "The Tube Packaging"
MOQ = "<h3>What is the minimum order quantity?</h3>"


def head_swaps(title_old, title_new, desc_old=None, desc_new=None):
    swaps = [
        (f"<title>{title_old}</title>", f"<title>{title_new}</title>"),
        (f'<meta property="og:title" content="{title_old}" />', f'<meta property="og:title" content="{title_new}" />'),
    ]
    if desc_old:
        swaps += [
            (f'<meta name="description" content="{desc_old}" />', f'<meta name="description" content="{desc_new}" />'),
            (f'<meta property="og:description" content="{desc_old}" />', f'<meta property="og:description" content="{desc_new}" />'),
        ]
    return swaps


HEAD = {
    # 1. back to the pre-11-December wording
    "product__cardboard-paper-tubes": head_swaps(
        f"Cardboard Paper Tubes for Crafts &amp; Packaging | {BRAND}",
        f"Cardboard Paper Tubes Wholesale | {BRAND}",
        "Cardboard tubes and paper cylinders for crafts, posters, snacks and candles. "
        "Printed with your logo, closed with end caps or paper lids, made to your size.",
        "Cardboard Paper Tubes for mailing posters, snacks, candles, and crafts. "
        "Wholesale supply, custom printing, tight lids, and secure round packaging.",
    ),
    # 2. punctuation and brand separator only
    "product__paper-towel-tubes": head_swaps(
        f"Paper Towel Tubes Wholesale | {BRAND}.", f"Paper Towel Tubes Wholesale | {BRAND}"),
    "product__white-paper-tubes": head_swaps(
        f"White Paper Tubes Wholesale | {BRAND}.", f"White Paper Tubes Wholesale | {BRAND}"),
    "product__deodorant-paper-tubes": head_swaps(
        f"Deodorant Paper Tubes - {BRAND}", f"Deodorant Paper Tubes Wholesale | {BRAND}"),
    "product__empty-lotion-tubes": head_swaps(
        f"Empty Lotion Tubes - {BRAND}", f"Empty Lotion Tubes Wholesale | {BRAND}"),
}

# ── 3. /product/poster-mailing-tubes/ ───────────────────────────────────
POSTER_SECTION = f"""
<h2>Poster Tubes For Shipping: Sizes By Poster Format</h2>
<p>Most people who ask us for poster tubes already know the poster size and only want to know which tube to order. Roll the poster along its short side, then pick a tube 1 to 2 inches longer than that side so the caps have room and the roll never presses against them. For one or two posters, a 1.5 to 2 inch inside diameter is normal. Go up to 3 inches when several prints share a tube or the paper is heavy, because a tight roll is what leaves curl in a poster. If you have not rolled prints for the mail before, our guide to <a href="{SITE}/how-to-pack-a-poster-in-a-mailing-tube/">packing a poster in a mailing tube</a> walks through it step by step.</p>
<table>
<thead>
<tr>
<th><strong>Poster size</strong></th>
<th><strong>Roll along</strong></th>
<th><strong>Tube length to ask for</strong></th>
<th><strong>Inside diameter</strong></th>
</tr>
</thead>
<tbody>
<tr>
<td>11″ x 17″</td>
<td>The 11″ side</td>
<td>12″ to 13″</td>
<td>1.5″ to 2″</td>
</tr>
<tr>
<td>18″ x 24″</td>
<td>The 18″ side</td>
<td>19″ to 20″</td>
<td>2″</td>
</tr>
<tr>
<td>24″ x 36″</td>
<td>The 24″ side</td>
<td>25″ to 26″</td>
<td>2″ to 3″</td>
</tr>
<tr>
<td>27″ x 40″ movie poster</td>
<td>The 27″ side</td>
<td>28″ to 29″</td>
<td>2″ to 3″</td>
</tr>
<tr>
<td>A0 and other wide-format prints</td>
<td>The short side</td>
<td>About 35″ to 36″</td>
<td>3″ to 4″</td>
</tr>
</tbody>
</table>
<h3>Poster shipping tubes for print shops and online sellers</h3>
<p>A shop that sends posters every day usually stocks two or three tube sizes instead of one long tube for everything. Carriers price long parcels on size as well as weight, so a 26 inch tube for a 24 x 36 poster costs less to send, every time, than a 36 inch tube with packing paper pushed into the spare space. Poster shipping tubes that travel by courier do better with a thick 1.5 to 3.0 mm wall. A standard 1.0 to 1.5 mm wall is enough for a single print sent by mail. Plastic push caps suit most orders, and a strip of tape across each cap is worth the few seconds on overseas parcels.</p>
<ul>
<li>Order by inside diameter and length, not by poster name</li>
<li>Keep one tube size per poster format you sell most</li>
<li>Choose a thick wall for courier routes and multi-poster orders</li>
<li>Ask for your logo or a return address printed on the wrap if the tube is part of the unboxing</li>
</ul>
"""
POSTER_MARK = "Poster Tubes For Shipping: Sizes By Poster Format"
POSTER_ANCHOR = "Tubes stay cylindrical and protect rolled prints even if boxes get stacked.</p>"

POSTER_FAQS = """<h3>16. What size poster tube do I need for a 24 x 36 poster?</h3>
<p>Roll the poster along the 24 inch side and use a tube 25 to 26 inches long with a 2 to 3 inch inside diameter. Take the 3 inch tube if several posters go in together.</p>
<h3>17. Can poster shipping tubes be printed with my logo?</h3>
<p>Yes. The outer wrap can carry a logo, a return address or a full printed design in matte, gloss or spot UV. Plain kraft and plain white tubes are also available if you only need a shipping label on the side.</p>
<h3>18. Do you sell poster tubes in bulk?</h3>
<p>Yes. Our standard minimum is 500 pieces and short runs start at about 100 pieces. List each diameter and length with its quantity and we will send a custom quote for every size.</p>
"""
POSTER_FAQ_MARK = "What size poster tube do I need for a 24 x 36 poster?"

# ── 4. /product/large-cardboard-tubes/ ──────────────────────────────────
CYL_FAQ = """<h3>19. Is a cardboard cylinder the same as a cardboard tube?</h3>
<p>Yes. Cardboard cylinders and cardboard tubes are the same product: paperboard wound into a round body. Buyers tend to say cylinder when they want closed ends, so tell us if you need plastic end caps, metal ends or a telescoping lid. We make large cardboard cylinders from 3 to 12 inches in inside diameter.</p>
"""
CYL_MARK = "Is a cardboard cylinder the same as a cardboard tube?"


def description_tab(content):
    return content.split('id="tab-description"', 1)[-1].split('id="tab-specifications_tab"', 1)[0]


def main():
    check = "--check" in sys.argv
    pages = json.loads(PAGES.read_text())
    changes, problems = [], []

    for slug, swaps in HEAD.items():
        h = pages[slug]["head"]
        for old, new in swaps:
            if new in h and old not in h:
                continue
            if h.count(old) != 1:
                problems.append(f"{slug}: head string found {h.count(old)}x: {old[:70]}")
                continue
            h = h.replace(old, new, 1)
            changes.append(f"{slug}: {new[:90]}")
        pages[slug]["head"] = h

    p = pages["product__poster-mailing-tubes"]
    c = p["content"]
    if POSTER_MARK not in c:
        if description_tab(c).count(POSTER_ANCHOR) != 1 or c.count(POSTER_ANCHOR) != 1:
            problems.append(f"poster section anchor found {c.count(POSTER_ANCHOR)}x")
        else:
            c = c.replace(POSTER_ANCHOR, POSTER_ANCHOR + POSTER_SECTION, 1)
            changes.append("poster-mailing-tubes: poster tube sizes section")
    if POSTER_FAQ_MARK not in c:
        if c.count(MOQ) != 1:
            problems.append(f"poster faq anchor found {c.count(MOQ)}x")
        else:
            c = c.replace(MOQ, POSTER_FAQS + MOQ, 1)
            changes.append("poster-mailing-tubes: 3 FAQs")
    p["content"] = c

    p = pages["product__large-cardboard-tubes"]
    c = p["content"]
    if CYL_MARK not in c:
        if c.count(MOQ) != 1:
            problems.append(f"large-cardboard faq anchor found {c.count(MOQ)}x")
        else:
            c = c.replace(MOQ, CYL_FAQ + MOQ, 1)
            changes.append("large-cardboard-tubes: cardboard cylinder FAQ")
    p["content"] = c

    for line in changes:
        print("  +", line)
    for line in problems:
        print("  !", line, file=sys.stderr)
    if problems:
        return 1
    if not check and changes:
        PAGES.write_text(json.dumps(pages, ensure_ascii=False))
        print(f"wrote {len(changes)} change(s)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
