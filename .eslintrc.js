module.exports = {
    root: true,
    extends: ['expo', 'prettier'],
    parser: '@typescript-eslint/parser',
    parserOptions: { ecmaVersion: 'latest', sourceType: 'module', project: false },
    ignorePatterns: ['node_modules/', 'ios/', 'android/', '.expo/', 'dist/', 'web-build/'],
    rules: {
        'no-console': ['warn', { allow: ['warn', 'error'] }],
        '@typescript-eslint/consistent-type-imports': 'warn',
        '@typescript-eslint/no-unused-vars': ['warn', { argsIgnorePattern: '^_', varsIgnorePattern: '^_' }],
        'react/no-unescaped-entities': 'off',
    },
};
