import { table, paras, steps, bullets, decision, limitations, definitions } from '../../resource-page.js';
import { PRODUCTS, PAGES, a } from '../resources/_shared.js';

export const route = '/how-to-size-a-paper-tube-for-a-candle/';
export const h1 = 'How to Size a Paper Tube for a Candle';
export const title = 'How to Size a Paper Tube for a Candle | The Tube Packaging';
export const description =
  'How to measure a jar, tin or pillar candle for a paper tube: which dimensions count, how much '
  + 'clearance to allow, and which wall and lid suit a heavy candle.';
export const published = '2026-12-18';
export const updated = '2026-12-18';
export const section = 'Design';
export const about = ['Candle packaging', 'Tube sizing', 'Telescoping lids'];
export const image = 'https://thetubepackaging.com/wp-content/uploads/2024/07/White-Paper-Candle-Tubes-600x600.jpg';
export const excerpt =
  'A candle tube is sized from the vessel, not the wax, and most fit problems come from measuring the '
  + 'wrong point. Here is what to measure, how much room to leave and what to test.';

export const answer =
  'Size a candle tube from the vessel at its widest point, including the lid, label and any lip, then '
  + 'add 1 to 2 mm to that diameter for the internal diameter of the tube. Make the usable length '
  + 'the full vessel height plus a few millimeters. Most jars and pillars land between 2½ and 4 inches '
  + '(64 to 102 mm) internal diameter.';

const ASTM = {
  label: 'ASTM F2058-07(2021), Standard Specification for Candle Fire Safety Labeling',
  url: 'https://store.astm.org/f2058-07r21.html',
  note: 'the voluntary standard that sets the fire safety warning for candles and requires it to be on the unit of sale and visible at the point of sale',
};

export const intro = [
  'A candle tube that is a few millimeters too tight will not accept the jar on the packing bench. One that is a few millimeters too loose lets a heavy glass vessel rattle, scuff its label and knock the lid off when the box is tipped. Both mistakes come from the same place: someone measured the candle instead of the thing the candle sits in, or measured it at the wrong point.',
  'This article covers which dimensions to take, how much clearance a tube needs, how tapered and lidded vessels change the answer, which wall and closure suit a heavy candle, and what heat and fragrance do inside a paper pack. The ' + a('internal diameter and length reference', PAGES.sizes.route) + ' lists the stock diameters once you have your numbers.',
];

const MEASURE = {
  caption: 'What to measure on each type of candle',
  cols: ['Candle type', 'Measure across', 'Measure height to', 'Usual trap'],
  rows: [
    ['Glass tumbler or jar', 'The widest point, often the base or a rim lip', 'The top of the lid or knob', 'Measuring the wax surface or the inside of the glass'],
    ['Tin with lid', 'The lid rim, which overhangs the tin', 'The top of the closed lid', 'Using the tin body diameter, which is smaller'],
    ['Pillar, no vessel', 'The widest point of the wax, at room temperature', 'The wick tip, not the wax shoulder', 'Pillars vary a little from pour to pour'],
    ['Ceramic or concrete vessel', 'Several samples, taking the largest', 'The highest point of the rim or lid', 'Handmade vessels are not consistent in size'],
    ['Taper or dinner candle', 'The base, which is usually the thickest part', 'The wick tip', 'Long thin tubes need more wall for their length'],
  ],
};

const CLOSE = {
  caption: 'Choosing the closure for a candle tube',
  when: 'If your candle is…',
  rows: [
    ['a gift jar sold in a shop', 'Telescoping lid and base', 'Opens like a gift and shows no separate cap', 'It is a presentation closure, not a shipping one'],
    ['a heavy glass jar sold online', 'Telescoping lid inside a fitted carton', 'The carton takes the knocks and the tube still presents', 'Two packs to specify and store'],
    ['a small tin or votive in volume', 'Paper or metal ends', 'Quicker to close on a bench and holds firmly', 'Metal ends make the pack harder to recycle'],
    ['a pillar with no vessel', 'Telescoping lid with a base disc or insert', 'Stops the wax rolling and marking against the wall', 'Bare wax scuffs, so the fit must be close'],
  ],
};

export const SECTIONS = [
  { mod: 'measure', eyebrow: 'Measuring', h2: 'What should you measure on the candle?',
    body: paras([
      'The vessel, at its widest point, with everything on it that will be on it when it is packed. That means the lid on, the label applied and any dust cover or wax seal in place. A paper label adds very little, but a thick textured label, a wooden lid or a lid with a knob can add several millimeters in one direction and none in the other.',
      'Use calipers, not a tape measure. A tape laid around a jar gives you circumference, and dividing by 3.14 by hand is where a lot of errors start. Measure three or four jars from the same batch and take the largest, because glass and ceramic vessels vary from piece to piece more than the catalog dimension suggests.',
    ]) + table(MEASURE) + bullets([
      '<strong>Diameter at the widest point.</strong> On many tumblers that is a rolled lip at the rim or a heavy foot at the base, not the middle.',
      '<strong>Overall height.</strong> From the bench to the highest point of the closed lid, knob or wick.',
      '<strong>Weight when filled.</strong> A glass jar full of wax is far heavier than an empty sample suggests, and the wall and closure are chosen from this number.',
      '<strong>Anything that sticks out.</strong> Handles, hang tags, ribbon and wooden wick tabs all change the fit.',
    ]) },
  { mod: 'clearance', eyebrow: 'Clearance', h2: 'How much room should the tube leave?',
    body: paras([
      'For a rigid vessel, allow 1 to 2 mm over the widest measured diameter. That is enough for the jar to slide in under its own weight and little enough that it cannot rattle. A 3 inch (76 mm) jar wants a tube of about 77 to 78 mm internal diameter, not 80 mm.',
      'Length works differently. Add 2 to 5 mm over the overall height so the lid of the tube closes without pressing on the candle lid. If you plan a base disc, a top pad or a tissue wrap, add their thickness too. Tissue is thin, but two layers around a jar add about the same as the clearance you just allowed, so decide on it before the tube is sized, not after.',
      'Always specify internal diameter. The wall sits outside that number, and a 1.5 mm wall adds 3 mm to the outside diameter. If you need the outside to fit a display or a shipping carton, size the carton from the finished tube, not the jar. The guide to ' + a('wall thickness and tube construction', PAGES.materials.route) + ' explains how each wall class is built.',
    ]) },
  { mod: 'shapes', eyebrow: 'Odd shapes', h2: 'What about tapered, faceted or lidded vessels?',
    body: paras([
      'A round tube holds a round, straight-sided vessel best. Anything else needs a decision. A jar that tapers from a wide rim to a narrow base will be held at the rim and free at the base, so it can swing. A faceted or square jar touches the wall only at its corners.',
      'The fix is usually an insert rather than a tighter tube. A card collar or a die-cut base disc with a recess locates the narrow end and stops movement without forcing the wide end. For a square vessel, a square-section tube is often a better answer than a round one with packing in the gaps.',
    ]) + definitions([
      { term: 'Base disc', what: 'A board disc at the bottom of the tube, sometimes with a recess cut for the vessel foot.', why: 'It stops a tapered or footed jar sliding sideways and lifts it off the closure.' },
      { term: 'Collar insert', what: 'A short ring of board inside the tube at the narrow part of the vessel.', why: 'It takes up the gap on a tapered jar without changing the tube diameter.' },
      { term: 'Neck', what: 'An inner sleeve glued into the base that stands proud of it, over which the lid slides.', why: 'It sets how far the lid travels and gives a flush, even closing line.' },
    ]) },
  { mod: 'wall', eyebrow: 'Wall', h2: 'How thick should the wall be for a candle?',
    body: paras([
      'Thicker than most people expect. A filled jar candle is heavy for its size, and a paper tube that flexes when it is picked up feels cheap at once, even if nothing is damaged. At 2½ to 4 inch diameters, specify 1.5 mm or more. A thin 1.0 mm wall is fine for a small tin or a votive in the hand, and wrong for a large glass jar.',
      'The base carries the load. When a customer lifts a telescoping pack by the lid, the whole weight of the candle hangs on the friction between lid and base, and then on the joint at the bottom of the tube. A heavy jar in a base with a weak bottom disc is the classic failure: the pack is lifted, the bottom lets go, and the glass meets the floor. If the candle is heavy, ask for a reinforced base and test it by lifting the sample by the lid.',
    ]) },
  { mod: 'lid', eyebrow: 'Closure', h2: 'Telescoping lid or metal ends?',
    body: decision(CLOSE) + paras([
      'For most candle brands the telescoping lid is the right default, because a candle is usually bought as a gift and the opening matters. Ask for a lid friction that holds the base when the pack is lifted gently but still slides off without a fight. Our ' + a('kraft paper candle tubes with telescoping lids', '/product/kraft-paper-candle-tubes/') + ' are built this way, sized to the vessel.',
      'Metal ends close faster and hold harder, which suits tins and votives packed in volume. The trade is recyclability: a paperboard tube is accepted by many paper recycling programs, and a crimped metal end makes the pack harder to recycle unless it is removed.',
    ]) },
  { mod: 'inside', eyebrow: 'Heat and oil', h2: 'What happens to the candle inside a paper tube?',
    body: paras([
      'Two things affect the pack that a box designer for other products rarely meets: heat and fragrance oil. Common container waxes start to melt from roughly 115 to 125°F (46 to 52°C) depending on the blend, and they soften and lose their surface finish before that. A closed vehicle or an unshaded porch in summer can get hotter than that. The tube cannot cool the candle, so plan dispatch and packing around warm weather instead of expecting the pack to cope.',
      'Fragrance oil is the quieter problem. Oil on the outside of a jar from the filling line, or a pillar with oil on its surface, will wick into uncoated board and leave a dark stain that spreads through the print. Wipe vessels before packing. For pillars and other unlidded candles, ask for a coated or lined interior so the wax never touches bare board.',
    ]) },
  { mod: 'label', eyebrow: 'Labeling', h2: 'Where does the warning label go on a tube?',
    body: paras([
      'On the outside of the pack, where a shopper can read it before buying. The voluntary US standard for this is <a href="' + ASTM.url + '" target="_blank" rel="noopener">ASTM F2058 on candle fire safety labeling</a>, which says the warning goes on the unit of sale and must be visible at the point of sale. If the tube is the unit of sale, the warning belongs on the tube as well as on the jar inside it.',
      'Plan space for it in the artwork. On a round tube the warning, the net quantity and the barcode all want flat, readable panels, and a barcode wrapped around a small diameter can fail to scan. Which statements your market requires is your regulatory responsibility; we print what you supply, and we do not give legal advice on labels.',
    ]) },
  { mod: 'limits', eyebrow: 'Limitations', h2: 'What a paper candle tube cannot do',
    body: limitations([
      { what: 'It is not a shipping pack on its own.', detail: 'A telescoping lid can be knocked loose in a carrier network. Glass candles sent by post go inside a fitted outer carton.' },
      { what: 'It does not protect against heat.', detail: 'Board slows heat a little and that is all. A candle left in a hot vehicle will soften in any paper pack.' },
      { what: 'It cannot hide a loose fit.', detail: 'Packing paper in the gap works once, on a bench. On a production run it slows packing and still lets heavy jars move.' },
      { what: 'It cannot correct an inconsistent vessel.', detail: 'If the jars vary by 3 mm, the tube is sized to the largest and the smallest will move. Fix the vessel supply or add an insert.' },
      { what: 'Bare board does not resist fragrance oil.', detail: 'Uncoated kraft and white board stain where oil touches them. A coated or lined interior is needed for unlidded candles.' },
    ]) },
  { mod: 'order', eyebrow: 'Before you order', h2: 'How to size it and what to send for a quote',
    body: steps([
      '<strong>Fix the vessel.</strong> Confirm the jar, tin or mold you will use for the full run. Changing supplier later usually changes the diameter.',
      '<strong>Measure filled, finished samples.</strong> Lid on, label applied, at room temperature. Take the largest of several.',
      '<strong>Add clearance.</strong> 1 to 2 mm on diameter, 2 to 5 mm on height, plus any insert or wrap.',
      '<strong>Choose wall and closure.</strong> Use the weight of the filled candle and the way it is sold, in a shop or by post.',
      '<strong>Test a sample.</strong> Pack it, lift it by the lid, tip it end over end, and leave it a week to check for oil marks.',
    ]) + paras([
      'When you ask for a custom quote, send the vessel diameter and height you measured, the filled weight, the closure you prefer, any insert, the board color and the artwork plan including the warning panel. You can send those through the ' + a('candle tube packaging product page', PRODUCTS.candle.route) + ' and we will confirm the internal dimensions before anything is made.',
    ]) },
];

export const faqH2 = 'Candle tube sizing questions';
export const FAQS = [
  { q: 'Should I size the tube from the candle or from the jar?', a: ['From the jar, or from whatever vessel the wax sits in. The wax never touches the tube in a container candle, so its size is irrelevant. For a pillar with no vessel, size from the widest point of the wax itself.'] },
  { q: 'Can one tube size fit several of my candle sizes?', a: ['Only if the diameters are close, within 2 to 3 mm of each other. A shared diameter with different lengths is common and sensible. A shared tube with very different jars needs inserts, and those cost time on every pack.'] },
  { q: 'Does a candle tube need a lid insert or pad?', a: ['Not always. A jar with its own lid usually sits well against the tube lid with a few millimeters of headroom. A pillar or an open jar benefits from a thin top pad so the wick and the wax surface are not marked in transit.'] },
  { q: 'Will a round tube work for a square candle jar?', a: ['It will hold it, but the jar touches the wall only at its corners and can rotate. A square paper tube sized to the jar is usually the cleaner answer. If you want the round look, add a card insert to locate the corners.'] },
  { q: 'What diameter suits a typical tin candle?', a: ['Measure the lid rim, which normally overhangs the tin body by a millimeter or two. Small travel tins often sit in tubes well under 2½ inches, while larger tins move into the 3 inch range. The lid rim, not the label on the tin, sets the size.'] },
  { q: 'Is a black or white tube better for a candle?', a: ['It is a brand choice rather than a technical one. White board shows oil stains and handling marks sooner, so it needs clean packing. Through-colored black board hides scuffs at the edges, and kraft suits a natural or unbleached look.'] },
  { q: 'Can I pack a candle while the wax is still warm?', a: ['Wait until it has fully set and reached room temperature. Warm wax can shift if the jar is tipped, and warm glass can leave condensation inside a closed tube. A candle that has cured properly also gives you a true measurement for the next order.'] },
  { q: 'How do I stop a heavy candle from falling out of the base?', a: ['Ask for a reinforced bottom disc and a firmer friction fit between lid and base, then test by lifting the sample by the lid. If the base still feels insecure, add a ribbon or a printed band around the joint. Never rely on the lid alone to carry a large glass jar.'] },
  { q: 'Can a candle tube go straight into the mail?', a: ['Not for glass. The tube is a retail pack, and its lid can be pushed loose by impacts on the ends. Put the tube in a fitted carton with padding at both ends, and use the tube as the presentation layer the customer opens.'] },
  { q: 'Does a reed diffuser or wax melt pack size the same way?', a: ['The method is the same: measure the finished item at its widest and tallest point and add clearance. A diffuser bottle has a neck and reeds to allow for, so the height usually includes the cap or the reed bundle. Wax melts in a clamshell are sized from the clamshell, not the melts.'] },
  { q: 'Why does my sample fit but the production run feel tight?', a: ['Usually because the sample vessel was smaller than the average production vessel, or because the label or lid changed between the two. Measure several jars from the actual production batch. A tube made to the sample dimension inherits every variation in the jars.'] },
];

export const RELATED = [PRODUCTS.candle, PRODUCTS.white, PRODUCTS.kraft, PRODUCTS.luxury, PRODUCTS.square, PRODUCTS.cardboard];
export const sourcesLead = 'The sizing method here is our own production practice. The standard below covers the fire safety warning a candle pack carries.';
export const citations = [ASTM];
export const reviewer = null;
