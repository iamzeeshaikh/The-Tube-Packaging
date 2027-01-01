import * as wholesale from './wholesale-ordering.js';
import * as cosmetics from './cosmetics.js';
import * as food from './food-liners.js';
import * as premium from './premium-feel.js';
import * as small from './small-business.js';
import * as packposter from './pack-poster.js';
import * as fillpushup from './fill-push-up-tubes.js';
import * as squeezematerials from './squeeze-tube-materials.js';
import * as candlesize from './candle-tube-size.js';
import * as cuttube from './cut-cardboard-tube.js';
import * as tubedurability from './tube-durability.js';

// newest first; the archive sorts by date, this is the authoring order
export const ARTICLES = [wholesale, cosmetics, food, premium, small, packposter, fillpushup, squeezematerials, candlesize, cuttube, tubedurability];
