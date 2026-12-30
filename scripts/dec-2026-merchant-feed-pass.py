#!/usr/bin/env python3
"""30 December 2026 Merchant feed pass, batch 1. Owner-approved.

Free product listings are the largest part of the click loss: Merchant
Center organic impressions 63.5k -> 38.0k and clicks 952 -> 435 (14 Sep -
11 Oct against 30 Nov - 27 Dec), with 31 of 35 products at LOW click
potential. Every product is still eligible with no item issues, so this
batch only improves the data Google matches on. It changes:

1. google_product_category for 12 products where Merchant Center showed no
   category at all, or one that describes a different kind of product
   (conduit, candy, tableware, laboratory supplies). The two values used are
   the ones Google itself assigned to this account's other tubes, so both
   are known to be valid:
     paper and cardboard tubes -> Office Supplies > Shipping Supplies >
                                  Moving & Shipping Boxes
     cosmetic tubes            -> Health & Beauty > Personal Care > Cosmetics

2. title and description for the six products that lost the most
   impressions (kraft mailing, poster mailing, round cardboard, cardboard
   paper, large paper, large cardboard). Titles keep the product name first
   and add real attributes. Descriptions become plain text built from facts
   on the product page; the old ones were the August page copy as HTML, cut
   off near 5,000 characters.

Not changed, on any product: id, price, availability, condition, brand,
link, images, product_type, shipping. No price, promotion or invented
identifier appears in any new text.

Before/after for every field is written to reports/merchant-feed-2026-12-30.md.
To undo one product, restore its entry from the backup of merchant.json in
git (commit before this one) and rebuild.

Idempotent. Usage: python3 scripts/dec-2026-merchant-feed-pass.py [--check]
"""
import json
import pathlib
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
FEED = ROOT / "src" / "data" / "merchant.json"
LOG = ROOT / "reports" / "merchant-feed-2026-12-30.md"

BOXES = "Office Supplies > Shipping Supplies > Moving & Shipping Boxes"
COSMETICS = "Health & Beauty > Personal Care > Cosmetics"

# slug -> (category, what Merchant Center showed before)
CATEGORY = {
    "large-cardboard-tubes": (BOXES, "(none)"),
    "cardboard-paper-tubes": (BOXES, "(none)"),
    "large-paper-tubes": (BOXES, "(none)"),
    "paper-tubes": (BOXES, "(none)"),
    "custom-shipping-tubes": (BOXES, "(none)"),
    "kraft-paper-tubes": (BOXES, "(none)"),
    "square-paper-tubes": (BOXES, "(none)"),
    "small-paper-tubes": (BOXES, "Hardware > Power & Electrical Supplies > Conduit & Housings"),
    "white-paper-tubes": (BOXES, "Business & Industrial > Food Service > Disposable Tableware"),
    "tube-food-packaging": (BOXES, "Food, Beverages & Tobacco > Food Items > Candy & Chocolate"),
    "deodorant-paper-tubes": (COSMETICS, "(none)"),
    "plastic-tube-packaging": (COSMETICS, "Business & Industrial > Science & Laboratory > Laboratory Supplies"),
}

TEXT = {
    "kraft-mailing-tubes": (
        "Kraft Mailing Tubes - Custom Size Cardboard Shipping Tubes with End Caps, Bulk",
        "Kraft mailing tubes made to order for posters, drawings, blueprints, certificates and "
        "artwork. The brown kraft board body takes a shipping label, a barcode or a printed logo, "
        "and plastic or metal end caps keep the roll inside. You choose the inside diameter, the "
        "length and the wall: a standard 1.0 to 1.5 mm wall for one or two prints sent by mail, or "
        "a thick 1.5 to 3.0 mm wall for courier routes and tubes wider than 3 inches. Common sizes "
        "are a 2 inch tube 19 to 20 inches long for 18 x 24 posters and a 2 to 3 inch tube 25 to "
        "26 inches long for 24 x 36 posters. Custom printing is available with a matte, gloss or "
        "spot UV finish. Supplied in bulk to print shops, mailrooms and online sellers.",
    ),
    "poster-mailing-tubes": (
        "Poster Mailing Tubes - Cardboard Poster Shipping Tubes with End Caps, Custom Size, Bulk",
        "Poster mailing tubes for shipping posters, art prints, maps and photographs rolled, not "
        "folded. Thick paperboard walls in kraft or recycled board resist bending in transit, and "
        "plastic or metal end caps keep dust out. Tubes are made to the poster: about 12 to 13 "
        "inches long for 11 x 17, 19 to 20 inches for 18 x 24, 25 to 26 inches for 24 x 36 and 28 "
        "to 29 inches for 27 x 40 movie posters, with a 1.5 to 3 inch inside diameter. Choose a "
        "standard wall for single prints or a thick 1.5 to 3.0 mm wall for courier shipping. The "
        "wrap can be plain or printed with your logo in matte, gloss or spot UV. Supplied in bulk "
        "to print shops, studios and online poster sellers.",
    ),
    "round-cardboard-tubes": (
        "Round Cardboard Tubes - Custom Size Paper Tube Packaging with End Caps, Printed, Bulk",
        "Round cardboard tubes made to your diameter and length for posters, prints, certificates, "
        "maps, documents and rolled goods. Built from multi-ply kraft, white or recycled board for "
        "walls that resist crushing in transit, and closed with plastic or paper end caps. The "
        "smooth outer wrap prints in CMYK or PMS colors and leaves room for a label, barcode or QR "
        "code. Finishes include matte, gloss, spot UV and an anti-scuff coat. Supplied in bulk for "
        "e-commerce mailing, retail shelves and storage.",
    ),
    "cardboard-paper-tubes": (
        "Cardboard Paper Tubes - Custom Printed Paper Tube Packaging with Lids, Wholesale",
        "Cardboard paper tubes for retail and mail-order packaging: candles, cosmetics, tea, snacks "
        "and dry goods, gifts, rolled posters and artwork. Made in kraft or SBS board in small and "
        "large sizes, with printed lids or custom caps. A foil-lined, food-grade build is available "
        "for tea, snacks and other dry food. The surface prints in CMYK or PMS colors with a gloss, "
        "matte or soft-touch finish and can carry a logo, barcode or QR code. Tubes stand upright "
        "on a shelf and stack neatly in a shipping box. Supplied wholesale to shops and brands.",
    ),
    "large-paper-tubes": (
        "Large Paper Tubes - Long Heavy Duty Paper Tubes up to 48 Inches, Custom Size, Bulk",
        "Large paper tubes for long and heavy rolled items: building plans, wide-format prints, "
        "posters, vinyl rolls, fabric and textile bolts. Spiral-wound from several layers of thick "
        "paperboard, with heavy duty 1.5 to 3.0 mm walls so a long tube does not bow when carried "
        "by one end. Standard tooling makes lengths up to 48 inches, and plastic or metal caps "
        "close the ends. Each order is made to the inside diameter, length and wall you specify. "
        "Used for shipping and for long-term storage. Supplied in bulk.",
    ),
    "large-cardboard-tubes": (
        "Large Cardboard Tubes - 3 to 12 Inch Diameter Cardboard Cylinders, Custom Size, Bulk",
        "Large cardboard tubes and cylinders from 3 to 12 inches in inside diameter, in lengths up "
        "to 48 inches. Thick kraft or recycled board walls hold their shape under stacking and "
        "courier handling. Used for posters and artwork, banners and fabric rolls, storage, craft "
        "and theater projects, and as forms for round concrete columns. Plastic or metal end caps "
        "are available, and the outside can be left plain kraft or wrapped and printed in matte or "
        "gloss. Each order is made to your diameter, length and wall thickness. Supplied in bulk "
        "to warehouses, print shops and builders.",
    ),
}


def main():
    check = "--check" in sys.argv
    feed = json.loads(FEED.read_text())
    log, n = [], 0
    for slug, (cat, before) in CATEGORY.items():
        m = feed[slug]
        if m.get("google_product_category") != cat:
            log.append(f"### {m['id']} {slug}\n- google_product_category: {before} (assigned by Google) -> {cat}\n")
            m["google_product_category"] = cat
            n += 1
    for slug, (title, desc) in TEXT.items():
        m = feed[slug]
        assert len(title) <= 150 and "$" not in title + desc and "<" not in desc
        if m["title"] != title or m["description"] != desc:
            old = " ".join(m["description"].split())
            log.append(
                f"### {m['id']} {slug}\n- title: {m['title']} -> {title}\n"
                f"- description: HTML, {len(m['description'])} characters, starting \"{old[:110]}...\"\n"
                f"  -> plain text, {len(desc)} characters: {desc}\n")
            m["title"], m["description"] = title, desc
            n += 1
    print(f"{n} product field group(s) to change")
    if n and not check:
        FEED.write_text(json.dumps(feed, ensure_ascii=False, indent=1))
        LOG.parent.mkdir(exist_ok=True)
        LOG.write_text("# Merchant feed changes, 30 December 2026 (batch 1)\n\n"
                       "Ids, prices, availability, images, links, product types and shipping are unchanged.\n\n"
                       + "\n".join(log))
        print("written; log at", LOG.relative_to(ROOT))
    return 0


if __name__ == "__main__":
    sys.exit(main())
