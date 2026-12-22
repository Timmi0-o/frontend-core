import { defineConfig } from 'oxlint'

export default defineConfig({
	plugins: ['eslint', 'typescript', 'react', 'jsx-a11y', 'import'],
	categories: {
		correctness: 'off',
	},
	env: {
		browser: true,
		node: true,
	},
	options: {
		typeAware: true,
		respectEslintDisableDirectives: true,
	},
	ignorePatterns: ['dist/**', 'node_modules/**', 'oxlint.config.mjs'],
	settings: {
		'import/resolver': {
			typescript: { alwaysTryTypes: true, project: './tsconfig.json' },
			node: true,
		},
	},
	rules: {
		// React & React Hooks
		'react/display-name': 'error',
		'react/jsx-key': 'error',
		'react/jsx-no-comment-textnodes': 'error',
		'react/jsx-no-duplicate-props': 'error',
		'react/jsx-no-undef': 'error',
		'react/no-children-prop': 'error',
		'react/no-danger-with-children': 'error',
		'react/no-direct-mutation-state': 'error',
		'react/no-find-dom-node': 'error',
		'react/no-is-mounted': 'error',
		'react/no-render-return-value': 'error',
		'react/no-string-refs': 'error',
		'react/no-unescaped-entities': 'error',
		'react/require-render-return': 'error',
		'react/rules-of-hooks': 'error',
		'react/exhaustive-deps': 'off',
		'react/incompatible-library': 'off',
		'react/static-components': 'error',
		'react/use-memo': 'error',
		'react/preserve-manual-memoization': 'error',
		'react/immutability': 'error',
		'react/globals': 'error',
		'react/refs': 'error',
		'react/set-state-in-effect': 'warn',
		'react/error-boundaries': 'error',
		'react/purity': 'warn',
		'react/set-state-in-render': 'error',
		'react/unsupported-syntax': 'warn',

		// Import & JSX a11y
		'import/no-anonymous-default-export': 'warn',
		'jsx-a11y/alt-text': ['warn', { elements: ['img'], img: ['Image'] }],
		'jsx-a11y/aria-props': 'warn',
		'jsx-a11y/aria-proptypes': 'warn',
		'jsx-a11y/aria-unsupported-elements': 'warn',
		'jsx-a11y/role-has-required-aria-props': 'warn',
		'jsx-a11y/role-supports-aria-props': 'warn',

		// TypeScript recommended
		'typescript/ban-ts-comment': 'error',
		'typescript/no-array-constructor': 'error',
		'typescript/no-duplicate-enum-values': 'error',
		'typescript/no-empty-object-type': ['error', { allowInterfaces: 'with-single-extends' }],
		'typescript/no-explicit-any': 'error',
		'typescript/no-extra-non-null-assertion': 'error',
		'typescript/no-misused-new': 'error',
		'typescript/no-namespace': 'error',
		'typescript/no-non-null-asserted-optional-chain': 'error',
		'typescript/no-require-imports': 'error',
		'typescript/no-this-alias': 'error',
		'typescript/no-unnecessary-type-constraint': 'error',
		'typescript/no-unsafe-declaration-merging': 'error',
		'typescript/no-unsafe-function-type': 'error',
		'typescript/no-unused-expressions': 'warn',
		'typescript/no-wrapper-object-types': 'error',
		'typescript/prefer-as-const': 'error',
		'typescript/prefer-namespace-keyword': 'error',
		'typescript/triple-slash-reference': 'error',

		// Extra safety
		'no-unused-private-class-members': 'error',
	},
	overrides: [
		{
			files: ['**/*.{ts,tsx,mts,cts}'],
			rules: {
				'no-var': 'error',
				'prefer-const': 'error',
				'prefer-rest-params': 'error',
				'prefer-spread': 'error',
				'no-unused-vars': 'error',
			},
		},
	],
})
