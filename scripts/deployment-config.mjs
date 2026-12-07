import { readFile } from 'node:fs/promises';

const configPath = new URL('../deployment.config.json', import.meta.url);
const supportedEnvironments = new Set([
  'development',
  'qa',
  'staging',
  'production',
]);

export async function readDeploymentConfig() {
  const config = JSON.parse(await readFile(configPath, 'utf8'));

  if (typeof config.siteUrl !== 'string') {
    throw new Error('deployment.config.json must define a siteUrl.');
  }

  const siteUrl = new URL(config.siteUrl);
  if (
    siteUrl.protocol !== 'https:' ||
    siteUrl.username ||
    siteUrl.password ||
    siteUrl.search ||
    siteUrl.hash ||
    !siteUrl.pathname.endsWith('/')
  ) {
    throw new Error(
      'siteUrl must be an HTTPS URL ending in /, without a query or fragment.'
    );
  }

  if (!config.deployments || typeof config.deployments !== 'object') {
    throw new Error('deployment.config.json must define deployments.');
  }

  const entries = Object.entries(config.deployments);
  const configuredEnvironments = new Set();
  const configuredPaths = new Set();
  for (const [branch, deployment] of entries) {
    if (
      !/^[A-Za-z0-9._-]+$/.test(branch) ||
      !deployment ||
      !supportedEnvironments.has(deployment.appEnv)
    ) {
      throw new Error(`Invalid deployment configuration for branch "${branch}".`);
    }

    if (
      typeof deployment.path !== 'string' ||
      (deployment.path !== '' &&
        !/^[A-Za-z0-9_-]+(?:\/[A-Za-z0-9_-]+)*$/.test(deployment.path))
    ) {
      throw new Error(`Invalid deployment path for branch "${branch}".`);
    }

    if (configuredEnvironments.has(deployment.appEnv)) {
      throw new Error(`Duplicate deployment environment "${deployment.appEnv}".`);
    }
    if (configuredPaths.has(deployment.path)) {
      throw new Error(`Duplicate deployment path "${deployment.path}".`);
    }

    configuredEnvironments.add(deployment.appEnv);
    configuredPaths.add(deployment.path);
  }

  for (const environment of supportedEnvironments) {
    if (!configuredEnvironments.has(environment)) {
      throw new Error(`Missing deployment configuration for "${environment}".`);
    }
  }

  return { ...config, siteUrl };
}

export function selectDeployment(config, branch) {
  const deployment = config.deployments[branch];
  if (!deployment) {
    throw new Error(`Unsupported deployment branch: ${branch}`);
  }

  const sitePath = config.siteUrl.pathname.replace(/^\/+|\/+$/g, '');
  const basePath = [sitePath, deployment.path].filter(Boolean).join('/');

  return {
    appEnv: deployment.appEnv,
    basePath,
    destination: deployment.path || '.',
  };
}
