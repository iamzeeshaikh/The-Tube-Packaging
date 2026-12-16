#!/usr/bin/env python3
"""December 2026 pass for three tube pages whose clicks fell.

GSC, 28 days Nov 14 - Dec 11 against Oct 17 - Nov 13:

  /product/large-paper-tubes/      53 -> 15 clicks, pos 8.2 -> 13.0
  /product/cardboard-paper-tubes/  71 -> 34 clicks, pos 7.5 -> 7.8, CTR 1.1% -> 0.6%
  /product/large-cardboard-tubes/  46 -> 23 clicks, pos 5.9 -> 6.8

The two large pages split the same queries ("large tube", "large cardboard
tubes", "heavy duty cardboard tubes", "long cardboard tubes", "big cardboard
tube"), and large-paper-tubes' title said "Thick Cardboard Tube Packaging".
None of the three pages gave a single real dimension, while the results
above us (Uline, Staples, McMaster, Walmart) are size listings.

Each page now gets one distinct job, a size table built only from the
site's own size guide figures, and a link to its sibling:

  large-paper-tubes     -> long + heavy duty paper tubes (length and wall)
  large-cardboard-tubes -> large diameter cardboard tubes, 3" to 12"
  cardboard-paper-tubes -> cardboard tubes for crafts (sizes, plain, bulk)

Title/meta change on large-paper-tubes only; the other two were retitled on
2026-12-11 and are left alone. Product JSON-LD, prices, reviews and the
Merchant feed are untouched (the Product description in the head is not
edited). The three FAQs per page land in the existing FAQ tab, which the
FAQPage schema already reads.

Idempotent: every edit checks for its own marker first.
Usage: python3 scripts/dec-2026-large-tubes-pass.py [--check]
"""
import json
import pathlib
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
PAGES = ROOT / "src" / "data" / "pages.json"
SITE = "https://thetubepackaging.com"
LARGE_PAPER = f"{SITE}/product/large-paper-tubes/"
LARGE_CARD = f"{SITE}/product/large-cardboard-tubes/"
MOQ = "<h3>What is the minimum order quantity?</h3>"

# ── /product/large-paper-tubes/ ─────────────────────────────────────────
LP_TITLE_OLD = "Extra Large Paper Tubes &amp; Thick Cardboard Tube Packaging"
LP_TITLE_NEW = "Large Paper Tubes, Long &amp; Heavy Duty | The Tube Packaging"
LP_DESC_OLD = ("Durable Large Paper Tubes for artwork, industrial products, and crafts. "
               "Custom thickness, metal closures, and bulk ordering available with fast delivery.")
LP_DESC_NEW = ("Long, heavy duty paper tubes with 1.5 to 3.0 mm walls, lengths up to 48 inches "
               "and plastic or metal caps. Made to size for plans, prints, fabric and rolled goods.")
LP_HEAD = [
    (f"<title>{LP_TITLE_OLD}</title>", f"<title>{LP_TITLE_NEW}</title>"),
    (f'<meta name="description" content="{LP_DESC_OLD}" />', f'<meta name="description" content="{LP_DESC_NEW}" />'),
    (f'<meta property="og:title" content="{LP_TITLE_OLD}" />', f'<meta property="og:title" content="{LP_TITLE_NEW}" />'),
    (f'<meta property="og:description" content="{LP_DESC_OLD}" />', f'<meta property="og:description" content="{LP_DESC_NEW}" />'),
]

LP_SECTION = f"""<h2>Long And Heavy Duty Paper Tubes: Lengths, Walls And Caps</h2>
<p>When someone asks us for a large paper tube, they usually mean a long one. A set of building plans, a roll of vinyl or a run of fabric samples needs length first, and the wall has to be stiff enough that a 36 or 48 inch tube does not bow when it is carried by one end. Our standard tooling makes tubes up to 48 inches long. Longer ones can be made on non-standard tooling, so put the length at the top of your quote request rather than at the end.</p>
<table>
<thead>
<tr>
<th><strong>What goes inside</strong></th>
<th><strong>Tube length</strong></th>
<th><strong>Inside diameter</strong></th>
<th><strong>Wall</strong></th>
</tr>
</thead>
<tbody>
<tr>
<td>Architectural and engineering plans</td>
<td>Sheet width plus 1″ to 2″</td>
<td>2″ to 3″</td>
<td>Standard, thick for full plan sets</td>
</tr>
<tr>
<td>A0 and other wide-format prints</td>
<td>About 35″ to 36″</td>
<td>3″ to 4″</td>
<td>Thick</td>
</tr>
<tr>
<td>Vinyl, wrapping paper and craft rolls</td>
<td>Roll width plus 1″ to 2″</td>
<td>2″ to 4″</td>
<td>Standard</td>
</tr>
<tr>
<td>Fabric and textile samples</td>
<td>Up to 48″</td>
<td>3″ to 6″</td>
<td>Thick</td>
</tr>
<tr>
<td>Banners and rolled signage</td>
<td>Up to 48″, longer on request</td>
<td>4″ to 6″</td>
<td>Thick</td>
</tr>
</tbody>
</table>
<h3>What makes a paper tube heavy duty</h3>
<p>Heavy duty is about the wall, not the width. A standard wall is 1.0 to 1.5 mm. A thick, heavy duty wall is 1.5 to 3.0 mm, wound from three to five plies of paperboard, and industrial cores go above 3 mm. Long tubes need the heavier wall sooner than short ones, because the board has to resist bending along its length as well as crushing from the side. Choose the thick wall once the tube is more than 3 inches across, once a courier will handle it, or once the contents are heavy enough to press on the wall from inside.</p>
<h3>Caps for long tubes</h3>
<p>Plastic push caps cover most shipping jobs and come out by hand. Metal ends or plugs are worth it for heavy rolls and for tubes that get opened again and again in a plan room or stockroom. A long tube standing on end puts its whole load on the bottom cap, so tape the caps for courier trips. If what you need is width rather than length, such as a 6 to 12 inch cylinder for display or storage, <a href="{LARGE_CARD}">our large diameter cardboard tubes</a> are built for that job.</p>
<ul>
<li>Measure the longest item and add 1″ to 2″ for the tube length</li>
<li>Quote the inside diameter, since that is what the roll has to pass through</li>
<li>Pick a 1.5 mm or heavier wall for anything a courier will handle</li>
<li>Say early if you need more than 48″, because that runs on non-standard tooling</li>
<li>Order the caps with the tubes so they match the same diameter</li>
</ul>
"""
LP_SECTION_MARK = "Long And Heavy Duty Paper Tubes: Lengths, Walls And Caps"
LP_SECTION_ANCHOR = "<h2></h2>"  # an empty heading left over from WordPress

LP_EDITS = [
    ("<h3>Thick Cardboard Tubes For Crafts And Retail Kits</h3>",
     "<h3>Thick-Walled Paper Tubes For Crafts And Retail Kits</h3>"),
    ("Thick Cardboard Tubes for Crafts are often chosen when brands",
     "Thick-walled paper tubes are often chosen for craft ranges when brands"),
]

LP_FAQS = """<h3>How long can large paper tubes be?</h3>
<p>Our standard tooling makes paper tubes up to 48 inches long. Longer tubes are possible on non-standard tooling, so give us the length when you ask for a custom quote and we will confirm it.</p>
<h3>What wall thickness makes a paper tube heavy duty?</h3>
<p>A heavy duty wall is 1.5 to 3.0 mm thick, wound from three to five plies. A standard wall is 1.0 to 1.5 mm, and industrial cores go above 3 mm. Long tubes and courier shipments are where the thicker wall pays for itself.</p>
<h3>Should I order large paper tubes or large cardboard tubes?</h3>
<p>Start here when length and wall strength matter most, such as plans, prints, fabric and banners. If you need a wide cylinder from 3 to 12 inches across, the large cardboard tubes page covers those diameters.</p>
"""
LP_FAQ_MARK = "How long can large paper tubes be?"

# ── /product/large-cardboard-tubes/ ─────────────────────────────────────
LC_SECTION = f"""<h2>Large Diameter Cardboard Tubes: Sizes From 3″ To 12″</h2>
<p>We call a tube large once its inside diameter reaches 3 inches. From there the standard range runs up to 12 inches across, in lengths up to 48 inches. Size goes by diameter, not length: a 2 inch tube that is 36 inches long is a long medium tube, while a 6 inch tube cut to 12 inches is still a large one. If you are after big or giant cardboard tubes for a display, a theater prop or wide rolls of fabric, these are the sizes to look at.</p>
<table>
<thead>
<tr>
<th><strong>Inside diameter</strong></th>
<th><strong>Size class</strong></th>
<th><strong>Standard lengths</strong></th>
<th><strong>Often used for</strong></th>
</tr>
</thead>
<tbody>
<tr>
<td>3″ (76 mm)</td>
<td>Medium to large</td>
<td>6″ to 36″</td>
<td>Several prints together, gift sets</td>
</tr>
<tr>
<td>4″ (102 mm)</td>
<td>Large</td>
<td>6″ to 48″</td>
<td>Canvas prints, apparel, large candles</td>
</tr>
<tr>
<td>5″ (127 mm)</td>
<td>Large</td>
<td>8″ to 48″</td>
<td>Banners, textile rolls</td>
</tr>
<tr>
<td>6″ (152 mm)</td>
<td>Large to extra large</td>
<td>10″ to 48″</td>
<td>Wide-format prints, wallpaper, signage</td>
</tr>
<tr>
<td>8″ (203 mm)</td>
<td>Extra large</td>
<td>12″ to 48″</td>
<td>Rolled artwork, retail display, cores</td>
</tr>
<tr>
<td>10″ to 12″ (254 to 305 mm)</td>
<td>Extra large</td>
<td>12″ to 48″</td>
<td>Industrial cores, large display and storage</td>
</tr>
</tbody>
</table>
<h3>Wall thickness for wide tubes</h3>
<p>The wider the tube, the heavier the wall it needs. Past 3 inches across we specify a thick wall of 1.5 to 3.0 mm, wound from three to five plies, and industrial cores go above 3 mm. A wide tube with a thin wall flexes when it is squeezed in a stack, and that is how caps pop off and ends get crushed. If your job calls for length more than width, <a href="{LARGE_PAPER}">long heavy duty paper tubes</a> are the better place to start.</p>
<h3>Where to buy large cardboard tubes</h3>
<p>Stores and office suppliers carry a few stock sizes in plain brown, usually by the carton. That is fine for a one-off. When you need a set diameter, a printed wrap or a few hundred matching tubes, buying from the maker is simpler: you pick the inside diameter, length, wall and caps, and every tube in the run comes out the same. Our standard minimum is 500 pieces, and short runs from about 100 pieces are possible at a higher cost per tube.</p>
<ul>
<li>Measure the widest part of what goes inside and allow 1 to 2 mm of clearance</li>
<li>Add 1″ to 2″ to the length so nothing presses on the caps</li>
<li>Choose a thick wall for any tube over 3″ across</li>
<li>Tell us early if you need more than 12″ wide or 48″ long</li>
</ul>
"""
LC_SECTION_MARK = "Large Diameter Cardboard Tubes: Sizes From 3″ To 12″"
LC_SECTION_ANCHOR = "<h2>High-Quality Material and Printing for Wholesale Buyers</h2>"

LC_FAQS = """<h3>16. What diameters do large cardboard tubes come in?</h3>
<p>Our large cardboard tubes run from 3 to 12 inches in inside diameter, in lengths up to 48 inches. Wider or longer tubes are possible on non-standard tooling, so mention them early in your quote request.</p>
<h3>17. Where can I buy large cardboard tubes in bulk?</h3>
<p>You can order them directly from us. Our standard minimum is 500 pieces, and short runs start at about 100 pieces. Send the inside diameter, length, wall, cap type and quantity and we will send a custom quote.</p>
<h3>18. What is the difference between large and long cardboard tubes?</h3>
<p>Large describes the diameter and long describes the length. A tube is large from 3 inches across, whatever its length, while a narrow tube can be very long and still sit in the medium size class.</p>
"""
LC_FAQ_MARK = "What diameters do large cardboard tubes come in?"

# ── /product/cardboard-paper-tubes/ ─────────────────────────────────────
CP_SECTION = f"""
<h2>Cardboard Tubes For Crafts: Sizes Schools And Makers Order</h2>
<p>Most craft projects use tubes between 1½ and 3 inches across, from about the size of a paper towel core up to a poster tube. Kids can wrap a hand around them, scissors get through the wall without a fight, and paint and glue hold well on plain kraft board. Thick walls make sturdier models but are harder to cut, so for classroom work a standard wall is usually the better pick.</p>
<table>
<thead>
<tr>
<th><strong>Project</strong></th>
<th><strong>Inside diameter</strong></th>
<th><strong>Length</strong></th>
<th><strong>Wall</strong></th>
</tr>
</thead>
<tbody>
<tr>
<td>Pencil and brush holders</td>
<td>2″ to 2½″</td>
<td>4″ to 6″</td>
<td>Standard</td>
</tr>
<tr>
<td>Model rockets, towers and castles</td>
<td>1½″ to 2″</td>
<td>6″ to 12″</td>
<td>Standard</td>
</tr>
<tr>
<td>Marble runs and ball tracks</td>
<td>2″</td>
<td>12″ to 24″</td>
<td>Standard</td>
</tr>
<tr>
<td>Storage for rolled art paper</td>
<td>2″ to 3″</td>
<td>Paper width plus 1″ to 2″</td>
<td>Thick</td>
</tr>
<tr>
<td>Craft kits sold in a tube</td>
<td>2″ to 3″</td>
<td>6″ to 12″</td>
<td>Standard, printed wrap</td>
</tr>
</tbody>
</table>
<h3>Plain or printed craft tubes</h3>
<p>Plain brown kraft or white tubes are what most teachers and makers ask for, since the tubes get painted anyway. Printing earns its place when the tube is part of what you sell, like a craft kit, a classroom set on a store shelf or a gift. You can order the tubes unprinted and still choose the size, the wall and the caps.</p>
<h3>Buying cardboard tubes for crafts in bulk</h3>
<p>Store craft packs usually hold a dozen or two tubes in one or two sizes. When a school, a summer camp or a craft-kit business needs a few hundred in the same size, ordering direct gets you the exact diameter and length, and the cost per tube drops as the quantity goes up. Our short runs start at about 100 pieces, with a standard minimum of 500. For bigger builds such as stage props or display columns, <a href="{LARGE_CARD}">large cardboard tubes from 3 to 12 inches</a> give you the width.</p>
<ul>
<li>Pick a standard wall for anything kids will cut</li>
<li>Order plain kraft if the tubes will be painted</li>
<li>Add caps if the tube will hold small parts</li>
<li>Keep a class set to one or two sizes so it stays simple</li>
</ul>"""
CP_SECTION_MARK = "Cardboard Tubes For Crafts: Sizes Schools And Makers Order"
CP_SECTION_ANCHOR = ("Craft stores buy cardboard paper tubes wholesale because bulk supply keeps "
                     "projects cheap and available anytime.</p>")

CP_EDITS = [
    ("Large cardboard tubes free space inside storage because they stack without collapsing.",
     "Round tubes also stack without collapsing, which frees up storage space."),
    ("Large cardboard tubes free poster corners from damage, making them popular for artists and print shops.",
     "A rigid tube keeps poster corners from getting crushed, which is why artists and print shops use them."),
]

CP_FAQS = """<h3>16. What size cardboard tubes are best for crafts?</h3>
<p>Most craft projects use tubes 1½ to 3 inches across and 4 to 12 inches long. A standard wall is the easiest to cut with scissors, which matters for classroom work.</p>
<h3>17. Can I buy plain cardboard tubes for crafts with no printing?</h3>
<p>Yes. You can order unprinted brown kraft or white tubes and still choose the diameter, length, wall and caps.</p>
<h3>18. Are thick cardboard tubes good for crafts?</h3>
<p>Thick walls suit models that have to carry weight, display stands and storage for rolled paper. They are harder to cut, so an adult with a craft knife should do the cutting.</p>
"""
CP_FAQ_MARK = "What size cardboard tubes are best for crafts?"


def description_tab(content):
    return content.split('id="tab-description"', 1)[-1].split('id="tab-specifications_tab"', 1)[0]


def replace_once(text, old, new, where, problems, scope=None):
    hay = scope if scope is not None else text
    n = hay.count(old)
    if n != 1:
        problems.append(f"{where}: anchor found {n}x: {old[:60]!r}")
        return text
    return text.replace(old, new, 1)


def main():
    check = "--check" in sys.argv
    pages = json.loads(PAGES.read_text())
    changes, problems = [], []

    # large-paper-tubes
    pg = pages["product__large-paper-tubes"]
    h = pg["head"]
    for old, new in LP_HEAD:
        if new in h:
            continue
        h = replace_once(h, old, new, "large-paper head", problems)
        changes.append("large-paper: head " + old[:30])
    pg["head"] = h
    c = pg["content"]
    if LP_SECTION_MARK not in c:
        c = replace_once(c, LP_SECTION_ANCHOR, LP_SECTION, "large-paper section", problems, description_tab(c))
        changes.append("large-paper: long/heavy duty section")
    for old, new in LP_EDITS:
        if new not in c:
            c = replace_once(c, old, new, "large-paper edit", problems)
            changes.append("large-paper: " + new[:40])
    if LP_FAQ_MARK not in c:
        c = replace_once(c, MOQ, LP_FAQS + MOQ, "large-paper faq", problems)
        changes.append("large-paper: 3 FAQs")
    pg["content"] = c

    # large-cardboard-tubes
    pg = pages["product__large-cardboard-tubes"]
    c = pg["content"]
    if LC_SECTION_MARK not in c:
        c = replace_once(c, LC_SECTION_ANCHOR, LC_SECTION + LC_SECTION_ANCHOR, "large-card section", problems,
                         description_tab(c))
        changes.append("large-card: diameter section")
    if LC_FAQ_MARK not in c:
        c = replace_once(c, MOQ, LC_FAQS + MOQ, "large-card faq", problems)
        changes.append("large-card: 3 FAQs")
    pg["content"] = c

    # cardboard-paper-tubes
    pg = pages["product__cardboard-paper-tubes"]
    c = pg["content"]
    if CP_SECTION_MARK not in c:
        c = replace_once(c, CP_SECTION_ANCHOR, CP_SECTION_ANCHOR + CP_SECTION, "card-paper section", problems,
                         description_tab(c))
        changes.append("card-paper: crafts section")
    for old, new in CP_EDITS:
        if new not in c:
            c = replace_once(c, old, new, "card-paper edit", problems)
            changes.append("card-paper: " + new[:40])
    if CP_FAQ_MARK not in c:
        c = replace_once(c, MOQ, CP_FAQS + MOQ, "card-paper faq", problems)
        changes.append("card-paper: 3 FAQs")
    pg["content"] = c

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
