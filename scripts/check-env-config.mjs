import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { readDeploymentConfig, selectDeployment } from './deployment-config.mjs';

const require = createRequire(import.meta.url);
const configure = require('../app.config.js');
const baseConfig = require('../app.json').expo;
const environments = ['development', 'qa', 'staging', 'production'];
const bundleIds = new Set();
const schemes = new Set();
const deploymentConfig = await readDeploymentConfig();

for (const [branch, deployment] of Object.entries(
  deploymentConfig.deployments
)) {
  const { appEnv, basePath } = selectDeployment(deploymentConfig, branch);
  assert.ok(environments.includes(appEnv));
  process.env.APP_ENV = appEnv;
  if (basePath) process.env.EXPO_BASE_URL = basePath;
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
  assert.equal(config.experiments.baseUrl, basePath ? `/${basePath}` : '');
  assert.equal(config.extra.webBasePath, basePath ? `/${basePath}` : '');
  assert.equal(
    selectDeployment(deploymentConfig, branch).destination,
    deployment.path || '.'
  );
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

assert.throws(
  () => selectDeployment(deploymentConfig, 'unknown'),
  /Unsupported deployment branch: unknown/
);

const customDomainConfig = {
  ...deploymentConfig,
  siteUrl: new URL('https://shop.example.com/'),
};
assert.equal(selectDeployment(customDomainConfig, 'master').basePath, '');
assert.equal(selectDeployment(customDomainConfig, 'qa').basePath, 'qa');

const renamedRepositoryConfig = {
  ...deploymentConfig,
  siteUrl: new URL('https://owner.github.io/new-store/'),
};
assert.equal(
  selectDeployment(renamedRepositoryConfig, 'master').basePath,
  'new-store'
);
assert.equal(
  selectDeployment(renamedRepositoryConfig, 'qa').basePath,
  'new-store/qa'
);

console.log(
  `Validated Expo and site deployment config for ${environments.length} environments.`
);
