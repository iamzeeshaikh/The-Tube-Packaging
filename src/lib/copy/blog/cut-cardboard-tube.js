import { table, paras, steps, bullets, decision, limitations } from '../../resource-page.js';
import { PRODUCTS, PAGES, a } from '../resources/_shared.js';

export const route = '/how-to-cut-a-cardboard-tube/';
export const h1 = 'How to Cut a Cardboard Tube Cleanly';
export const title = 'How to Cut a Cardboard Tube Cleanly | The Tube Packaging';
export const description =
  'How to cut a cardboard tube square without crushing or fraying it: marking the line, choosing a '
  + 'knife or saw by wall thickness, and finishing the cut edge.';
export const published = '2026-12-25';
export const updated = '2026-12-25';
export const section = 'Design';
export const about = ['Cardboard tubes', 'Cutting paperboard', 'Craft tubes'];
export const image = 'https://thetubepackaging.com/wp-content/uploads/2024/07/Cardboard-Paper-Tubes-600x600.jpg';
export const excerpt =
  'Most bad cuts in a cardboard tube come from a crushed wall or a line that was never square. Here is '
  + 'how to mark it, which blade suits which wall, and how to tidy the edge.';

export const answer =
  'Wrap a straight strip of paper around the tube until its edges line up, mark along it, and tape over '
  + 'the line. Cut walls up to about 1.5 mm with a sharp knife in several light passes. Use a fine-tooth '
  + 'handsaw for thicker walls, turning the tube as you go. Support the inside, then sand the edge '
  + 'lightly.';

const CSUN = {
  label: 'California State University, Northridge, Vertical Bandsaw Standard Operating Procedures',
  url: 'https://www.csun.edu/sites/default/files/SOP-Vertical_Bandsaw.pdf',
  note: 'the instruction not to cut cylindrical or irregular stock on a vertical bandsaw',
};
const WVU = {
  label: 'West Virginia University, Band Saw Safety',
  url: 'https://www.ehs.wvu.edu/files/d/dbe5f907-07a8-4fd9-a2ea-81e1d9e4e4ec/band-saw.pdf',
  note: 'the eye, hearing and dust protection listed on this page, and the rule against wearing gloves',
};

export const intro = [
  'A cardboard tube looks like the easiest thing in the workshop to cut. Then the blade wanders, the two ends of the line miss each other by ¼ inch (6 mm), the wall caves in under your thumb and the edge comes out furry.',
  'This article covers marking a square line, matching the blade to the wall, cutting by hand, using a power saw with care, and cleaning up the edge. It also says when to stop cutting and order the length you need.',
];

const TOOLS = {
  caption: 'Which cutting tool suits which tube wall',
  cols: ['Wall', 'Tool to use', 'How to use it', 'What goes wrong'],
  rows: [
    ['Under 1.0 mm', 'Craft knife with a new blade', 'Three or four light passes around the line', 'Pressing hard, which folds the wall inward'],
    ['1.0 to 1.5 mm', 'Utility knife, or a fine-tooth razor saw', 'Score all the way around first, then deepen the score', 'Trying to get through in one pass'],
    ['1.5 to 3.0 mm', 'Fine-tooth handsaw', 'Cut a shallow groove around the tube before going through', 'Sawing straight down, so the far side drifts'],
    ['Over 3.0 mm', 'Fine-tooth handsaw, or a shop saw with a fixture', 'Hold the tube in a cradle so it cannot roll', 'The tube spinning into a powered blade'],
  ],
};

const CHOOSE = {
  caption: 'Cut it yourself or order it to length',
  when: 'If you are…',
  rows: [
    ['making one or two craft pieces', 'Cut by hand', 'Marking takes longer than cutting, and mistakes are cheap', 'Keep some spare length for a second attempt'],
    ['cutting a dozen matching pieces', 'Cut by hand with a stop block', 'The stop sets the length, so you measure once', 'Check every few pieces, because the stop can creep'],
    ['building a product you will sell', 'Order the tube at finished length', 'Every piece matches and the ends arrive ready for a cap', 'The length has to be settled before you order'],
    ['shortening a printed or lidded tube', 'Order a new size', 'The artwork, neck and lid were made for one length', 'A trimmed pack rarely closes the way it did'],
  ],
};

export const SECTIONS = [
  { mod: 'fray', eyebrow: 'The material', h2: 'Why do cardboard tubes crush and fray?',
    body: paras([
      'A cardboard tube is not a solid material. It is several plies of paperboard glued in layers, and on most tubes those plies run around the body in a spiral. A blade therefore meets a stack of thin sheets at an angle. If it is sharp, it slices them. If it is dull or coarse, it catches the outer ply and lifts it away along the spiral seam.',
      'Crushing is a separate problem. A tube is very stiff when it is loaded evenly around its circumference and weak when it is pressed at one point, particularly near an open end. Your hand holding the tube and your blade pushing on it are both point loads. Our page on ' + a('how paper tubes are wound', PAGES.materials.route) + ' shows the construction and the wall classes used below.',
    ]) + bullets([
      '<strong>Crushed edge.</strong> Too much blade pressure, or nothing supporting the wall from inside.',
      '<strong>Lifted outer ply.</strong> A dull or coarse blade, and no tape over the line.',
      '<strong>Fuzzy edge.</strong> Torn fibers instead of cut ones. Common with saws, and fixable afterward.',
      '<strong>Stepped cut.</strong> The start and finish do not meet, because the line was not square or the blade wandered off it.',
    ]) },
  { mod: 'mark', eyebrow: 'Marking', h2: 'How do you mark a square line around a tube?',
    body: paras([
      'Use the paper-wrap method. Take a strip of paper with one factory-straight edge, at least 4 inches (102 mm) wide and long enough to go around the tube with an inch or two to spare. Wrap it snugly and slide the overlap until the straight edge lies exactly on top of itself. When the edges line up, the strip is square to the tube. Tape it down and run a sharp pencil along it.',
      'To work out the strip length, multiply the outside diameter by 3.14. A tube with a 3 inch (76 mm) internal diameter and a 1.5 mm wall is about 79 mm across the outside, so its circumference is about 249 mm, or 9¾ inches. A sheet of letter paper cut lengthwise gives you an 11 inch strip, which just does it.',
      'Do not measure up from the end at several points and join the dots unless you know that end is square. If the tube has been cut before, it may not be. A wide strip follows the body of the tube, not the end.',
    ]) },
  { mod: 'tool', eyebrow: 'Tools', h2: 'Which tool suits which wall?',
    body: table(TOOLS) + paras([
      'If you do not know the wall thickness, measure it at the open end with calipers, or hold a ruler across the edge. Household paper towel cores are thin enough to cut with scissors. Mailing tubes are usually in the middle two rows.',
      'Whatever the tool, the blade has to be sharp. Paperboard blunts an edge faster than most people expect, so fit a new knife blade before you start and change it when it begins to drag. A dragging blade needs more pressure, and pressure is what crushes the wall.',
    ]) },
  { mod: 'hand', eyebrow: 'By hand', h2: 'How to cut a cardboard tube by hand',
    body: paras([
      'The method is the same for a knife and a handsaw. You make a shallow track all the way around, then follow it. Turning the tube means you are always cutting the wall nearest to you.',
    ]) + steps([
      '<strong>Support the inside.</strong> Slide in a smaller tube, a can or a tightly rolled magazine so it sits under the line. It should touch the wall without stretching it.',
      '<strong>Tape the line.</strong> Wrap masking tape around the tube, then mark on the tape. The tape holds the outer ply down while the blade passes.',
      '<strong>Stop the tube rolling.</strong> Rest it in a V-shaped cradle, or between two strips of wood fixed to a board.',
      '<strong>Score a full circle.</strong> Use light pressure, turn the tube toward you, and keep going until the score meets its own start.',
      '<strong>Deepen the cut.</strong> Go around again, a little deeper each time. With a saw, use short strokes and turn the tube every few strokes.',
      '<strong>Finish gently.</strong> Hold both sides as the last ply parts, so the weight of the offcut does not tear it.',
      '<strong>Peel the tape.</strong> Pull it toward the cut edge and slowly, so it does not lift the paper surface.',
    ]) + paras([
      'Cut away from the hand that holds the tube, and keep that hand behind the blade. A knife on a curved surface slips more easily than a knife on a flat sheet.',
    ]) },
  { mod: 'power', eyebrow: 'Power saws', h2: 'Can you cut a cardboard tube on a power saw?',
    body: paras([
      'You can, but the tube being light does not make it safe. The hazard is the shape. Round stock does not lie flat on a saw table, so the blade can grab it and spin it, and your hand goes with it. The <a href="' + CSUN.url + '" target="_blank" rel="noopener">bandsaw operating procedure at Cal State Northridge</a> lists cutting cylindrical stock under its plain "don\'t" heading.',
      'Trained operators do cut tubes this way, with a V-block that supports the tube on both sides of the cut and stops it turning. Set the guard close to the work and feed slowly. West Virginia University\'s <a href="' + WVU.url + '" target="_blank" rel="noopener">band saw safety sheet</a> calls for eye protection, hearing protection and a dust mask, and says never to wear gloves at the machine.',
      'If you are not trained, a handsaw will do the job.',
    ]) },
  { mod: 'edge', eyebrow: 'Finishing', h2: 'How do you clean up the cut edge?',
    body: paras([
      'Start with sandpaper on a flat surface. Lay a sheet of 150 to 220 grit face up on a bench, stand the tube on it, and move the tube in small circles with even pressure. This flattens high spots and takes off fuzz together. Then fold a small piece of the same paper and break the inside and outside corners with a light pass.',
      'If the edge is still furry, seal it. Brush on a thin coat of white PVA glue, let it dry hard, and sand again. The glue stiffens the loose fibers so that the sandpaper cuts them instead of bending them over. Use a thin coat, since soaked board swells.',
    ]) + '<h3 class="ttp-cat__h3">Checking that the end is square</h3>' + paras([
      'Stand the tube on a flat table next to a carpenter square and look for a gap along the side. Turn it a quarter turn and look again. A crooked cut can lean in one position and look upright in another.',
      'If the end will take a push-in cap, test it before you decorate the tube. Caps grip the inside wall, so a crushed end or a ridge of glue matters more than a slightly rough face. When you are buying caps for a cut tube, match them to the inside measurement in the ' + a('tube diameter and length chart', PAGES.sizes.route) + '.',
    ]) },
  { mod: 'repeat', eyebrow: 'Several pieces', h2: 'Cutting several tubes to the same length',
    body: paras([
      'Measuring each piece separately guarantees that they will not match. Fix a stop instead. Screw a block of wood to the end of your cradle, push the tube against it, and mark or cut at a fixed point.',
      'Allow for the width of the cut. A knife removes almost nothing, but a saw turns a thin ring of board into dust each time. If your saw takes out 1.5 mm, ten cuts use up 15 mm, so a 36 inch (914 mm) tube will not give you exactly twelve 3 inch pieces. Plan for eleven and keep the remainder.',
    ]) + decision(CHOOSE) + paras([
      'For craft work that has to be cut, drilled or stood on end, start with a wall of 1.5 to 3.0 mm. Our ' + a('round cardboard tubes', '/product/round-cardboard-tubes/') + ' are ordered by internal diameter, length and wall, so you can ask for the piece you want instead of trimming a longer one.',
    ]) },
  { mod: 'limits', eyebrow: 'Limitations', h2: 'What a home cut cannot do',
    body: limitations([
      { what: 'It will not match a factory end.', detail: 'A production cut is made with the tube held on all sides. A careful hand cut is good enough for a cap or a glue joint, but it will show if the rim is the visible feature.' },
      { what: 'It removes a rolled rim.', detail: 'Some tubes have a curled edge that stiffens the mouth and holds a disc in place. Once you cut it off, that end is weaker and the disc has nothing to sit against.' },
      { what: 'It exposes the layers.', detail: 'A cut edge drinks in water faster than the outer surface does. Seal it with glue or varnish if the piece will be handled with damp hands.' },
      { what: 'It breaks a lined pack.', detail: 'On a food tube the liner and closure work together. Cutting through them leaves a raw board edge near the contents, so do not trim a lined tube and keep using it for food.' },
      { what: 'It does not work on squeeze tubes.', detail: 'Plastic tubes for lotions and creams are a different product, sealed at one end after filling. Nothing here applies to them.' },
    ]) },
  { mod: 'order', eyebrow: 'Before you order', h2: 'What to specify if you want tubes cut for you',
    body: paras([
      'If you have cut one by hand and know the size works, you already have most of a specification.',
    ]) + bullets([
      '<strong>Internal diameter.</strong> Measure inside the tube, wall to wall, not across the outside.',
      '<strong>Finished length.</strong> Say if a cap or lid adds to it.',
      '<strong>Length tolerance.</strong> If the piece has to slot into something, state how much variation you can accept.',
      '<strong>Wall thickness.</strong> Quote it in millimeters, and mention any drilling or load.',
      '<strong>Ends.</strong> Plain cut, capped or rolled.',
      '<strong>Surface.</strong> Plain kraft, white or printed. Plain is the sensible choice if you are painting or covering the tube yourself.',
    ]) + paras([
      'Include a photo of your sample next to a ruler if you have one. You can request a custom quote from the ' + a('cardboard paper tubes product page', '/product/cardboard-paper-tubes/') + ', and it is worth asking for a sample at the finished length before you commit to a run.',
    ]) },
];

export const faqH2 = 'Cardboard tube cutting questions';
export const FAQS = [
  { q: 'Can I cut a cardboard tube with scissors?', a: ['Only a thin one, such as a paper towel or wrapping paper core. Pierce the wall just outside your line, cut roughly around, then trim to the line. On a mailing tube, scissors flatten the wall before they cut it.'] },
  { q: 'Will a plumbing pipe cutter work on a cardboard tube?', a: ['Not reliably. A wheel cutter works by squeezing, and paperboard dents under that pressure instead of parting cleanly. It may score a stiff, small-diameter tube with a solid support inside, but test it on an offcut first.'] },
  { q: 'Can I use a hacksaw on a thick tube?', a: ['Yes. Its small teeth leave a fairly clean edge in dense board, although it cuts slowly. The frame limits how deep it can reach, so turn the tube as you go, which you should be doing anyway.'] },
  { q: 'Does a miter box help?', a: ['It does if the tube fits snugly between its sides. The slots hold the saw square, and you can turn the tube against the back wall between strokes. If the tube is loose in the box, pack the gap with a strip of wood so that it cannot shift.'] },
  { q: 'How do I cut a cardboard tube in half lengthwise?', a: ['Draw two lines down the length, using a door frame or a piece of angle trim as a guide, because an angle sits parallel to the tube by itself. Cut along each line with light knife passes against a straightedge. Expect the halves to spring open or close slightly, since winding leaves tension in the wall.'] },
  { q: 'How do I cut a hole in the side of a tube?', a: ['Put a wood dowel or block inside to back up the wall, and tape over the spot. Use a sharp drill bit or a hole saw at low speed with light pressure, and clamp the tube so it cannot turn. For a thin tube, a craft knife or a leather punch is easier to control.'] },
  { q: 'How do I cut a tube at an angle?', a: ['Wrap a paper template instead of a straight strip. Print or draw the curve for your angle and diameter, tape it on, and follow it with a knife or a fine saw. A miter box also works for common angles such as 45 degrees if the tube is small enough to fit.'] },
  { q: 'Should I wet the cardboard to make it easier to cut?', a: ['No. Water softens the board and the glue between the plies, so the wall tears and may separate. Keep the tube dry, and if it has been stored somewhere damp, let it dry out indoors before cutting.'] },
  { q: 'What can I do if I have already crushed the end?', a: ['Push a can or a smaller tube inside to bring the wall back to round, then wet the crease with thin glue and let it dry with the support in place. Wrap the support in wax paper so that it does not stick. If the plies have split, it is better to cut the damaged part off.'] },
  { q: 'Can I join two cut tubes to make a longer one?', a: ['Yes, with a sleeve. Glue a short length of tube that fits closely inside both pieces, with at least one tube diameter of overlap on each side. Both ends need to be square or the joint will kink, and it will not be as stiff as a single length.'] },
  { q: 'Can I recycle the offcuts?', a: ['Plain paperboard offcuts are accepted by many paper recycling programs, but rules vary by community, so check yours. Remove tape, plastic caps and metal ends first. Pieces coated in paint, varnish or a lot of glue should be kept out.'] },
];

export const RELATED = [PRODUCTS.cardboard, PRODUCTS.large, PRODUCTS.industrial, PRODUCTS.kraft, PRODUCTS.wrapping, PRODUCTS.square];
export const sourcesLead = 'The hand-cutting method is general workshop practice. The references below cover band saw safety.';
export const citations = [CSUN, WVU];
export const reviewer = null;
