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

async function exists(path) {
  try {
    await stat(path);
    return true;
  } catch (error) {
    if (error.code === 'ENOENT') return false;
    throw error;
  }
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

const sourceStyles = resolve(websiteRoot, 'styles.css');
const sourceScript = resolve(websiteRoot, 'script.js');
const [indexHtml, script] = await Promise.all([
  readFile(sourceIndex, 'utf8'),
  readFile(sourceScript, 'utf8'),
]);

if (!indexHtml.includes('href="order.html"')) {
  throw new Error('The website order links could not be found in index.html.');
}

const sourceProductLink =
  'href="order.html?product=${encodeURIComponent(item.name)}" aria-label=';
if (!script.includes(sourceProductLink)) {
  throw new Error('The website product links could not be found in script.js.');
}

const basePath = (process.env.EXPO_BASE_URL || '').replace(/^\/+|\/+$/g, '');
const basePrefix = basePath ? `/${basePath}` : '';
const appIndex = indexHtml.replaceAll(
  'href="order.html"',
  `href="${basePrefix}/order" target="_top"`
);
const appScript = script.replaceAll(
  sourceProductLink,
  `href="${basePrefix}/product?product=\${encodeURIComponent(item.name)}" target="_top" aria-label=`
);

await mkdir(websiteOutput, { recursive: true });
await Promise.all([
  writeFile(resolve(websiteOutput, 'index.html'), appIndex),
  copyIfChanged(sourceStyles, resolve(websiteOutput, 'styles.css')),
  writeFile(resolve(websiteOutput, 'script.js'), appScript),
  ...websiteAssets.map((asset) =>
    copyIfChanged(
      resolve(websiteRoot, 'assets', asset),
      resolve(websiteOutput, 'assets', asset)
    )
  ),
]);
