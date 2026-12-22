import { readdirSync, readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

import { defineConfig, type Plugin } from 'vite'
import dts from 'vite-plugin-dts'

const root = dirname(fileURLToPath(import.meta.url))

const kitEntries = {
	'kits/ui-kit/index': resolve(root, 'src/kits/ui-kit/index.ts'),
	'hooks/index': resolve(root, 'src/hooks/index.ts'),
	'actions/index': resolve(root, 'src/actions/index.ts'),
	'utils/index': resolve(root, 'src/utils/index.ts'),
	'motion/index': resolve(root, 'src/motion/index.ts'),
} as const

const kits = ['social', 'admin'] as const

const CLIENT_CORE_CHUNKS = new Set([
	'core/create-compound-context.js',
	'core/use-inherited-ui-kit.js',
	'core/overlay-layer.js',
	'core/overlay-floating-dismiss-lock.js',
])

const isClientChunk = (fileName: string): boolean =>
	fileName.startsWith('ui/') ||
	fileName.startsWith('hooks/') ||
	fileName.startsWith('kits/') ||
	fileName.startsWith('motion/') ||
	CLIENT_CORE_CHUNKS.has(fileName)

/**
 * Копирует покомпонентные CSS-файлы китов и общую базу из src/kits в dist/kits
 * с сохранением относительной структуры каталогов.
 */
const emitKitStyles = (): Plugin => {
	const kitsRoot = resolve(root, 'src/kits')

	const listCssFiles = (dir: string): string[] =>
		readdirSync(dir, { withFileTypes: true })
			.filter((entry) => entry.isFile() && entry.name.endsWith('.css'))
			.map((entry) => entry.name)
			.sort()

	return {
		name: 'emit-kit-styles',
		generateBundle(_options, bundle) {
			for (const fileName of Object.keys(bundle)) {
				if (/^index\d*\.css$/.test(fileName)) {
					delete bundle[fileName]
				}
			}

			for (const fileName of listCssFiles(kitsRoot)) {
				this.emitFile({
					type: 'asset',
					fileName: `kits/${fileName}`,
					source: readFileSync(resolve(kitsRoot, fileName), 'utf8'),
				})
			}

			for (const kit of kits) {
				const kitDir = resolve(kitsRoot, kit)

				for (const fileName of listCssFiles(kitDir)) {
					this.emitFile({
						type: 'asset',
						fileName: `kits/${kit}/${fileName}`,
						source: readFileSync(resolve(kitDir, fileName), 'utf8'),
					})
				}
			}
		},
	}
}

export default defineConfig({
	resolve: {
		alias: {
			'@': resolve(root, 'src'),
		},
	},
	build: {
		lib: {
			entry: kitEntries,
			formats: ['es'],
		},
		cssCodeSplit: true,
		emptyOutDir: true,
		rollupOptions: {
			external: [
				'clsx',
				'react',
				'react-dom',
				'react/jsx-runtime',
				'react/jsx-dev-runtime',
				/^@base-ui\/react(?:\/|$)/,
				/^swiper(?:\/|$)/,
				/^framer-motion(?:\/|$)/,
				'sonner',
				'input-otp',
				'vaul',
				'next',
				/^next(?:\/|$)/,
				'zod',
			],
			output: {
				preserveModules: true,
				preserveModulesRoot: 'src',
				hoistTransitiveImports: false,
				entryFileNames: '[name].js',
				banner: (chunk) =>
					chunk.fileName.endsWith('.js') && isClientChunk(chunk.fileName) ? `'use client';\n` : '',
			},
		},
	},
	plugins: [
		emitKitStyles(),
		dts({
			tsconfigPath: resolve(root, 'tsconfig.build.json'),
			include: ['src'],
			exclude: ['playground'],
		}),
	],
})
