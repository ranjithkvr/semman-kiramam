import { appendFile } from 'node:fs/promises';
import { readDeploymentConfig, selectDeployment } from './deployment-config.mjs';

const branch = process.argv[2];
if (!branch) {
  throw new Error('Provide the deployment branch name.');
}

const config = await readDeploymentConfig();
const deployment = selectDeployment(config, branch);
const githubEnv = process.env.GITHUB_ENV;
const githubOutput = process.env.GITHUB_OUTPUT;

if (Boolean(githubEnv) !== Boolean(githubOutput)) {
  throw new Error('Both GITHUB_ENV and GITHUB_OUTPUT must be set, or neither.');
}

if (githubEnv && githubOutput) {
  await appendFile(
    githubEnv,
    `APP_ENV=${deployment.appEnv}\nEXPO_BASE_URL=${deployment.basePath}\n`
  );
  await appendFile(githubOutput, `destination=${deployment.destination}\n`);
} else {
  process.stdout.write(`${JSON.stringify(deployment)}\n`);
}
