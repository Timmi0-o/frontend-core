import { resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

import react from '@vitejs/plugin-react'
import type { AtRule, Node, Plugin as PostcssPlugin } from 'postcss'
import { defineConfig } from 'vite'

const playgroundRoot = dirname(fileURLToPath(import.meta.url))
const packageRoot = resolve(playgroundRoot, '..')

const isInsideKeyframes = (node: Node): boolean => {
	let current = node.parent
	while (current) {
		if (current.type === 'atrule' && /keyframes$/i.test((current as AtRule).name)) {
			return true
		}
		current = current.parent
	}
	return false
}

/**
 * В production каждое приложение подключает только один кит, поэтому CSS плоский (.fc-*).
 * В playground оба кита живут на одной странице — этот PostCSS-плагин оборачивает их в [data-ui-kit].
 */
const scopeKitStylesForPlayground = (): PostcssPlugin => ({
	postcssPlugin: 'scope-kit-styles-for-playground',
	Rule(rule) {
		if (isInsideKeyframes(rule)) return

		const file = rule.source?.input.file
		if (!file) return

		const match = file.match(/\/src\/kits\/(social|admin)\/([^/]+\.css)$/)
		if (!match) return

		const kit = match[1]
		const fileName = match[2]
		if (fileName === 'styles.css' || fileName === 'tokens.css' || fileName === 'scrollbar.css') {
			return
		}

		const kitAttr = `[data-ui-kit='${kit}']`
		const scoped: string[] = []

		for (const selector of rule.selectors) {
			if (selector.includes('[data-ui-kit')) {
				scoped.push(selector)
				continue
			}

			const darkMatch = selector.match(
				/^((?:html\.dark|\.dark|\[data-theme=['"]dark['"]\])\s+)(.*)$/,
			)
			if (darkMatch) {
				scoped.push(`${darkMatch[1]}${kitAttr} ${darkMatch[2]}`)
				continue
			}

			scoped.push(`${kitAttr} ${selector}`)
			if (selector.startsWith('.') || selector.startsWith('[')) {
				scoped.push(`${kitAttr}${selector}`)
			}
		}

		rule.selector = scoped.join(', ')
	},
})

export default defineConfig({
	root: playgroundRoot,
	plugins: [react()],
	css: {
		postcss: {
			plugins: [scopeKitStylesForPlayground()],
		},
	},
	resolve: {
		alias: {
			'@': resolve(packageRoot, 'src'),
		},
	},
	appType: 'spa',
	server: {
		port: 5173,
	},
})
