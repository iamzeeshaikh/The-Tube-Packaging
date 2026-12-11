import { table, paras, steps, bullets, decision, limitations } from '../../resource-page.js';
import { SOURCES, PRODUCTS, PAGES, a } from '../resources/_shared.js';

export const route = '/squeeze-tube-materials-pe-pbl-abl/';
export const h1 = 'Squeeze Tube Materials: PE, PBL or ABL Laminate?';
export const title = 'Squeeze Tube Materials: PE, PBL or ABL | The Tube Packaging';
export const description =
  'How to choose between extruded PE, plastic barrier laminate and aluminum barrier laminate '
  + 'tubes, and what each does to shelf life, feel, print and recycling.';
export const published = '2026-12-11';
export const updated = '2026-12-11';
export const section = 'Cosmetics';
export const about = ['Squeeze tube materials', 'Barrier laminate tubes', 'Cosmetic packaging'];
export const image = 'https://thetubepackaging.com/wp-content/uploads/2024/07/Skincare-Tubes-600x600.jpg';
export const excerpt =
  'Two squeeze tubes can look identical on the shelf and behave nothing alike. The wall material '
  + 'decides shelf life, how the tube feels in the hand, how it prints and where it ends up.';

export const answer =
  'Most creams, lotions and gels belong in an extruded polyethylene tube, which springs back and '
  + 'recycles most simply. Choose a plastic barrier laminate (PBL) when the formula loses fragrance '
  + 'or reacts to oxygen. Choose an aluminum barrier laminate (ABL) only for the most sensitive '
  + 'formulas, accepting a tube that stays flat and is hard to recycle.';

const APR = {
  label: 'Association of Plastic Recyclers, APR Design Guide',
  url: 'https://plasticsrecycling.org/apr-design-guide/',
  note: 'how North American recyclers classify design features of plastic packaging, including squeeze tubes, as preferred, detrimental or non-recyclable',
};

export const intro = [
  'You have a formula that works, a fill volume and a tube diameter. Then the supplier asks whether you want PE, PBL or ABL, and the answer changes how long the product keeps, how the tube feels after the third squeeze, how sharp the artwork looks and whether the empty tube can be recycled. Pick by price alone and you can end up with a serum that browns on the shelf.',
  'This article explains how each wall is built, what a barrier actually stops, why some tubes spring back and others stay flat, how the material changes the print, and which builds are easiest to recycle. It ends with a test sequence and a list of what to send for a custom quote, so you can specify the wall before you commit to a printed run.',
];

const MATERIALS = {
  caption: 'Squeeze tube wall builds compared',
  cols: ['Wall build', 'How it is made', 'Barrier', 'After squeezing', 'Recycling'],
  rows: [
    ['Extruded LDPE', 'One layer extruded as a sleeve, no seam', 'Good against water loss, weak against oxygen and scent loss', 'Springs back fully', 'Simplest; one polymer family'],
    ['Extruded HDPE or blend', 'One layer, stiffer resin', 'Slightly better than LDPE, still not an oxygen barrier', 'Springs back, feels firmer', 'Simplest; one polymer family'],
    ['Coextruded with EVOH', 'Five layers extruded together, EVOH in the core', 'Good oxygen barrier while it stays dry', 'Springs back', 'Depends on the EVOH share; check the recycler rules'],
    ['PBL laminate', 'Flat laminated web rolled and welded along a side seam', 'EVOH layer blocks oxygen and holds fragrance', 'Mostly springs back', 'Harder; layers of different plastics'],
    ['ABL laminate', 'Flat web with a thin aluminum foil layer, side seam', 'Highest barrier to oxygen, light and moisture', 'Stays flat (dead fold)', 'Hardest; foil and plastic cannot be separated'],
  ],
};

const CHOOSE = {
  caption: 'Matching the wall to the formula',
  when: 'If you are filling…',
  rows: [
    ['a body lotion, hand cream or shower gel', 'Extruded LDPE or PE blend', 'Water-based formulas mostly need protection from drying out, which PE gives', 'A soft wall can feel cheap on a large tube; ask for a blend if it does'],
    ['a fragranced cream or one with essential oils', 'PBL, or coextruded PE with EVOH', 'The barrier layer holds scent that would slowly pass through plain PE', 'Higher cost than a mono-layer tube for the same size'],
    ['a vitamin C serum, retinol or other oxygen-sensitive active', 'ABL, or PBL after a stability test', 'Foil gives the highest barrier and the dead fold stops air being drawn back in', 'The tube creases and stays creased; some buyers read that as damage'],
    ['a sample or travel size', 'Extruded PE in a small diameter', 'Short use period, so a barrier rarely earns its cost', 'Very small diameters limit how much text fits on the print'],
    ['a range with a recycling claim on pack', 'Mono-material PE body with a PE or PP cap', 'One polymer family is what recyclers are set up for', 'Collection is not universal, so word any claim with care'],
  ],
};

export const SECTIONS = [
  { mod: 'builds', eyebrow: 'The builds', h2: 'What are squeeze tubes actually made of?',
    body: paras([
      'A squeeze tube is made one of two ways, and everything else follows from that. An <strong>extruded</strong> tube is pushed out of a die as a plastic sleeve with no seam, cut to length, and given a molded shoulder and neck. A <strong>laminated</strong> tube starts as a flat printed web of several bonded layers, which is rolled into a cylinder and welded along a side seam before the shoulder goes on.',
      'Extruded tubes are usually polyethylene: soft LDPE, stiffer HDPE, or a blend of the two, with polypropylene used for some slim cosmetic formats. Published patent examples put the wall of a multilayer extruded tube at roughly 0.2 to 0.6 mm. Laminate webs from the large tube makers run at around 200 to 350 microns, and in an aluminum laminate the foil itself is only 9 to 12 microns thick. That thin foil layer does most of the protecting.',
      'None of these is a paper tube. A wound paperboard wall does not deform to dispense, so anything squeezed out goes in plastic. If you are still deciding between the two formats, our ' + a('paper and plastic tube comparisons', PAGES.comparisons.route) + ' cover that choice first.',
    ]) },
  { mod: 'compare', eyebrow: 'Side by side', h2: 'How the five common builds compare',
    body: table(MATERIALS) + paras([
      'Plain PE is a good water vapor barrier, which is why a lotion in an LDPE tube does not dry out on the shelf. It is a poor oxygen barrier and it lets some fragrance and essential oil pass through or soak into the wall over months. If your formula is not affected by either, you do not need a barrier layer.',
      'Coextruded tubes with an EVOH core sit between the two worlds. They give an extruded body with no seam, printable all the way around, with a real oxygen barrier. The catch is that EVOH loses barrier as it absorbs moisture, which is why it is always buried between layers of PE rather than used on its own.',
    ]) },
  { mod: 'barrier', eyebrow: 'Barrier', h2: 'Does your formula need a barrier at all?',
    body: paras([
      'Less often than you might think. Most hand creams, body lotions, cleansers and hair gels are formulated to be stable in air and are used up within a few months of opening. For those, a mono-layer PE tube with a good cap does the job, and a barrier laminate only adds cost and makes the empty tube harder to recycle.',
      'The formulas that do need one share a few traits. Look for these before you pay for a barrier:',
    ]) + bullets([
      '<strong>Oxygen-sensitive actives.</strong> Vitamin C (ascorbic acid), retinoids and some botanical extracts discolor or lose strength when air reaches them.',
      '<strong>Heavy fragrance or essential oils.</strong> Plain PE absorbs and lets through some aroma compounds, so a scented product can smell weaker at month nine than at month one.',
      '<strong>Long shelf life before opening.</strong> A product that may sit in a warehouse and on a shelf for a year or more has more time to lose water, scent or activity.',
      '<strong>Ingredients that attack PE.</strong> Some solvents and high levels of certain oils can soften or stress-crack a polyethylene wall, which a laminate with a different inner layer may resist.',
    ]) + paras([
      'For serums and treatment products, the ' + a('skincare tubes for serums and creams', '/product/skincare-tubes/') + ' page shows the narrow-orifice formats these formulas usually go into. Your formulator should decide whether the formula is oxygen-sensitive.',
    ]) },
  { mod: 'feel', eyebrow: 'Feel', h2: 'Why do some tubes spring back and others stay flat?',
    body: paras([
      'Squeeze an LDPE tube and let go, and it pops back to round, pulling air in through the orifice as it does. Squeeze an ABL tube and it stays where you left it. The foil layer holds the crease, which the industry calls dead fold.',
      'Dead fold matters for more than feel. Because a foil tube does not suck air back in, the product left inside meets less fresh oxygen after each use, which is part of why ABL suits sensitive actives. The cost is appearance: after a week in a bathroom the tube looks crumpled. PBL keeps most of the spring of a plastic tube and still carries a barrier, which is why many skincare brands settle on it.',
      'Wall stiffness matters too. A soft LDPE wall is easy for a child or an older user to squeeze but can look limp on a large tube. HDPE or a blend stands up better and dispenses thick creams with more control. For an everyday body product, the ' + a('flip-top lotion tubes in PE', PRODUCTS.lotion.route) + ' are built around that softer, springy wall.',
    ]) },
  { mod: 'print', eyebrow: 'Print', h2: 'How does the wall material change the print?',
    body: paras([
      'An extruded tube is decorated after it is formed. The finished sleeve is slid onto a mandrel and rolled against offset or silkscreen rollers, then foil or varnish can be added. With no seam, the artwork can run all the way around. The limit is fine detail: offset on a curved, soft body holds bold color and clean type well but is not the route for photographic images.',
      'A laminated tube is printed flat on the web before it is rolled, much like a label, so it can carry finer detail and photographic artwork. The trade-off is the side seam. On most laminate tubes there is a narrow strip along the weld that is left unprinted, and your artwork has to allow for it rather than run a design across the join. Ask for the seam position on the dieline before layout starts.',
    ]) },
  { mod: 'choose', eyebrow: 'Choosing', h2: 'Which material should you choose?',
    body: decision(CHOOSE) + paras([
      'If two rows seem to fit, start with the simpler build and test it. It is easier to move up to a barrier after a failed stability test than to justify a foil tube you never needed. Whatever you choose, confirm the diameter and cap combination is available in that wall material before you plan the run, because not every size exists in every build.',
    ]) },
  { mod: 'recycle', eyebrow: 'Recycling', h2: 'Which squeeze tubes can actually be recycled?',
    body: paras([
      'The honest answer is that it depends on the build and on where the customer lives. The <a href="' + APR.url + '" target="_blank" rel="noopener">Association of Plastic Recyclers design guide</a> is the reference North American recyclers use, and it grades each design feature as preferred, detrimental, non-recyclable or needing a test. A tube whose body, shoulder and cap are all from the polyethylene family is the build most likely to meet that guidance. A foil laminate is the opposite case, because the aluminum and plastic layers cannot be pulled apart in a recycling plant.',
      'Even a well-designed PE tube is not collected everywhere. Many local programs do not accept tubes at all, and product left inside causes trouble at the sorting line. So if you want to say anything about recycling on pack, keep it conditional on the build and on local collection, and treat the exact wording as your regulatory responsibility. Fewer materials in the wall means more places can take it.',
    ]) },
  { mod: 'limits', eyebrow: 'Limitations', h2: 'What no squeeze tube material can do',
    body: limitations([
      { what: 'No wall fixes an unstable formula.', detail: 'A barrier slows oxygen and scent loss. It does not stop a formula that separates, grows mold or degrades from heat.' },
      { what: 'A barrier tube is not airtight once opened.', detail: 'Every time the cap comes off, air reaches the product at the orifice. ABL reduces how much is drawn back in, it does not stop it.' },
      { what: 'Extruded tubes do not print like a label.', detail: 'Photographic artwork and very fine type are better on a laminate or a sleeve.' },
      { what: 'Laminate tubes always have a seam.', detail: 'The weld strip is visible on close inspection and limits a design that wraps fully around.' },
    ]) },
  { mod: 'quote', eyebrow: 'Before you order', h2: 'How to test and what to send for a quote',
    body: steps([
      '<strong>Ask your formulator for the risks.</strong> Find out whether the formula is sensitive to oxygen, light or water loss, and whether it contains solvents or oils known to stress plastics.',
      '<strong>Shortlist two builds.</strong> Usually the simplest PE tube that could work and the next barrier step up from it.',
      '<strong>Fill unprinted samples.</strong> Use the same cap and orifice you plan to sell, and fill to the real fill line so the headspace matches.',
      '<strong>Run a stability test.</strong> Store filled tubes warm, cool and at room temperature, then check weight loss, color, scent and how the tube looks after repeated squeezing.',
      '<strong>Fix the wall, then the artwork.</strong> Only release the artwork once the material is settled, because extruded and laminate tubes use different print routes and dielines.',
    ]) + paras([
      'When you are ready, send the formula type, fill volume, preferred diameter, the wall material you tested, cap style, print method and any recycling claim you want to make. You can send those details through our ' + a('custom quote request page', '/contact-us/') + ' and we will confirm what is available in that build before quoting.',
    ]) },
];

export const faqH2 = 'Squeeze tube material questions';
export const FAQS = [
  { q: 'Is LDPE or HDPE better for a cosmetic squeeze tube?', a: ['LDPE is softer and easier to squeeze, which suits lotions and creams used every day. HDPE is stiffer and a little more resistant to some chemicals, which suits thicker products and larger tubes that should stand up on a shelf. Many tubes use a blend of the two to balance squeeze and shape.'] },
  { q: 'What does EVOH do in a tube wall?', a: ['EVOH is a plastic with a very low oxygen permeability, used as a thin barrier layer inside a PBL or coextruded tube. It is sensitive to moisture, so it is always sandwiched between layers of polyethylene that keep it dry.'] },
  { q: 'Can I see the product through a barrier tube?', a: ['Not through an ABL tube, because the foil is opaque. Some PBL and extruded PE tubes are made clear or translucent, though a clear wall lets light reach the product, which matters for light-sensitive ingredients.'] },
  { q: 'Why does my lotion tube make a sucking sound?', a: ['That is a springy PE wall pulling air back in through the orifice after you squeeze. It is normal for extruded tubes and is part of why they can look full until nearly empty. If the product reacts with air, that intake is the reason to look at a barrier or dead-fold build.'] },
  { q: 'Are aluminum squeeze tubes the same as ABL tubes?', a: ['No. A pure aluminum tube is made from a solid metal slug and is mostly metal, like a traditional paint or ointment tube. An ABL tube is mostly plastic with a thin foil layer inside the wall, so it feels and prints like a plastic tube.'] },
  { q: 'Does a barrier tube extend shelf life?', a: ['It can slow oxygen ingress, water loss and scent loss, which are three common reasons products fade on the shelf. It does nothing for microbial growth, separation or heat damage, so the shelf life you print still has to come from a stability test on the filled pack.'] },
  { q: 'Can a squeeze tube be hot filled?', a: ['Some can, but it depends on the resin and the build, so ask before you plan a hot fill. Polypropylene handles heat better than polyethylene, and any tube filled warm should be tested for shrinkage or distortion at your real fill temperature.'] },
  { q: 'Do laminate tubes leak at the side seam?', a: ['A properly welded seam should not leak in normal use. Seam failures usually show up under heavy squeezing or with formulas that attack the inner layer, which is one more reason to run a squeeze test on filled samples before a full order.'] },
  { q: 'Can I switch from ABL to PBL without changing my formula?', a: ['Often yes, and many brands do it to get a tube that keeps its shape and is easier to explain on a recycling claim. Treat it as a packaging change, though, and repeat the stability test, because PBL lets through more oxygen than foil.'] },
  { q: 'Which cap material matches a recyclable PE tube?', a: ['A polyethylene or polypropylene cap keeps the pack within the olefin family that recyclers handle together. Metal springs, foil liners and mixed-material pumps in the closure can work against a recycling claim, so check the closure as carefully as the body.'] },
  { q: 'Does a soft-touch or metallic finish change the material choice?', a: ['It can. Metallized films and heavy coatings add materials to the wall, which can affect recycling and sometimes the seal at the tail end. Decide on the finish together with the wall build rather than adding it once the material is fixed.'] },
];

export const RELATED = [PRODUCTS.plastic, PRODUCTS.lotion, PRODUCTS.cosmetic, PRODUCTS.lipBalm];
export const sourcesLead = 'The material comparisons here reflect general tube production practice. The references below cover how recyclers grade plastic packaging and what US curbside programs accept.';
export const citations = [APR, SOURCES.epa];
export const reviewer = null;
