import { table, paras, steps, bullets, decision, limitations, definitions } from '../../resource-page.js';
import { ORDERING, PRODUCTS, PAGES, a } from '../resources/_shared.js';

export const route = '/how-to-fill-paper-push-up-tubes/';
export const h1 = 'How to Fill Paper Push-Up Tubes With Balm or Deodorant';
export const title = 'How to Fill Paper Push-Up Tubes | The Tube Packaging';
export const description =
  'How to fill paper push-up tubes with balm or deodorant: formulas that suit paper, pour '
  + 'temperatures, a seal layer, and fixes for leaks and sinkholes.';
export const published = '2026-12-04';
export const updated = '2026-12-04';
export const section = 'Cosmetics';
export const about = ['Push-up paper tubes', 'Lip balm filling', 'Solid deodorant'];
export const image = 'https://thetubepackaging.com/wp-content/uploads/2024/07/Paper-Lip-Balm-Tubes-600x600.jpg';
export const excerpt =
  'A paper push-up tube is filled differently from a plastic twist-up. Pour cooler, seal the base '
  + 'with a first layer, and choose a formula firm enough to be pushed by a finger.';

export const answer =
  'Seat the push-up disc firmly at the bottom, stand the tubes upright in a tray, and pour a thin '
  + 'first layer at about 140°F (60 °C) or below so it seals the disc. Let it half set, then fill '
  + 'in one or two more pours and top up any sinkhole. Only firm, water-free formulas belong in a '
  + 'paper push-up tube.';

const FAO = {
  label: 'FAO/WHO JECFA, Beeswax: Chemical and Technical Assessment (65th meeting)',
  url: 'https://www.fao.org/fileadmin/templates/agns/pdf/jecfa/cta/65/beeswax.pdf',
  note: 'physical properties of beeswax, including the 62 to 65 °C melting range used for the pour temperatures in this article',
};

const FDA = {
  label: 'US FDA, Small Businesses and Homemade Cosmetics: Fact Sheet',
  url: 'https://www.fda.gov/cosmetics/resources-industry-cosmetics/small-businesses-homemade-cosmetics-fact-sheet',
  note: 'labeling, safety and MoCRA obligations for small cosmetic makers, and how intended use decides whether a product is a cosmetic or a drug',
};

export const intro = [
  'You switched from plastic twist-up sticks to paper tubes, poured your first batch the way you always have, and got a mess: balm seeping out under the base, a crater in the top of every stick, oily rings on the kraft. None of that means paper tubes do not work. It means a paper push-up tube is filled differently.',
  'This article covers how the tube works, which formulas suit it, the diameters that match each product, the pour temperatures and sequence, the usual faults and their fixes, where the label goes, and what the format cannot do.',
];

const SIZES = {
  caption: 'Push-up paper tube sizes by product',
  cols: ['Product', 'Internal diameter', 'Formula type', 'What to check'],
  rows: [
    ['Lip balm', '¾ inch (19 mm)', 'Firm wax and butter balm', 'That the stick does not crumble when pushed past the rim'],
    ['Lipstick', '1 inch (25 mm)', 'Firm wax and pigment', 'Pigment settling during a slow cool'],
    ['Solid perfume', '¾ inch (19 mm)', 'Wax and oil with fragrance', 'Fragrance loss if poured too hot'],
    ['Deodorant stick', '1¼ to 1¾ inches (32 to 44 mm)', 'Butter, oil, wax and powder', 'Powder settling to the base before it sets'],
    ['Lotion or body bar', '1¼ to 1¾ inches (32 to 44 mm)', 'High-wax butter blend', 'Softening in a warm bathroom'],
  ],
};

const FAULTS = {
  caption: 'Common filling faults and what to change',
  when: 'If you are seeing…',
  rows: [
    ['balm leaking under the push-up disc', 'A cool, thin sealing pour first', 'A layer that sets on contact plugs the gap around the disc before the hot bulk arrives', 'A disc that is not seated flat will leak whatever you pour'],
    ['a sinkhole or crater in the top', 'A second top-up pour once the first has set', 'Wax shrinks as it cools, and the center sets last', 'Topping up too early just makes a deeper crater'],
    ['an air tunnel down the middle', 'Three smaller pours, each allowed to cool', 'Each layer shrinks on its own instead of pulling a void through the whole stick', 'Layers poured too cold may not bond and can split'],
    ['oil rings or dark patches on the outside', 'A firmer formula, or a coated or lined board', 'Free oil wicks into uncoated paperboard over days', 'A coating changes how the pack sits in the paper stream'],
    ['a stick that snaps when pushed up', 'Less wax, more butter or oil', 'An over-firm stick breaks at the rim instead of gliding', 'Softer formulas sag in heat; test both ends'],
  ],
};

export const SECTIONS = [
  { mod: 'mechanism', eyebrow: 'The format', h2: 'How does a paper push-up tube work?',
    body: paras([
      'A paper push-up tube is a short wound paperboard body with a loose disc inside it and a lid on top. In the basic version there is no screw. The user presses on the disc from underneath with a finger, and the stick rides up. That is the whole mechanism, and most filling problems come from forgetting how simple it is.',
      'Three things follow from it. The disc has to make a reasonable seal against the inside wall, because liquid balm will find any gap. The stick cannot be wound back down, so the user pushes up only what they need. And the stick has to be firm enough to be shoved from behind without bending or crumbling. Our ' + a('paper lip balm tubes with push-up bases', PRODUCTS.lipBalm.route) + ' are built around that disc, and the choice between a paperboard disc and a plastic screw base is one to settle before the order, not after.',
    ]) + definitions([
      { term: 'Push-up disc', what: 'The flat base inside the tube that the user presses to raise the stick.', why: 'It is the only seal at the bottom of the pack while the balm is liquid.' },
      { term: 'Seal pour', what: 'A thin first layer poured cool enough to set almost on contact.', why: 'It closes the gap around the disc before the main fill can run out under it.' },
      { term: 'Top-up pour', what: 'A small second pour into the hollow that forms as the first fill shrinks.', why: 'It gives a flat, full top instead of a crater the customer sees on first opening.' },
    ]) },
  { mod: 'formula', eyebrow: 'Formula', h2: 'Which formulas can go in a paper tube?',
    body: paras([
      'Only anhydrous ones, meaning formulas with no water in them. Paperboard absorbs moisture, swells and loses strength, and an emulsion will soak the wall from the inside. Tube suppliers say the same thing plainly: paper push-up tubes are for solid, water-free products. Creams and lotions need a squeeze tube, and soft balms that cannot hold a stick shape belong in a jar.',
      'Within the anhydrous group, firmness is what decides it. A balm that glides out of a plastic twist-up because the screw drives it evenly may fold over in a paper tube, because a finger pushes harder in the middle than at the edges. Most makers moving to paper raise the wax share a little and test again. Deodorant is harder still, because the powder load makes the stick brittle; the ' + a('deodorant paper tubes with screw bases', PRODUCTS.deodorant.route) + ' exist partly because a wider deodorant stick is easier to advance with a screw than with a thumb.',
    ]) + bullets([
      '<strong>Good in paper:</strong> beeswax or plant-wax lip balm, solid perfume, lotion bars, firm body balms and wax-based deodorant sticks.',
      '<strong>Marginal:</strong> very high-oil balms and anything that softens below body temperature. They work in cool climates and fail in a parked car.',
      '<strong>Not for paper:</strong> lotions, creams, gels, liquid lip gloss and anything containing water or alcohol in quantity.',
    ]) },
  { mod: 'size', eyebrow: 'Sizing', h2: 'What diameter suits each product?',
    body: table(SIZES) + paras([
      'Size the tube to the stick you want the customer to hold, not to the volume you want to sell. A ¾ inch (19 mm) lip balm stick feels normal on the lips; a wider one feels like a deodorant. If you need more product, make the tube taller rather than wider. The ' + a('tube diameter and length reference', PAGES.sizes.route) + ' covers the stock range if your product sits between the rows above.',
      'Fill weight is something you measure, not something you read off a tube. A paper push-up tube has no fill line, and formulas differ in density, so pour ten tubes, weigh them, and use that figure on your label.',
    ]) },
  { mod: 'temperature', eyebrow: 'Temperature', h2: 'What temperature should you pour at?',
    body: paras([
      'Cooler than you would pour into plastic. Makers of kraft push-up tubes ask for roughly 131 to 140°F (55 to 60 °C) at the pour, and they give two reasons: a cooler pour leaks less at the disc, and it leaves fewer divots and tunnels as the stick shrinks.',
      'Those figures make sense once you know where beeswax melts. The <a href="' + FAO.url + '" target="_blank" rel="noopener">FAO/WHO assessment of beeswax</a> gives its melting range as 62 to 65 °C, which is about 144 to 149°F. A beeswax balm poured at 140°F (60 °C) is already on the edge of setting, so the seal layer grabs the disc and the wall almost at once. The main fill can go a few degrees warmer so it flows and bonds to the seal layer. Plant waxes and butters melt at different points, so take the temperature of your own blend where it starts to cloud, and work just above that.',
      'Fragrance and essential oils are the other reason to stay cool. Every degree above what the pour needs drives off some of the scent you paid for.',
    ]) },
  { mod: 'method', eyebrow: 'Method', h2: 'How to fill a batch, step by step',
    body: steps([
      '<strong>Seat every disc.</strong> Push each disc to the bottom of its tube with a blunt rod such as a chopstick, flat and with the waxed face up if it has one. A tilted disc leaks.',
      '<strong>Stand the tubes in a tray.</strong> Use a filling tray made for the tube you bought, because tubes that look alike can differ slightly in diameter. Push each tube fully into the tray so nothing runs down the outside.',
      '<strong>Bring the batch to temperature.</strong> Melt fully, stir, then let it fall to the pour temperature for your blend while stirring so powders and pigments stay suspended.',
      '<strong>Pour the seal layer.</strong> Fill about a tenth of each tube at the cool end of your range. Work along the whole tray, then let the layer half set.',
      '<strong>Pour the main fill.</strong> Bring the tubes up to just below the rim in one or two further pours, letting each layer cool a little before the next.',
      '<strong>Top up the sinkhole.</strong> When the stick has set and a hollow has formed in the center, fill it with a small pour of warm balm so the top sits flat with the rim.',
      '<strong>Cool, then cap.</strong> Let the tubes set completely before the lids go on, then check a few by pushing the disc to confirm the stick moves as one piece.',
    ]) + paras([
      'Many makers chill balms quickly because slow cooling can make shea butter grainy. If you do, let the tubes come back to room temperature before capping and labeling. Cold board straight from a fridge collects condensation, and wet kraft marks and swells.',
    ]) },
  { mod: 'faults', eyebrow: 'Troubleshooting', h2: 'Why does the stick leak, sink or stain?',
    body: decision(FAULTS) + paras([
      'Change one thing at a time. If you lower the pour temperature and change the wax ratio in the same batch, you will not know which fixed the leak, and the next batch in a hot week will tell you the hard way.',
      'Kraft also moves with the weather. Paperboard swells in humid air and shrinks in dry air, so a lid that fits loosely in winter can bind in summer. That is normal for the material, and it is why a pack stored in a steamy bathroom ages faster than one kept in a drawer.',
    ]) },
  { mod: 'labels', eyebrow: 'Labeling', h2: 'Where do the label and the rules come in?',
    body: paras([
      'Put the label on the body, not the lid, and leave the bottom clear so the finger can reach the disc. A wrap label should stop short of the shoulder where the lid slides over, or the lid will scuff its edge every time it is opened. If you would rather skip labels altogether, the ' + a('guide to printing on paper tubes', PAGES.printing.route) + ' explains how artwork is printed onto the wrap before the tube is wound.',
      'What goes on that label is your regulatory responsibility, not a property of the pack. The <a href="' + FDA.url + '" target="_blank" rel="noopener">FDA fact sheet for small cosmetic businesses</a> sets out the basics in the United States: the label must identify the business, ingredients use their common or usual names, and packaging must not be deceptive. It also explains that intended use decides whether a product is a cosmetic, a drug or both. A deodorant that only claims to reduce odor is treated differently from one that claims to stop sweating, so settle the claims before the artwork.',
    ]) },
  { mod: 'limits', eyebrow: 'Limitations', h2: 'What a paper push-up tube cannot do',
    body: limitations([
      { what: 'It cannot hold anything with water in it.', detail: 'Emulsions soften and swell the board from the inside. Use a plastic squeeze tube.' },
      { what: 'It cannot retract the stick.', detail: 'Once pushed up, the product stays up. Users who over-push will get balm on the lid.' },
      { what: 'It is not a barrier pack.', detail: 'Uncoated board does not stop oil migration, moisture or scent loss over a long shelf life. A coated or lined board helps, at some cost to the all-paper story.' },
      { what: 'It does not survive heat better than plastic.', detail: 'A balm that melts in a car melts in any tube, and in paper the liquid can run out past the disc.' },
      { what: 'It is not a mailer.', detail: 'A thin-wall push-up tube is a retail pack. Shipped loose it needs an outer carton or mailer.' },
    ]) },
  { mod: 'quote', eyebrow: 'Before you order', h2: 'What to send for a custom quote',
    body: paras([
      'Pour a test batch in a few sample tubes before you commit to a printed run, and leave some on a sunny windowsill and some in a cool drawer for a week. Then check that the disc held, the top stayed flat, nothing stained the outside, and the stick still pushes up cleanly. ' + ORDERING.samples,
      'When you are ready, send the product, the formula type (balm, deodorant, solid perfume), the internal diameter and length you tested, the fill weight, whether you want a paperboard disc or a screw base, kraft or white board, and whether the artwork is printed on the tube or applied as a label. You can send those details through our ' + a('quote request and contact page', '/contact-us/') + ' and we will confirm the specification before anything is made.',
    ]) },
];

export const faqH2 = 'Push-up tube filling questions';
export const FAQS = [
  { q: 'Can I fill paper push-up tubes with a pipette?', a: ['Yes, and for small batches it is the easiest way to control a thin seal layer. Keep the pipette warm, because balm sets inside a cold one, and refill it often so the balm in it stays close to your pour temperature.'] },
  { q: 'Do paper lip balm tubes need a filling tray?', a: ['Not strictly, but a tray keeps every tube upright and level, which matters because a tilted tube sets with a sloped top. It also lets you pour a full row at once, so each layer cools at the same rate. Buy the tray to match your tube, since diameters vary between makers.'] },
  { q: 'How do I fill paper tubes without staining the outside?', a: ['Pour into the center of the opening and wipe any drip from the spout before it reaches the next tube. Seat the tubes fully in the tray so a spill cannot run down the wall. A wipe with a dry cloth while the drip is still soft removes most of it; once it soaks in, it stays.'] },
  { q: 'Can I reuse a paper push-up tube?', a: ['Generally no. Oil soaks into the inside of the board and the disc loosens with use, so a refilled tube is more likely to leak and stain. For a refill program, a metal tin or a thicker reusable outer works better.'] },
  { q: 'Will a paper tube keep lip balm fresh as long as plastic?', a: ['Not always. Uncoated paperboard is not a barrier against air and moisture, so scent and oils can fade sooner on a long shelf life. For products expected to sit in stock for many months, ask about a coated or lined board and test a sample over the same period.'] },
  { q: 'What wax works best in paper push-up tubes?', a: ['Beeswax is the most forgiving because it sets firmly and fairly quickly. Plant waxes such as candelilla are harder and need less in the blend, while soy and other soft waxes often need help from a firmer wax to hold a stick shape. Whatever you use, test the push-up on a warm day.'] },
  { q: 'Why does my balm slide down when I push the disc?', a: ['Usually the stick has not bonded to the disc or to the wall, so it moves as a loose plug. A seal layer poured too cold to bond, or a waxy disc face pointing the wrong way, are the usual causes. Pouring the first layer slightly warmer often cures it.'] },
  { q: 'Can I put a paper deodorant tube in the fridge to set it?', a: ['Briefly, yes, and quick cooling can give a smoother texture with butters. Let the tubes warm to room temperature before you cap and label them, so condensation does not form on the board and loosen the labels.'] },
  { q: 'Do paper push-up tubes come with lids?', a: ['Most do. A slip-on lid keeps the stick clean between uses. Because paperboard swells and shrinks with humidity, a lid can feel tighter or looser from season to season, so check the fit on samples stored in the conditions your customers will use.'] },
  { q: 'Is a paper lip balm tube recyclable?', a: ['The paperboard body is, where your local program accepts paperboard, but one coated in balm may be refused, so tell customers to use the stick up first. A plastic screw base or a plastic-coated board makes the pack harder to recycle, so specify those only if the product needs them.'] },
  { q: 'How full should I fill a push-up tube?', a: ['Fill to just below the rim and top up the center hollow so the surface sits flat. A domed top gets crushed by the lid and smears the inside of it, while a low fill makes the pack look short-weighted when the customer opens it.'] },
];

export const RELATED = [PRODUCTS.lipBalm, PRODUCTS.deodorant, PRODUCTS.cosmetic, PRODUCTS.kraft, PRODUCTS.white];
export const sourcesLead = 'The filling method here is general production practice for push-up tubes. The references below cover the melting range of beeswax and the US rules for small cosmetic makers.';
export const citations = [FAO, FDA];
export const reviewer = null;
