import { table, paras, steps, bullets, decision, limitations } from '../../resource-page.js';
import { ORDERING, PRODUCTS, PAGES, a } from '../resources/_shared.js';

export const route = '/are-cardboard-tubes-durable/';
export const h1 = 'Are Cardboard Tubes Durable? How They Fail';
export const title = 'Are Cardboard Tubes Durable? How They Fail | The Tube Packaging';
export const description =
  'How strong a cardboard tube is on end, on its side and across a span, what damp air does to it, '
  + 'and how to test a sample before you order.';
export const published = '2027-01-01';
export const updated = '2027-01-01';
export const section = 'Materials';
export const about = ['Cardboard tubes', 'Crush strength', 'Paperboard and moisture'];
export const image = 'https://thetubepackaging.com/wp-content/uploads/2024/07/Round-Cardboard-Tubes-600x600.jpg';
export const excerpt =
  'A cardboard tube can carry a surprising load standing up and still dent under a thumb. Which way the '
  + 'force arrives, and how damp the board is, decide how long it lasts.';

export const answer =
  'Yes, when the wall suits the job and the board stays dry. A cardboard tube is strongest standing on '
  + 'end, weaker when squeezed from the side, and weakest when something hard presses on one small spot. '
  + 'A thicker wall helps in every direction. A wider diameter resists bending better but crushes more '
  + 'easily from the side. Water is the main thing that ends its life early.';

const IPC = {
  label: 'Institute of Paper Chemistry, Study of Fiber Tube and Core Performance, Project 2906, Report Two (1972)',
  url: 'https://repository.gatech.edu/server/api/core/bitstreams/15f3f513-7d7e-48db-b685-2fef2b77d683/content',
  note: 'measured end crush, side crush and bending strength of spiral-wound cores from 1.5 to 10 inches inside diameter',
};
const GATECH = {
  label: 'Georgia Institute of Technology, Effects of Moisture Content on Box Compression Strength',
  url: 'https://research.gatech.edu/sites/default/files/2021-06/effects-of-moisture-content-on-box-compression-strength.pdf',
  note: 'how the compression strength of kraft linerboard and corrugated boxes falls as relative humidity rises',
};

export const intro = [
  'You can stand a stack of books on a good cardboard tube, then put a dent in the same tube with your thumb. Both results are normal, and they explain why one buyer calls these tubes tough while another has a carton of flattened ones.',
  'This article looks at the directions a tube gets loaded from, what diameter and wall thickness each contribute, what humidity takes away, how long a tube lasts in real use, and a bench test you can run on a sample.',
];

const LOADS = {
  caption: 'How a cardboard tube behaves under each kind of load',
  cols: ['Load', 'Where you meet it', 'How the tube copes', 'What to change'],
  rows: [
    ['End load', 'Tubes stacked upright in a carton or on a shelf', 'Well. The whole ring of board shares the weight', 'Square-cut ends, then a thicker wall'],
    ['Side squeeze', 'Tubes lying in a pile, or strapped to a pallet', 'Moderately. The circle is pushed toward an oval', 'Thicker wall or a smaller diameter'],
    ['Bending', 'A long tube held up only at its ends', 'Well when wide, poorly when narrow', 'Larger diameter first, then a thicker wall'],
    ['Point load', 'A box corner, a thumb, a belt edge', 'Badly. A small patch of wall takes all of it', 'Thicker wall, or an outer carton'],
    ['End impact', 'A drop onto the rim', 'Poorly if empty at the mouth, better with a cap in place', 'A snug cap and space between cap and contents'],
  ],
};

const CHOOSE = {
  caption: 'Matching the wall to the life you expect',
  when: 'If the tube will…',
  rows: [
    ['sit on a retail shelf', '0.5 to 1.0 mm wall', 'Handling is light and a carton protects it in transit', 'Dents under a point load'],
    ['be opened daily for months', '1.0 to 1.5 mm wall with a laminated wrap', 'The rim and surface take the wear, so both need help', 'A film laminate makes recycling harder'],
    ['travel alone by courier', '1.5 mm wall or heavier', 'Nothing else is there to absorb knocks', 'The cap has to fit the finished tube'],
    ['carry a wound or hanging load', '3.0 mm wall and above', 'The load is constant, so the margin has to be larger', 'Needs testing at the real load and span'],
  ],
};

export const SECTIONS = [
  { mod: 'directions', eyebrow: 'Load', h2: 'How strong is a cardboard tube in each direction?',
    body: paras([
      'The wall is several plies of paperboard glued into a continuous ring. Push down on the end and every part of that ring works at once. Push on the side and you are bending the wall, which is a much easier way to defeat it. That is why strength has to be discussed by direction. A single strength figure for a tube tells you very little.',
    ]) + table(LOADS) + paras([
      'Most damage we would call a crushed tube starts as a point load. The wall buckles in one place, the circle is broken, and the next squeeze finishes it. A tube with a visible dent has already lost some of its side strength, even if it looks usable.',
    ]) },
  { mod: 'geometry', eyebrow: 'Dimensions', h2: 'Does a bigger tube mean a stronger tube?',
    body: paras([
      'Only in some directions. The Institute of Paper Chemistry tested spiral-wound cores with inside diameters of 1.5, 3, 6 and 10 inches (38, 76, 152 and 254 mm) in several wall thicknesses. Its <a href="' + IPC.url + '" target="_blank" rel="noopener">report on fiber tube and core performance</a> found that side crush strength fell as diameter grew and rose as the wall got thicker.',
      'Bending went the other way. Over a fixed span, strength rose roughly with the square of the inside diameter, and roughly in step with wall thickness. So going from a 2 inch to a 4 inch tube makes it about four times as hard to break across a gap, while doubling the wall only about doubles it.',
    ]) + bullets([
      '<strong>Long and unsupported?</strong> Spend on diameter before wall.',
      '<strong>Piled on its side?</strong> Spend on wall, and do not go wider than the contents need.',
      '<strong>Standing on end?</strong> Wall thickness helps, but an end that is not square wastes it by putting the load on one edge.',
    ]) + paras([
      'Those cores had walls of about 0.15 inch (3.8 mm) and up, which is heavier than most packaging. Use the trends and leave the exact ratios alone. For the ranges used on packs and mailers, see our ' + a('wall thickness classes and board types', PAGES.materials.route) + '.',
    ]) },
  { mod: 'damp', eyebrow: 'Moisture', h2: 'What does humidity do to a cardboard tube?',
    body: paras([
      'Paperboard takes up moisture from the air until it balances with the room. As it does, the bonds between fibers loosen and the board softens. You may not see any change, but the tube is weaker than it was in a dry room.',
      'The effect is well documented on other kraft board. A Georgia Tech note on <a href="' + GATECH.url + '" target="_blank" rel="noopener">moisture and compression strength</a> puts the change at about 10% of compression strength for every 10 points of relative humidity. It also cites an industry table in which corrugated boxes lose 32% at 80% relative humidity, compared with 50%. A wound tube is a different structure, so do not copy those numbers into a specification. Do expect the same direction of travel.',
      'Liquid water is worse. It enters fastest at the cut ends, where the plies are exposed like the pages of a book. The rim swells, the plies can separate, and the cap stops fitting. A tube that has been soaked will dry out, but it will not return to its original roundness or stiffness.',
    ]) + '<h3 class="ttp-cat__h3">Does a coating make it waterproof?</h3>' + paras([
      'No. A laminated wrap sheds splashes and resists scuffs on the outside, and a lined interior slows moisture from inside. Neither one seals the raw edge at each end. Treat a coated tube as splash resistant and keep it off a wet floor.',
    ]) },
  { mod: 'life', eyebrow: 'Lifespan', h2: 'How long does a cardboard tube last?',
    body: paras([
      'Indoors, kept dry and out of direct sun, a plain tube can sit for years without losing its shape. Time alone does little to it. Use is what wears it out, and the wear shows up in a predictable order: the rim first, then the lid fit, then the surface, and the body of the wall last.',
      'A mailing tube can often be used again if it is still round and the caps still grip. Check the rim and run your hand along the body for soft spots. Any soft spot means the plies have begun to part, and that tube should go to recycling instead of back into the mail.',
      'Loads that never come off are a separate case. Board under a constant weight slowly gives, a behavior called creep, and changing humidity speeds it up. A tube that holds a weight for an hour has not shown that it will hold it for a year. For rolls of film, fabric or paper left on a rack, look at ' + a('industrial tubes built to carry load', PRODUCTS.industrial.route) + ' and test at the full weight.',
    ]) },
  { mod: 'choose', eyebrow: 'Specification', h2: 'Which wall suits which job?',
    body: decision(CHOOSE) + paras([
      'Our view is that buyers overspend on wall for shelf packs and underspend on it for mailers. A lip balm tube traveling in a display carton does not need 2 mm of board. A single print going across the country does, because the tube is the only protection it has.',
      'What sits inside matters too. Contents that fill the bore support the wall from within, while an empty or half-filled tube has to hold its own shape. Our article on ' + a('packing a rolled poster for mailing', '/how-to-pack-a-poster-in-a-mailing-tube/') + ' covers padding at the ends, which is where loose contents do their damage.',
    ]) },
  { mod: 'test', eyebrow: 'Testing', h2: 'How to test a sample tube yourself',
    body: paras([
      'You do not need a lab to rule out a weak specification. You need three or four identical samples, a bathroom scale, a flat board and the product that will go inside. Run the steps in order, since the later ones destroy the sample.',
    ]) + steps([
      '<strong>Check it is round.</strong> Measure the inside diameter in two directions at right angles. A clear difference means it was squeezed before you started.',
      '<strong>Stand it up.</strong> Put the tube on a flat table and look for light under the rim. A tube that rocks will fail early under an end load.',
      '<strong>Load the end.</strong> Lay the board on top and add weight in stages up to the stack you expect, plus a margin. Keep your feet and hands clear, and stop if the wall wrinkles.',
      '<strong>Squeeze the side.</strong> Lay a fresh sample on the scale and press down with the flat board. Note the reading at which the tube stops springing back.',
      '<strong>Drop it packed.</strong> Fill and cap a sample, then drop it on its side and on each end from waist height. Open it and inspect the product first and the tube second.',
      '<strong>Repeat in damp air.</strong> Leave a sample overnight in a steamy bathroom, away from standing water, and repeat the side squeeze. The gap between the two readings is your warning.',
    ]) + paras([
      'This compares one tube with another. It does not produce a rated load, and you should not publish it as one.',
    ]) },
  { mod: 'limits', eyebrow: 'Limitations', h2: 'Where a cardboard tube is the wrong choice',
    body: limitations([
      { what: 'Outdoors, for any length of time.', detail: 'Rain, dew and wet ground all reach the cut ends. Use plastic or metal if the tube has to live outside.' },
      { what: 'Anything that holds people up.', detail: 'Do not use packaging tubes for seating, shelving above head height or play equipment. They are not rated for it.' },
      { what: 'Wet rooms and ice.', detail: 'Condensation softens the wall from the outside in, and a laminated wrap only delays it.' },
      { what: 'Products that are squeezed out.', detail: 'A paper tube is rigid. Creams, gels and lotions need a flexible plastic tube.' },
      { what: 'Loads you have not tested.', detail: 'Board grade, glue and winding all change the result, so two tubes with the same dimensions can perform differently.' },
    ]) },
  { mod: 'order', eyebrow: 'Before you order', h2: 'What to tell us about the load',
    body: paras([
      'Dimensions alone do not say what the tube has to survive. Send the internal diameter and length, the filled weight, whether the tubes will stand or lie down, how many layers go in a stack, and whether any of it happens in a damp warehouse. Mention it if the tube will ship without an outer carton.',
      ORDERING.samples + ' Ask for the wall you think you need and one step heavier, then put both through the bench test. With those answers in hand, ' + a('request a custom tube quote', '/contact-us/') + ' and the wall can be specified from the job it has to do.',
    ]) },
];

export const faqH2 = 'Cardboard tube strength questions';
export const FAQS = [
  { q: 'How much weight can a cardboard tube hold?', a: ['It depends on the wall, the diameter, the board grade and the direction of the load, so no single figure is safe to quote. Standing upright on square ends, a tube holds far more than it does lying down. Test a sample at your real load with a margin on top.'] },
  { q: 'Why are round tubes stronger than square ones?', a: ['A round wall has no corners or flat panels, so a squeeze spreads around the ring. A square tube has flat faces that bow inward under pressure. Square tubes still make sense for display, because they do not roll off a shelf.'] },
  { q: 'Can I make a cardboard tube stronger at home?', a: ['Yes. Glue a second tube snugly inside the first, or wrap the outside with several layers of kraft paper and white glue. Filling the tube so the wall is supported from within also helps. Let any glue dry fully, because damp board is weaker than it was before you started.'] },
  { q: 'Can a dented cardboard tube be repaired?', a: ['You can push the dent out from inside with a dowel and use the tube for storage or crafts. The plies at the dent have already bent and partly separated, so that spot stays weak. Do not mail anything valuable in it.'] },
  { q: 'Is a cardboard tube stronger than a PVC pipe?', a: ['No. PVC is tougher, unaffected by water and better outdoors. Cardboard is lighter, easy to cut and print, and widely recyclable when it is plain paper. For packaging, those qualities usually matter more than raw strength.'] },
  { q: 'Do cardboard tubes attract insects or mold?', a: ['Dry board is a poor home for either. Mold needs moisture, so it appears on tubes stored against damp walls or directly on concrete floors. Keep them on a pallet or shelf with some air around them, and throw out any that smell musty.'] },
  { q: 'Should tubes be stored standing up or lying down?', a: ['Standing up is better for short tubes, since the end is the strong direction. Long, narrow tubes can lean and take a bow, so lay them flat on full support and keep the pile low. Do not rest them across two narrow bars for months.'] },
  { q: 'Does heat damage a cardboard tube?', a: ['Ordinary room and delivery-truck temperatures do not harm the board itself. Long spells of hot, dry air can make it brittle and loosen some adhesives. Keep tubes away from heaters, and never near a flame, because paperboard burns.'] },
  { q: 'Will a printed wrap make the tube stronger?', a: ['Slightly, because it adds a layer of paper and covers the outer seam. Its main job is appearance and scuff resistance. If you need more crush resistance, add thickness to the wound wall.'] },
  { q: 'Are recycled-fiber tubes weaker than virgin-fiber tubes?', a: ['Recycled fibers are generally shorter, so a recycled board can test lower than virgin kraft at the same thickness. Mills and tube makers compensate with board grade and extra plies. Judge the finished tube by testing it.'] },
  { q: 'Do the end caps add strength?', a: ['They help at the mouth. A snug cap or plug holds the rim round, which is the part most easily crushed. It does little for the middle of a long tube, where only diameter and wall thickness count.'] },
];

export const RELATED = [PRODUCTS.cardboard, PRODUCTS.industrial, PRODUCTS.large, PRODUCTS.shipping, PRODUCTS.kraftMail, PRODUCTS.poster];
export const sourcesLead = 'The strength trends and humidity figures in this article come from the two documents below. Neither one tested our tubes, so use them as background and test your own sample.';
export const citations = [IPC, GATECH];
export const reviewer = null;
