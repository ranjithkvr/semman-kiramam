const ENVIRONMENTS = {
  development: {
    label: 'Development',
    applicationId: 'com.semmankiramam.app.dev',
  },
  qa: {
    label: 'QA',
    applicationId: 'com.semmankiramam.app.qa',
  },
  staging: {
    label: 'Stage',
    applicationId: 'com.semmankiramam.app.staging',
  },
  production: {
    label: '',
    applicationId: 'com.semmankiramam.app',
  },
};

module.exports = ({ config }) => {
  const appEnv = process.env.APP_ENV || 'development';
  const environment = Object.prototype.hasOwnProperty.call(ENVIRONMENTS, appEnv)
    ? ENVIRONMENTS[appEnv]
    : undefined;

  if (!environment) {
    throw new Error(
      `Invalid APP_ENV "${appEnv}". Choose development, qa, staging, or production.`
    );
  }

  const isProduction = appEnv === 'production';
  const appName = environment.label
    ? `Semman Kiramam ${environment.label}`
    : 'Semman Kiramam';
  const basePath = (process.env.EXPO_BASE_URL || '').replace(/^\/+|\/+$/g, '');
  const baseUrl = basePath ? `/${basePath}` : '';
  const easProjectId =
    process.env.EAS_PROJECT_ID || config.extra?.eas?.projectId;

  return {
    ...config,
    name: appName,
    scheme: isProduction ? 'semmankiramam' : `semmankiramam-${appEnv}`,
    ios: {
      ...config.ios,
      bundleIdentifier: environment.applicationId,
    },
    android: {
      ...config.android,
      package: environment.applicationId,
    },
    web: {
      ...config.web,
      output: 'static',
    },
    experiments: {
      ...config.experiments,
      baseUrl,
    },
    extra: {
      ...config.extra,
      appEnv,
      webBasePath: baseUrl,
      ...(easProjectId
        ? {
            eas: {
              ...config.extra?.eas,
              projectId: easProjectId,
            },
          }
        : {}),
    },
  };
};
