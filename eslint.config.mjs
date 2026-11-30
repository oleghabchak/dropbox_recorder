import stylistic from '@stylistic/eslint-plugin';
import { globalIgnores } from 'eslint/config';
import next from 'eslint-config-next/core-web-vitals';
import boundaries from 'eslint-plugin-boundaries';
import simpleImportSort from 'eslint-plugin-simple-import-sort';

const eslintConfig = [
	...next,
	globalIgnores(['node_modules/**', '.next/**', 'out/**', 'build/**', 'next-env.d.ts']),
	{
		files: ['**/*.{ts,tsx}'],
		ignores: [
			'node_modules/**',
			'.next/**',
			'out/**',
			'build/**',
			'next-env.d.ts',
		],
		plugins: {
			'@stylistic': stylistic,
			'simple-import-sort': simpleImportSort,
			boundaries,
		},
		settings: {
			// FSD layers, low → high. `boundaries/dependencies` enforces: a layer may import
			// only from itself and lower layers (see the policy below).
			//
			// `widgets`, `features` and `entities` are declared **per slice** (`src/widgets/*`), so the
			// plugin can tell one slice from another and a cross-slice import is a policy violation
			// instead of an invisible self-import. Imports inside a slice are the same element and are
			// never checked, which is why relative imports there stay free. `shared`, `app` and `core`
			// stay whole (`**`), so `shared → shared` is allowed.
			'boundaries/include': ['src/**/*'],
			'boundaries/elements': [
				{ type: 'core', pattern: 'src/core/**' },
				{ type: 'app', pattern: 'src/app/**' },
				{ type: 'widgets', pattern: 'src/widgets/*', capture: ['slice'] },
				{ type: 'features', pattern: 'src/features/*', capture: ['slice'] },
				{ type: 'entities', pattern: 'src/entities/*', capture: ['slice'] },
				{ type: 'shared', pattern: 'src/shared/**' },
			],
			'import/resolver': { typescript: { project: './tsconfig.json' } },
		},
		rules: {
			/* Base JS */
			'no-console': ['warn', { allow: ['warn', 'error'] }],
			'no-unreachable': 'error',
			'no-duplicate-imports': 'error',
			'no-unused-expressions': 'error',
			'no-eval': 'error',
			'no-new-func': 'error',
			'no-implied-eval': 'error',
			'no-self-compare': 'error',
			'no-return-assign': 'error',
			'no-loop-func': 'error',
			'no-inner-declarations': 'error',
			'no-var': 'error',
			'prefer-const': 'error',
			'eqeqeq': ['error', 'always'],
			'camelcase': ['error', { properties: 'always' }],
			'no-underscore-dangle': 'error',

			/* Formatting — @stylistic (core format rules are deprecated in ESLint 9) */
			'@stylistic/semi': ['error', 'always'],
			'@stylistic/quotes': ['error', 'single'],
			'@stylistic/indent': ['error', 'tab'],
			'@stylistic/comma-dangle': ['error', 'always-multiline'],
			'@stylistic/comma-spacing': ['error', { before: false, after: true }],
			'@stylistic/object-curly-spacing': ['error', 'always'],
			'@stylistic/key-spacing': ['error', { afterColon: true }],
			'@stylistic/max-len': [
				'warn',
				{
					code: 120,
					tabWidth: 2,
					ignoreComments: true,
					ignoreStrings: true,
					ignoreTemplateLiterals: true,
					ignoreRegExpLiterals: true,
				},
			],

			/* Complexity */
			'max-params': ['warn', 4],
			'complexity': ['warn', 10],
			'max-lines-per-function': ['warn', 150],
			'prefer-arrow-callback': 'error',
			'prefer-spread': 'warn',
			'prefer-template': 'warn',
			'object-shorthand': 'warn',
			'prefer-destructuring': 'warn',

			/* TypeScript */
			'@typescript-eslint/no-unused-vars': 'error',
			'@typescript-eslint/no-empty-function': 'error',
			'@typescript-eslint/no-empty-object-type': 'error',
			'@typescript-eslint/no-explicit-any': 'error',
			'@typescript-eslint/no-require-imports': 'error',
			'@typescript-eslint/consistent-type-imports': 'error',

			/* React */
			'react/jsx-key': 'error',
			'react/jsx-no-duplicate-props': 'error',
			'react/jsx-no-undef': 'error',
			'react/no-array-index-key': 'warn',
			'react/no-danger': 'warn',
			'react/self-closing-comp': 'error',

			/* Hooks */
			'react-hooks/rules-of-hooks': 'error',
			'react-hooks/exhaustive-deps': 'warn',

			/* A11y */
			'jsx-a11y/alt-text': 'error',
			'jsx-a11y/anchor-is-valid': 'error',
			'jsx-a11y/click-events-have-key-events': 'warn',
			'jsx-a11y/no-static-element-interactions': 'warn',

			/* Import */
			'simple-import-sort/imports': [
				'error',
				{
					groups: [
						['^next(/.*|$)'],
						['^react$', '^react-dom', '^react-router'],
						['^@?\\w'],
						['^(@core|@app|@widgets|@features|@entities|@shared|src)(?!.*\\.(s?css|scss|css|svg|png|jpg|jpeg|gif|webp)(\\?url)?$)(/.*|$)'],
						['^\\.'],
						['^.+\\.(s?css|scss|css|svg|png|jpg|jpeg|gif|webp)(\\?url)?$'],
					],
				},
			],
			'simple-import-sort/exports': 'error',

			/* FSD boundaries — a layer may import only from itself and lower layers */
			'boundaries/dependencies': ['error', {
				default: 'disallow',
				policies: [
					{ from: { element: { types: 'shared' } }, allow: { to: { element: { types: { anyOf: ['shared'] } } } } },
					// same-layer types are absent on purpose: a slice is one element, so an import inside it
					// is never checked, and an import from a *sibling* slice has nothing to allow it
					{ from: { element: { types: 'entities' } }, allow: { to: { element: { types: { anyOf: ['shared'] } } } } },
					{ from: { element: { types: 'features' } }, allow: { to: { element: { types: { anyOf: ['shared', 'entities'] } } } } },
					{ from: { element: { types: 'widgets' } }, allow: { to: { element: { types: { anyOf: ['shared', 'entities', 'features'] } } } } },
					{ from: { element: { types: 'app' } }, allow: { to: { element: { types: { anyOf: ['shared', 'entities', 'features', 'widgets', 'app'] } } } } },
					{ from: { element: { types: 'core' } }, allow: { to: { element: { types: { anyOf: ['shared', 'entities', 'features', 'widgets', 'app', 'core'] } } } } },
				],
			}],
		},
	},
];

export default eslintConfig;