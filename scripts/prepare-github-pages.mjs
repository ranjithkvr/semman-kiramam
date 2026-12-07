import { copyFile, mkdir, rename, stat } from 'node:fs/promises';
import { resolve } from 'node:path';

const outputDir = resolve('dist');

async function exists(path) {
  try {
    await stat(path);
    return true;
  } catch (error) {
    if (error.code === 'ENOENT') return false;
    throw error;
  }
}

for (const route of ['order', 'product', '_sitemap']) {
  const source = resolve(outputDir, `${route}.html`);
  const destinationDir = resolve(outputDir, route);
  const destination = resolve(destinationDir, 'index.html');

  if (await exists(source)) {
    await mkdir(destinationDir, { recursive: true });
    await rename(source, destination);
  } else if (!(await exists(destination))) {
    throw new Error(`Expo did not export the expected ${route} route.`);
  }
}

const notFoundPage = resolve(outputDir, '+not-found.html');
if (await exists(notFoundPage)) {
  await copyFile(notFoundPage, resolve(outputDir, '404.html'));
} else if (!(await exists(resolve(outputDir, '404.html')))) {
  throw new Error('Expo did not export the expected not-found route.');
}
