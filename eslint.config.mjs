import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';
import prettierConfig from 'eslint-config-prettier';
import boundaries from 'eslint-plugin-boundaries';
import simpleImportSort from 'eslint-plugin-simple-import-sort';

const eslintConfig = defineConfig([
    ...nextVitals,
    ...nextTs,
    {
        plugins: {
            'simple-import-sort': simpleImportSort,
            boundaries,
        },
        settings: {
            'boundaries/include': ['src/**/*'],
            'boundaries/elements': [
                { type: 'app', pattern: 'src/app/**/*', partialMatch: false },
                { type: 'widgets', pattern: 'src/widgets/*' },
                { type: 'features', pattern: 'src/features/*' },
                { type: 'entities', pattern: 'src/entities/*' },
                { type: 'shared', pattern: 'src/shared/**/*', partialMatch: false },
                { type: 'generated', pattern: 'src/generated/**/*', partialMatch: false },
            ],
        },
        rules: {
            '@typescript-eslint/no-unused-vars': [
                'warn',
                {
                    argsIgnorePattern: '^_',
                    varsIgnorePattern: '^_',
                    caughtErrorsIgnorePattern: '^_',
                },
            ],
            '@typescript-eslint/consistent-type-imports': [
                'warn',
                {
                    prefer: 'type-imports',
                    fixStyle: 'inline-type-imports',
                },
            ],
            'simple-import-sort/imports': 'warn',
            'simple-import-sort/exports': 'warn',
            'boundaries/dependencies': [
                'error',
                {
                    default: 'disallow',
                    policies: [
                        {
                            from: { element: { type: 'app' } },
                            allow: {
                                to: {
                                    element: {
                                        type: ['app', 'widgets', 'features', 'entities', 'shared', 'generated'],
                                    },
                                },
                            },
                        },
                        {
                            from: { element: { type: 'widgets' } },
                            allow: { to: { element: { type: ['features', 'entities', 'shared'] } } },
                        },
                        {
                            from: { element: { type: 'features' } },
                            allow: { to: { element: { type: ['entities', 'shared'] } } },
                        },
                        {
                            from: { element: { type: 'entities' } },
                            allow: { to: { element: { type: ['entities', 'shared'] } } },
                        },
                        {
                            from: { element: { type: 'shared' } },
                            allow: { to: { element: { type: ['shared', 'generated'] } } },
                        },
                    ],
                },
            ],
        },
    },
    prettierConfig,
    globalIgnores(['.next/**', 'out/**', 'build/**', 'next-env.d.ts', 'src/generated/**', '.github/modernize/**']),
]);

export default eslintConfig;
