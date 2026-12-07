import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const configure = require('../app.config.js');
const baseConfig = require('../app.json').expo;
const environments = ['development', 'qa', 'staging', 'production'];
const deploymentPaths = {
  development: 'dev',
  qa: 'qa',
  staging: 'stage',
  production: 'semman-kiramam',
};
const bundleIds = new Set();
const schemes = new Set();

for (const appEnv of environments) {
  process.env.APP_ENV = appEnv;
  const webPath = deploymentPaths[appEnv]
    ? `semman-kiramam/${deploymentPaths[appEnv]}`
    : '';
  if (webPath) process.env.EXPO_BASE_URL = webPath;
  else delete process.env.EXPO_BASE_URL;
  const config = configure({ config: baseConfig });
  const expectedId =
    appEnv === 'production'
      ? 'com.semmankiramam.app'
      : `com.semmankiramam.app.${appEnv === 'development' ? 'dev' : appEnv}`;

  assert.equal(config.extra.appEnv, appEnv);
  assert.equal(config.ios.bundleIdentifier, expectedId);
  assert.equal(config.android.package, expectedId);
  assert.equal(config.web.output, 'static');
  assert.equal(config.experiments.baseUrl, webPath ? `/${webPath}` : '');
  assert.equal(config.extra.webBasePath, webPath ? `/${webPath}` : '');
  assert.ok(!bundleIds.has(expectedId), `Duplicate application ID: ${expectedId}`);
  assert.ok(!schemes.has(config.scheme), `Duplicate URL scheme: ${config.scheme}`);
  bundleIds.add(expectedId);
  schemes.add(config.scheme);
}

process.env.APP_ENV = 'invalid';
assert.throws(
  () => configure({ config: baseConfig }),
  /Invalid APP_ENV "invalid"/
);

console.log(`Validated Expo config for ${environments.length} environments.`);
