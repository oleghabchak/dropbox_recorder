module.exports = {
  extends: ['@commitlint/config-conventional'],
  rules: {
    'header-max-length': [2, 'always', 100],
    'scope-enum': [
      2,
      'always',
      ['core', 'app', 'widgets', 'features', 'entities', 'shared', 'config', 'ci', 'deps', 'deps-dev'],
    ],
  },
};
