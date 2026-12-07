import { copyFile, mkdir, readFile, stat, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const mobileRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const websiteRoot = resolve(mobileRoot, '..');
const websiteOutput = resolve(mobileRoot, 'public', 'website');
const websiteAssets = [
  'semman-kiramam-logo.png',
  'hero-bottle.jpg',
  'harvest-farm.jpg',
  'peanuts-sort.jpg',
  'wood-press.jpg',
  'oil-pour.jpg',
  'showcase-lineup.jpg',
];
const websiteProductImages = [
  'Coconut Oil Splash with Tropical Leaves.png',
  'Semman Kiramam Coconut Oil Bottle-2.png',
];
const PRODUCT_CARD_STYLES = `
.section_home-header::before {
  position: absolute;
  z-index: 1;
  inset: 0;
  background: rgba(250, 246, 241, .36);
  content: '';
  pointer-events: none;
}

.hero-banner-video {
  position: absolute;
  z-index: 0;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  pointer-events: none;
}

.hero-right-backdrop {
  object-fit: contain;
}

.material-symbols-outlined {
  font-family: 'Material Symbols Outlined';
  font-weight: normal;
  font-style: normal;
  font-size: 18px;
  line-height: 1;
  letter-spacing: normal;
  text-transform: none;
  display: inline-block;
  white-space: nowrap;
  direction: ltr;
  font-feature-settings: 'liga';
  -webkit-font-feature-settings: 'liga';
  -webkit-font-smoothing: antialiased;
}

.product-card {
  display: block;
  overflow: hidden;
  border: 1px solid #d8d8d3;
  border-radius: 18px;
  background: #fff;
  color: #292822;
  text-decoration: none;
  transition: transform 180ms ease, box-shadow 180ms ease;
}

.product-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 24px rgba(37, 53, 42, .1);
}

.product-card-visual {
  position: relative;
  aspect-ratio: .94;
  height: auto;
  margin: 0;
  border-radius: 0;
  background: #fff;
}

.product-card-photo {
  width: 100%;
  height: 100%;
  padding: 18px;
  object-fit: contain;
}

.product-badge {
  top: 10px;
  left: 10px;
  display: grid;
  gap: 1px;
  padding: 6px 9px;
  border-radius: 10px;
  background: #174f40;
  color: #fff;
  font-size: .73rem;
  line-height: 1.15;
  box-shadow: 0 3px 8px rgba(23, 79, 64, .16);
}

.product-card-add {
  position: absolute;
  right: 10px;
  bottom: 10px;
  display: inline-flex;
  min-width: 104px;
  min-height: 42px;
  align-items: center;
  justify-content: center;
  gap: 7px;
  padding: 0 13px;
  border-radius: 999px;
  background: #ee4e32;
  color: #fff;
  font-family: var(--font-display);
  font-size: .88rem;
  text-transform: uppercase;
}

.product-card-body {
  display: grid;
  gap: 5px;
  padding: 0 11px 11px;
}

.product-card-name {
  min-height: 40px;
  margin: 0;
  color: #292822;
  font-family: var(--font-display);
  font-size: .96rem;
  line-height: 1.3;
}

.product-card-meta {
  margin: 0;
  color: #6a6258;
  font-family: var(--font-condensed);
  font-size: .83rem;
  text-transform: none;
}

.product-card-rating {
  display: flex;
  align-items: center;
  gap: 3px;
  color: #756f64;
  font-family: var(--font-condensed);
  font-size: .8rem;
}

.product-card-rating .material-symbols-outlined {
  color: #b98720;
  font-size: 16px;
}

.product-card-mrp-row {
  margin: 2px 0 0;
  color: #6a6258;
  font-family: var(--font-condensed);
  font-size: .88rem;
}

.product-card-mrp {
  color: #817b72;
  text-decoration: line-through;
}

.product-card-unavailable {
  margin: 0;
  color: #6a6258;
  font-family: var(--font-condensed);
  font-size: .88rem;
}

.product-card-price-panel {
  overflow: hidden;
  border: 1px solid #d7ba69;
  border-radius: 10px;
  background: #fffdf7;
}

.product-card-price-main {
  display: flex;
  min-height: 54px;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  padding: 7px 10px;
}

.product-card-price-label {
  display: block;
  color: #8c6b24;
  font-family: var(--font-condensed);
  font-size: .64rem;
  font-weight: 700;
  letter-spacing: .13em;
}

.product-card-price {
  color: #174f40;
  font-family: var(--font-display);
  font-size: 1.38rem;
  line-height: 1.15;
}

.product-card-price-badge {
  padding: 6px 8px;
  border-radius: 7px;
  background: #ebcb60;
  color: #41340e;
  font-family: var(--font-display);
  font-size: .68rem;
  white-space: nowrap;
}

.product-card-price-footer {
  display: flex;
  min-height: 30px;
  align-items: center;
  gap: 5px;
  padding: 4px 9px;
  border-top: 1px solid #e7d7a7;
  color: #4c5520;
  font-family: var(--font-condensed);
  font-size: .74rem;
  line-height: 1.15;
}

.product-card-price-footer .material-symbols-outlined {
  color: #075e4e;
  font-size: 14px;
}

@media (max-width: 640px) {
  .product-card-visual {
    aspect-ratio: .9;
  }

  .product-card-body {
    padding-right: 9px;
    padding-left: 9px;
  }

  .product-card-price-main {
    padding-right: 8px;
    padding-left: 8px;
  }
}

.products-grid {
  grid-template-columns: repeat(2, minmax(0, 1fr));
}

@media (max-width: 520px) {
  .products-grid {
    grid-template-columns: 1fr;
  }
}
`;

async function exists(path) {
  try {
    await stat(path);
    return true;
  } catch (error) {
    if (error.code === 'ENOENT') return false;
    throw error;
  }
}

function replaceRequiredText(value, pattern, replacement, description) {
  const updated = value.replace(pattern, replacement);
  if (updated === value) {
    throw new Error(`The ${description} could not be found in the website source.`);
  }
  return updated;
}

async function copyIfChanged(source, destination) {
  const sourceBytes = await readFile(source);
  if (await exists(destination)) {
    const destinationBytes = await readFile(destination);
    if (sourceBytes.equals(destinationBytes)) return;
  }
  await mkdir(dirname(destination), { recursive: true });
  await copyFile(source, destination);
}

const sourceIndex = resolve(websiteRoot, 'index.html');
if (!(await exists(sourceIndex))) {
  console.info('Website source is absent; keeping the bundled web homepage.');
  process.exit(0);
}

const sourceStylesPath = resolve(websiteRoot, 'styles.css');
const sourceScript = resolve(websiteRoot, 'script.js');
const [indexHtml, script] = await Promise.all([
  readFile(sourceIndex, 'utf8'),
  readFile(sourceScript, 'utf8'),
]);
const sourceStyles = await readFile(sourceStylesPath, 'utf8');
const appStyles = replaceRequiredText(
  sourceStyles,
  '.hero-sunflower-svg {',
  '.hero-coconut-splash {',
  'coconut hero image style'
);

if (!indexHtml.includes('href="order.html"')) {
  throw new Error('The website order links could not be found in index.html.');
}

const sourceProductLink =
  'href="order.html?product=${encodeURIComponent(item.name)}" aria-label=';
if (!script.includes(sourceProductLink)) {
  throw new Error('The website product links could not be found in script.js.');
}

let appIndexWithRoutes = indexHtml.replaceAll(
  'href="order.html"',
  'href="../order" target="_top"'
);
appIndexWithRoutes = replaceRequiredText(
  appIndexWithRoutes,
  '<header class="section_home-header">',
  `<header class="section_home-header">
      <video class="hero-banner-video" autoplay muted loop playsinline preload="metadata" poster="" aria-hidden="true" tabindex="-1">
        <source src="" type="video/mp4" />
      </video>`,
  'hero banner video insertion point'
);
appIndexWithRoutes = replaceRequiredText(
  appIndexWithRoutes,
  /<svg class="hero-sunflower-svg"[\s\S]*?<\/svg>/,
  '<img class="hero-coconut-splash" src="assets/images/Coconut Oil Splash with Tropical Leaves.png" alt="" />',
  'sunflower hero artwork'
);
appIndexWithRoutes = replaceRequiredText(
  appIndexWithRoutes,
  /<svg class="hero-right-backdrop"[\s\S]*?<\/svg>/,
  '<img class="hero-right-backdrop" src="assets/images/Semman Kiramam Coconut Oil Bottle-2.png" alt="" />',
  'right hero backdrop'
);
appIndexWithRoutes = replaceRequiredText(
  appIndexWithRoutes,
  /          <div class="hero-bottle-wrap">[\s\S]*?          <\/div>/,
  '',
  'old hero bottle image'
);
appIndexWithRoutes = replaceRequiredText(
  appIndexWithRoutes,
  'content="Shop Semman Kiramam cold-pressed oils and cashews, with retail pricing and wholesale ordering."',
  'content="Shop Semman Kiramam groundnut oil, coconut oil, and select cashew packs."',
  'product-line page description'
);
appIndexWithRoutes = replaceRequiredText(
  appIndexWithRoutes,
  /A NEW FARM-TO-BOTTLE MILL IN TAMIL NADU — SOURCING FRESH\s+SUNFLOWER, GROUNDNUT, AND CASHEW HARVESTS FOR PURER AROMA, THEN WOOD-PRESSING\s+AND BOTTLING EVERY FIRST BATCH UNDER ONE ROOF\./,
  "A FARM-TO-BOTTLE MILL SOURCING GROUNDNUT, COCONUT, AND CASHEW HARVESTS FROM INDIA'S MAJOR GROWING REGIONS. WE WOOD-PRESS AND BOTTLE SMALL, FRESH BATCHES UNDER ONE ROOF.",
  'Tamil Nadu hero copy'
);
appIndexWithRoutes = replaceRequiredText(
  appIndexWithRoutes,
  /WE'RE LAUNCHING SEMMAN KIRAMAM WITH A TIMELESS PROMISE: SOURCE DIRECTLY FROM\s+TAMIL NADU FARMERS, SUN-CURE EVERY SUNFLOWER, GROUNDNUT,\s+AND CASHEW HARVEST, AND WOOD-PRESS SMALL FRESH BATCHES EVERY WEEK\./,
  "WE'RE LAUNCHING SEMMAN KIRAMAM WITH A TIMELESS PROMISE: SOURCE FROM INDIAN FARMING COMMUNITIES, SELECT GROUNDNUT, COCONUT, AND CASHEW HARVESTS, AND WOOD-PRESS SMALL FRESH BATCHES EVERY WEEK.",
  'Tamil Nadu farmers copy'
);
appIndexWithRoutes = replaceRequiredText(
  appIndexWithRoutes,
  /CHOOSE A RETAIL PACK OR SELECT A BULK QUANTITY FOR WHOLESALE ORDERS\.\s+PRESSED WEEKLY FROM SUNFLOWER, GROUNDNUT, SESAME &amp; COCONUT, WITH FIVE SELECT CASHEW PACKS\./,
  'EXPLORE OUR GROUNDNUT AND COCONUT OILS, PLUS FIVE SELECT CASHEW PACKS.',
  'products section copy'
);
const marqueeMarkup = [
  '<span class="marquee-item">Groundnut Oil</span>',
  '<span class="marquee-item is-muted">Coconut Oil</span>',
  '<span class="marquee-item">Cashew Packs</span>',
].join('\n            ');
let marqueeGroups = 0;
appIndexWithRoutes = appIndexWithRoutes.replace(
  /<div class="marquee-group"( aria-hidden="true")?>[\s\S]*?<\/div>/g,
  (group, hidden) => {
    marqueeGroups += 1;
    return `<div class="marquee-group"${hidden || ''}>\n            ${marqueeMarkup}\n          </div>`;
  }
);
if (marqueeGroups !== 2) {
  throw new Error('The website product marquee could not be found in index.html.');
}
appIndexWithRoutes = replaceRequiredText(
  appIndexWithRoutes,
  'aria-label="Tamil Nadu Grown"',
  'aria-label="Indian Harvests"',
  'Tamil Nadu origin label'
);
appIndexWithRoutes = replaceRequiredText(
  appIndexWithRoutes,
  'TAMIL NADU GROWN',
  'INDIAN HARVESTS',
  'Tamil Nadu origin badge'
);
appIndexWithRoutes = replaceRequiredText(
  appIndexWithRoutes,
  'PANRUTI CASHEWS',
  'INDIAN CASHEWS',
  'Panruti collection label'
);
appIndexWithRoutes = replaceRequiredText(
  appIndexWithRoutes,
  'AND HAND-PACKING HAPPENS AT OUR NEWLY BUILT VILLAGE MILL IN PANRUTI.',
  'AND HAND-PACKING HAPPENS AT OUR MILL.',
  'Panruti mill showcase copy'
);
appIndexWithRoutes = replaceRequiredText(
  appIndexWithRoutes,
  'WE LAUNCHED OUR NEW VILLAGE MILL TO BRING PURE, UNREFINED WOOD-PRESSED OILS AND PANRUTI CASHEWS STRAIGHT FROM LOCAL FARMS TO YOUR TABLE.',
  "WE LAUNCHED OUR MILL TO BRING PURE, UNREFINED GROUNDNUT AND COCONUT OILS, PLUS INDIAN CASHEWS FROM GROWERS ACROSS THE COUNTRY'S MAJOR CROP BELTS TO YOUR TABLE.",
  'Panruti launch FAQ'
);
appIndexWithRoutes = replaceRequiredText(
  appIndexWithRoutes,
  'WE OFFER COLD-PRESSED SUNFLOWER, GROUNDNUT, GINGELLY, AND COCONUT OILS, ALONGSIDE FIVE SELECT CASHEW PACKS.',
  'OUR CURRENT COLLECTION IS GROUNDNUT OIL, COCONUT OIL, AND FIVE SELECT CASHEW PACKS.',
  'product-line FAQ'
);
appIndexWithRoutes = replaceRequiredText(
  appIndexWithRoutes,
  'Do you offer bulk tins and wholesale orders?',
  'Which products can I order?',
  'bulk-order FAQ question'
);
appIndexWithRoutes = replaceRequiredText(
  appIndexWithRoutes,
  'YES. RETAIL CUSTOMERS CAN BUY 1L BOTTLES. RESTAURANTS, STORES, AND BULK BUYERS CAN ORDER 5L OR 15L PACKS.',
  'OUR CATALOG FEATURES GROUNDNUT OIL, COCONUT OIL, AND SELECT CASHEW PACKS. AVAILABILITY AND PACK DETAILS APPEAR ON EACH PRODUCT.',
  'bulk-order FAQ answer'
);
appIndexWithRoutes = replaceRequiredText(
  appIndexWithRoutes,
  "DIRECTLY FROM FARMERS IN TAMIL NADU'S PANRUTI, CUDDALORE, AND POLLACHI REGIONS.",
  "INDIA'S MAJOR CASHEW-GROWING AREAS SPAN THE WESTERN AND EASTERN COASTAL BELTS. GROUNDNUTS ARE ALSO CULTIVATED ACROSS WESTERN, CENTRAL, AND SOUTHERN PRODUCTION REGIONS. EXACT ORIGIN VARIES BY CROP AND SEASON.",
  'Tamil Nadu sourcing FAQ'
);
appIndexWithRoutes = replaceRequiredText(
  appIndexWithRoutes,
  '9 MONTHS FOR SUNFLOWER, GROUNDNUT &amp; COCONUT OILS, 12 MONTHS FOR GINGELLY OIL IN COOL DARK STORAGE, AND 6 MONTHS FOR SEALED CASHEWS.',
  '9 MONTHS FOR GROUNDNUT AND COCONUT OILS IN COOL, DARK STORAGE, AND 6 MONTHS FOR SEALED CASHEWS.',
  'oil shelf-life FAQ'
);
appIndexWithRoutes = replaceRequiredText(
  appIndexWithRoutes,
  'E.G. 1L SUNFLOWER OIL, 500ML GROUNDNUT OIL & 500G W180 CASHEWS...',
  'E.G. GROUNDNUT OIL, COCONUT OIL & 500G W180 CASHEWS...',
  'order inquiry placeholder'
);
const iconFontLink =
  '  <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,400,0,0" rel="stylesheet" />\n';
const websiteStylesheetLink = '  <link rel="stylesheet" href="styles.css" />';
if (!appIndexWithRoutes.includes(websiteStylesheetLink)) {
  throw new Error('The website stylesheet link could not be found in index.html.');
}
const appIndex = appIndexWithRoutes.replace(
  websiteStylesheetLink,
  `${iconFontLink}  <link rel="stylesheet" href="styles.css" />`
);

let scriptWithRoutes = script.replaceAll(
  sourceProductLink,
  'href="../product?product=${encodeURIComponent(item.name)}" target="_top" aria-label='
);
const productArrayPattern = /const PRODUCTS = \[[\s\S]*?\n  \];/;
if (!productArrayPattern.test(scriptWithRoutes)) {
  throw new Error('The website product catalog could not be found in script.js.');
}
scriptWithRoutes = scriptWithRoutes.replace(
  productArrayPattern,
  (productArray) =>
    `${productArray.slice(0, -1)}.filter((item) => item.name === 'Groundnut Oil' || item.name === 'Coconut Oil' || item.name.startsWith('Cashew'));`
);
scriptWithRoutes = replaceRequiredText(
  scriptWithRoutes,
  'Panruti cashew harvest',
  'Indian cashew harvest',
  'Panruti cashew image description'
);
scriptWithRoutes = replaceRequiredText(
  scriptWithRoutes,
  'Fresh Panruti harvest',
  'Fresh Indian harvest',
  'Panruti harvest image description'
);
scriptWithRoutes = replaceRequiredText(
  scriptWithRoutes,
  'Our Panruti wood-mill team',
  'Our mill team',
  'Panruti inquiry response'
);
const productCardPattern = /        <a class="product-card"[\s\S]*?        <\/a>/;
if (!productCardPattern.test(scriptWithRoutes)) {
  throw new Error('The website product card template could not be found in script.js.');
}

const productCardMarkup = `        <a class="product-card" data-hover-card="true" href="../product?product=\${encodeURIComponent(item.name)}" target="_top" aria-label="View \${item.name}">
          <div class="product-card-media">
            <div class="product-card-visual">
              <img class="product-card-photo" src="\${item.image}" alt="\${item.alt}" loading="lazy" decoding="async" />
              \${item.badge ? '<span class="product-badge">' + item.badge + '</span>' : ''}
              <span class="product-card-add" aria-hidden="true">\${item.mrp ? 'Choose pack' : 'Details'} <span class="material-symbols-outlined">\${item.mrp ? 'shopping_cart' : 'arrow_forward'}</span></span>
            </div>
          </div>
          <div class="product-card-body">
            <p class="product-card-name">\${item.name}\${item.sizes ? ' - ' + item.sizes : ''}</p>
            <div class="product-card-rating"><span class="material-symbols-outlined" aria-hidden="true">star_outline</span><span>No reviews yet</span></div>
            \${item.mrp ? '<p class="product-card-mrp-row">MRP <span class="product-card-mrp">' + item.mrp + '</span></p>' : ''}
            <div class="product-card-price-panel" \${item.mrp ? '' : 'hidden'}>
              <div class="product-card-price-main">
                <div><span class="product-card-price-label">YOUR PRICE</span><span class="product-card-price">\${item.price}</span></div>
                \${item.mrp ? '<span class="product-card-price-badge">Save ₹' + (priceValue(item.mrp) - priceValue(item.price)).toLocaleString('en-IN') + '</span>' : ''}
              </div>
              <div class="product-card-price-footer"><span class="material-symbols-outlined" aria-hidden="true">lock</span><span>UPI / WhatsApp payment at checkout</span></div>
            </div>
            \${item.mrp ? '' : '<p class="product-card-unavailable">Contact us for pricing</p>'}
          </div>
        </a>`;
const appScript = scriptWithRoutes.replace(
  productCardPattern,
  () => productCardMarkup
);

await mkdir(websiteOutput, { recursive: true });
await Promise.all([
  writeFile(resolve(websiteOutput, 'index.html'), appIndex),
  writeFile(resolve(websiteOutput, 'styles.css'), `${appStyles}\n${PRODUCT_CARD_STYLES}`),
  writeFile(resolve(websiteOutput, 'script.js'), appScript),
  ...websiteProductImages.map((asset) =>
    copyIfChanged(
      resolve(mobileRoot, 'assets', 'images', asset),
      resolve(websiteOutput, 'assets', 'images', asset)
    )
  ),
  ...websiteAssets.map((asset) =>
    copyIfChanged(
      resolve(websiteRoot, 'assets', asset),
      resolve(websiteOutput, 'assets', asset)
    )
  ),
]);
