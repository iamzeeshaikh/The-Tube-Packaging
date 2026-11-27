import { table, paras, steps, bullets, decision, limitations } from '../../resource-page.js';
import { PRODUCTS, PAGES, a } from '../resources/_shared.js';

export const route = '/how-to-pack-a-poster-in-a-mailing-tube/';
export const h1 = 'How to Pack a Poster in a Mailing Tube';
export const title = 'How to Pack a Poster in a Mailing Tube | The Tube Packaging';
export const description =
  'How to roll, wrap and load a poster so it arrives without dents, crushed edges or a set curl: '
  + 'tube sizes by poster size, packing steps and carrier rules.';
export const published = '2026-11-27';
export const updated = '2026-11-27';
export const section = 'Shipping';
export const about = ['Poster shipping', 'Mailing tubes', 'Print packing'];
export const image = 'https://thetubepackaging.com/wp-content/uploads/2024/07/Poster-Mailing-Tubes-600x600.jpg';
export const excerpt =
  'Most posters damaged in the mail were packed badly, not handled badly. The tube size, the interleaf '
  + 'and what stops the roll sliding decide how the print arrives.';

export const answer =
  'Roll the poster image side in over a protective interleaf sheet, hold the roll with a paper band '
  + 'instead of tape or rubber bands, sleeve it, and load it into a tube 1 to 2 inches longer than '
  + 'the roll with padding at both ends. Use a 2 inch internal diameter for one or two posters and '
  + '3 inches for heavy stock.';

const NEDCC = {
  label: 'NEDCC Preservation Leaflet 4.9, Storage Solutions for Oversized Paper Artifacts',
  url: 'https://www.nedcc.org/free-resources/preservation-leaflets/4.-storage-and-handling/4.9-storage-solutions-for-oversized-paper-artifacts',
  note: 'conservation practice for rolled paper: front side in, an interleaving sheet over the whole face, and why a larger roll diameter is kinder to the sheet',
};

const FEDREG = {
  label: 'Federal Register, 90 FR 21411, USPS nonstandard fee revisions (May 20, 2025)',
  url: 'https://www.govinfo.gov/content/pkg/FR-2025-05-20/html/2025-08939.htm',
  note: 'the rule that names cylindrical tubes and rolls as nonstandard parcels and sets out the 22 inch and 30 inch length bands',
};

export const intro = [
  'A poster that arrives with a crushed edge, a thumb-shaped dent or a curl that will not lie flat is almost never the fault of the carrier alone. It was rolled too tight, loaded bare, or left free to slide until one end hit the cap hard enough to fold over.',
  'This article covers the tube size each common poster size needs, which way to roll, what to wrap the print in, the packing sequence, how many posters one tube can carry, and what a carrier measures when you hand the tube over.',
];

const SIZES = {
  caption: 'Tube size by poster size (single poster or a pair)',
  cols: ['Poster', 'Rolled length', 'Usable tube length', 'Internal diameter'],
  rows: [
    ['11 x 17 in', '11 in (279 mm)', '12 to 13 in', '1½ to 2 in (38 to 51 mm)'],
    ['18 x 24 in', '18 in (457 mm)', '19 to 20 in', '2 in (51 mm)'],
    ['24 x 36 in', '24 in (610 mm)', '25 to 26 in', '2 to 3 in (51 to 76 mm)'],
    ['27 x 40 in', '27 in (686 mm)', '28 to 29 in', '2 to 3 in (51 to 76 mm)'],
    ['36 x 48 in', '36 in (914 mm)', '37 to 38 in', '3 to 4 in (76 to 102 mm)'],
  ],
};

const COUNT = {
  caption: 'One tube or several',
  when: 'If you are sending…',
  rows: [
    ['one or two posters on standard stock', 'A 2 inch tube', 'The roll sits loosely without rattling', 'Do not go down a size to save postage; the curl sets harder'],
    ['three to ten posters to one address', 'A 3 inch tube, rolled as one stack', 'The stack rolls as a single thick sheet and supports itself', 'The roll is heavier, so the end padding and cap retention matter more'],
    ['a fine-art or heavyweight print', 'A 3 to 4 inch tube, one print per tube', 'Thick and coated papers crack or cockle when forced tight', 'Girth goes up quickly with diameter, and so does the postage'],
    ['a bulk order of the same poster', 'Flat in a carton, or several tubes in one carton', 'A tube stops being efficient past a certain roll thickness', 'Flat packs need rigid boards on both faces'],
  ],
};

export const SECTIONS = [
  { mod: 'size', eyebrow: 'Sizing', h2: 'What size tube does a poster need?',
    body: paras([
      'A poster is rolled along its long edge, so the roll is as long as the short side of the sheet. A 24 x 36 inch poster makes a roll 24 inches long, not 36. That short side is the number that sets the tube length.',
      'Add 1 to 2 inches so the roll never bears against the caps. Be careful with the word "length" on a supplier listing: a push cap has a plug that sits inside the tube, so the space between the two plugs is shorter than the tube body. Ask for usable length, or allow for the plugs yourself.',
    ]) + table(SIZES) + paras([
      'Diameter is a trade. A smaller tube costs less to post and holds the roll more firmly, but it sets a tighter curl into the paper. For anything you would be annoyed to receive curled, go up a size. The ' + a('internal diameter and length reference', PAGES.sizes.route) + ' lists the full range of stock diameters if your print falls between the rows above.',
    ]) },
  { mod: 'direction', eyebrow: 'Rolling', h2: 'Should the image face in or out?',
    body: paras([
      'Image side in, with a sheet of paper over the face. You will find advice that says the opposite, on the grounds that a poster rolled image out relaxes flatter when it is unrolled. That is true, and it is still the wrong call for shipping, because the printed face then becomes the outside of the roll and rubs on the tube wall every time the parcel moves.',
      'Paper conservators work the same way. The <a href="' + NEDCC.url + '" target="_blank" rel="noopener">NEDCC guidance on storing oversized paper</a> describes rolling an object front side in, with a single interleaving sheet covering the whole face. The same leaflet recommends at least 4 inches of diameter for long-term rolled storage. A shipping tube is not long-term storage, so 2 to 3 inches is acceptable for a week in transit, but the principle carries over: the larger the roll, the less the paper remembers it.',
      'Roll with the grain of the sheet if you can feel one. A poster that resists rolling in one direction and gives easily in the other is telling you which way it wants to go.',
    ]) },
  { mod: 'kit', eyebrow: 'Materials', h2: 'What do you need before you start?',
    body: paras([
      'Nothing exotic. The tube matters most: a spiral-wound paperboard body with caps that push in firmly, such as plain ' + a('kraft mailing tubes with push caps', PRODUCTS.kraftMail.route) + ', is the standard pack for a reason. Triangular fold-up mailers are easier to store flat, but their walls are single sheets of board and they dent along the folds.',
    ]) + bullets([
      '<strong>An interleaf sheet.</strong> Glassine, acid-free tissue or clean uncoated kraft paper, a little larger than the poster. Avoid newsprint, which can transfer ink, and avoid plastic film directly against a freshly printed surface.',
      '<strong>A paper band.</strong> A strip of plain paper about 2 inches (51 mm) wide, long enough to wrap the roll and tape to itself.',
      '<strong>A sleeve.</strong> A clear poly bag or poster sleeve sized to the roll. The tube is not a moisture barrier, and the sleeve is what protects the print if the parcel sits in rain.',
      '<strong>End padding.</strong> Crumpled kraft paper or tissue for both ends. Not foam peanuts, which migrate into the roll.',
      '<strong>Clean, dry hands and a clear table.</strong> Fingerprints show on dark solids and on satin or gloss coatings, and grit under the sheet prints a dimple through it.',
    ]) },
  { mod: 'steps', eyebrow: 'Method', h2: 'How to roll and load the poster',
    body: steps([
      '<strong>Let the print cure.</strong> Inkjet and freshly coated prints need time before they are rolled. Follow the printer or paper maker guidance; rolling a tacky surface against an interleaf marks it.',
      '<strong>Lay the poster face up and cover it.</strong> Put the interleaf sheet over the image so it overhangs every edge slightly.',
      '<strong>Roll from a short edge, loosely.</strong> Start the first turn around your hands, not by pinching the edge, and aim for a roll about ½ inch (13 mm) smaller than the inside of the tube. If you see a ripple forming across the sheet, unroll and start wider.',
      '<strong>Band it.</strong> Wrap the paper strip around the middle of the roll and tape the strip to itself. No tape touches the poster. No rubber bands, which press a groove into the paper.',
      '<strong>Sleeve it.</strong> Slide the banded roll into the poly sleeve and fold the open end over.',
      '<strong>Pad the bottom.</strong> Fit one cap, stand the tube on it, and drop in a loose wad of crumpled paper.',
      '<strong>Lower the roll in.</strong> It should slide under its own weight. If you have to push, the roll is too large for the tube and the outer turn will scuff or crease.',
      '<strong>Pad the top and cap.</strong> Fill the remaining space so the roll cannot travel, then seat the second cap fully. Shake the tube end to end. You should feel nothing move.',
    ]) + paras([
      'The shake test is the one people skip. A roll that can slide an inch will hit the cap hundreds of times in a sorting network, and the damage shows up as a soft, mushroomed edge on one end of the poster.',
    ]) },
  { mod: 'count', eyebrow: 'Quantity', h2: 'How many posters fit in one tube?',
    body: paras([
      'More than most people expect, provided they are rolled together as one stack and not as separate rolls nested inside each other. Stack the sheets face up with the edges aligned, put one interleaf on top, and roll the whole stack at once. Nested rolls telescope in transit and the inner one gets its edges chewed.',
      'The limit is the roll diameter, not the count. Standard 100 lb text or similar poster stock packs several sheets into a 3 inch tube comfortably; thick cover stock and laminated prints fill the same tube with far fewer. Roll a test stack and measure it before you commit to a tube size.',
    ]) + decision(COUNT) + paras([
      'If you send the same sizes every week, it is worth standardizing on one or two tubes. Our ' + a('poster mailing tubes made to size', PRODUCTS.poster.route) + ' are specified by internal diameter and usable length, so the roll you have tested is the roll that fits.',
    ]) },
  { mod: 'wall', eyebrow: 'Protection', h2: 'Which wall and caps survive a carrier network?',
    body: paras([
      'A poster weighs almost nothing, so the wall is chosen for handling, not for load. The damage to design against is a side impact that flattens the tube locally and puts a permanent kink across the roll. A wall of 1.0 to 1.5 mm handles a single print on a normal journey. Go to 1.5 to 3.0 mm for a multi-poster roll, for tubes over about 36 inches long, and for 4 inch diameters, because a long or wide tube flexes more over the same span.',
      'Caps fail in a different way: they are pushed out from inside when the tube is dropped on its end, or they are removed for inspection and not reseated. A plastic push cap holds best and goes back in. A strip of tape across each cap and down the body is cheap insurance on heavier rolls. The guide to ' + a('wall thickness and end caps for shipping', PAGES.shipping.route) + ' goes through each closure in more detail.',
      'One habit worth dropping: writing "do not bend" on a tube. It is rigid. Put the effort into the end padding instead.',
    ]) },
  { mod: 'carrier', eyebrow: 'Postage', h2: 'What does the carrier measure and charge for?',
    body: paras([
      'Carriers price a tube on weight, on length, and on girth, which is the distance around the thickest part. On a round tube girth is the circumference, a little over three times the outside diameter, so moving from a 2 inch to a 3 inch tube adds about 3 inches of girth as well as an inch of width.',
      'Shape counts too. In the United States, the Postal Service revised its nonstandard parcel fees in July 2025, and the <a href="' + FEDREG.url + '" target="_blank" rel="noopener">published rule in the Federal Register</a> gives cylindrical tubes and rolls as an example of a parcel that is nonstandard by its characteristics. The same rule keeps separate length bands for parcels over 22 inches and over 30 inches, and a parcel caught by both length and shape pays only the higher of the two fees.',
      'The practical effect: a 24 x 36 inch poster in a 26 inch tube is over the 22 inch line and is a tube. Check the current price list for the service you use before you set a shipping charge, and compare a square-section tube or a long carton if you send volume. Private carriers have their own additional-handling rules for cylinders, and they are not the same as the postal ones.',
    ]) },
  { mod: 'limits', eyebrow: 'Limitations', h2: 'When is a tube the wrong pack for a print?',
    body: limitations([
      { what: 'Small prints.', detail: 'Anything up to about 11 x 14 inches travels better flat between two rigid boards. Rolling a small sheet means a tight radius, and the curl is out of proportion to the size.' },
      { what: 'Mounted, framed or board-backed work.', detail: 'It cannot be rolled at all. Use a flat pack with corner protection.' },
      { what: 'Old, brittle or already creased paper.', detail: 'Vintage posters and folded originals can crack along the roll. They belong flat, and a valuable one deserves a conservator, not a packing guide.' },
      { what: 'Heavy coatings and thick laminates.', detail: 'Some laminated and heavily coated prints crack or delaminate on a tight roll. Test one before shipping fifty.' },
      { what: 'A tube does not flatten the poster again.', detail: 'Every rolled print arrives with some curl. Tell the customer to unroll it face up on a clean surface, cover it with the interleaf sheet and weight the corners for a day.' },
    ]) },
  { mod: 'order', eyebrow: 'Before you order', h2: 'What to check before you buy tubes in quantity',
    body: paras([
      'Before you commit to a few hundred tubes, pack three real orders in a sample and post them to yourself. Then check four things: the roll slid in without force, nothing moved in the shake test, both caps were still seated on arrival, and the poster lay flat within a day of unrolling. If any of those failed, change the diameter or the padding before you change anything else.',
      'When you ask for a custom quote, send the poster sizes you ship, the paper weight, how many sheets go in a typical order, the usable length and internal diameter you tested, the cap type, and whether the tube is printed or plain. You can send those details through the ' + a('quote request and contact page', '/contact-us/') + ' and we will confirm the specification before anything is made.',
    ]) },
];

export const faqH2 = 'Poster packing questions';
export const FAQS = [
  { q: 'Can I fold a poster instead of rolling it?', a: ['Only if the poster was sold folded to begin with, as many older movie posters were. A fold breaks the paper fibers and the ink film along the line, and that mark does not press out. For anything printed to be displayed flat, roll it or ship it flat between boards.'] },
  { q: 'Is it safe to put a rubber band around a rolled poster?', a: ['No. A rubber band concentrates pressure on a narrow line and leaves a groove across every layer of the roll, and old rubber can stick to the paper. A paper band taped to itself spreads the pressure and holds just as well.'] },
  { q: 'How do I flatten a poster after it has been in a tube?', a: ['Unroll it face up on a clean, dry table, lay the interleaf sheet or plain paper over it, and place flat weights such as books on the corners and center. Most posters relax within 24 hours. Do not reverse-roll it tightly, which can crack coated stock.'] },
  { q: 'Does a poster need a plastic sleeve inside the tube?', a: ['It is strongly advisable. Paperboard tubes and push caps keep out knocks, not water, and a parcel left on a wet doorstep can wick moisture through the end. A poly sleeve also stops the roll picking up paper dust from inside the tube.'] },
  { q: 'Can I reuse a mailing tube I received?', a: ['Yes, if the body has no dents or soft spots and both caps still grip. Remove or cover every old label and barcode so sorting equipment does not read the wrong one. A tube that has been crushed once has lost much of its strength at that point.'] },
  { q: 'What is the difference between a round tube and a triangular mailer?', a: ['A round tube is wound from several plies of paperboard and resists crushing evenly around its circumference. A triangular mailer is a single die-cut sheet folded into shape, which stores flat and does not roll on a conveyor, but its flat faces dent more easily. For prints of any value, round is the safer pack.'] },
  { q: 'Should I roll several posters separately or together?', a: ['Together, as one aligned stack with a single interleaf on top. Separate rolls slipped inside each other slide independently, and the inner roll usually arrives with damaged edges. One thick roll also resists side impacts better than several thin ones.'] },
  { q: 'How far in advance can I pack a poster in a tube?', a: ['Pack it as close to dispatch as you reasonably can. The longer paper stays rolled, the more firmly the curl sets, especially on heavy or coated stock. If you hold packed stock for weeks, use a larger diameter than you would for same-day shipping.'] },
  { q: 'Do I need to insure a poster sent in a tube?', a: ['That depends on what the print is worth to replace and what the carrier includes by default. Open-edition posters are usually cheaper to reprint than to claim for. For signed, numbered or original work, declare the value and photograph the packing before you seal the tube.'] },
  { q: 'Where should the shipping label go on a tube?', a: ['Along the length of the body, lying flat, with the barcode running along the tube so it is not wrapped around the curve. A barcode bent around a small diameter can fail to scan. Keep the label clear of the caps so it is not torn if a cap is removed.'] },
  { q: 'Can I ship a canvas print rolled in a tube?', a: ['Unstretched canvas can be rolled, on a wide tube and with the painted or printed face protected by an interleaf. Use 4 inches of internal diameter or more and a thick wall. Stretched canvas on a frame has to travel in a carton.'] },
  { q: 'Will a printed tube cost more to post than a plain one?', a: ['No. Carriers charge on size, weight and shape, not on what is printed on the outside. Printing changes the cost of the tube itself, and it needs a clear unprinted area or a label panel so the address and barcode stay readable.'] },
];

export const RELATED = [PRODUCTS.poster, PRODUCTS.kraftMail, PRODUCTS.shipping, PRODUCTS.cylinder, PRODUCTS.large, PRODUCTS.square];
export const sourcesLead = 'The packing method here is our own production practice. The two references below cover how conservators roll paper and how the Postal Service classifies tubes.';
export const citations = [NEDCC, FEDREG];
export const reviewer = null;
