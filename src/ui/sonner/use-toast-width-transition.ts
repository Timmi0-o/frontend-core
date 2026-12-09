import { useEffect, type RefObject } from 'react'

const TOAST_SELECTOR = '[data-sonner-toast]'
const RESIZING_ATTRIBUTE = 'data-resizing'
const RESIZE_FALLBACK_MS = 600

/**
 * Плавно меняет ширину тоста, когда у него меняется текст (`toast.loading` → `toast.success` с тем же id).
 *
 * Ширина тоста — `max-content`, а смена контента не меняет вычисленное значение свойства,
 * поэтому CSS-переход сам не запускается. Хук ловит мутацию, фиксирует старую ширину в px
 * и переводит её к новой; переход и обрезка заданы в `toast-anchor.css` по `data-resizing`.
 */
export const useToastWidthTransition = (toasterRef: RefObject<HTMLElement | null>): void => {
	useEffect(() => {
		const toaster = toasterRef.current

		if (!toaster) {
			return
		}

		const widths = new WeakMap<HTMLElement, number>()
		const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')

		const finishResize = (toast: HTMLElement) => {
			toast.removeAttribute(RESIZING_ATTRIBUTE)
			toast.style.removeProperty('width')
			toast.querySelector<HTMLElement>('[data-content]')?.style.removeProperty('min-width')
		}

		const animateWidth = (toast: HTMLElement) => {
			const isResizing = toast.hasAttribute(RESIZING_ATTRIBUTE)
			const fromWidth = isResizing ? toast.getBoundingClientRect().width : widths.get(toast)

			finishResize(toast)

			const toWidth = toast.getBoundingClientRect().width
			widths.set(toast, toWidth)

			if (
				fromWidth === undefined ||
				Math.abs(fromWidth - toWidth) < 1 ||
				reducedMotion.matches ||
				toast.getAttribute('data-swiping') === 'true'
			) {
				return
			}

			const content = toast.querySelector<HTMLElement>('[data-content]')
			const contentWidth = content?.getBoundingClientRect().width

			toast.setAttribute(RESIZING_ATTRIBUTE, '')
			toast.style.setProperty('width', `${fromWidth}px`, 'important')

			if (content && contentWidth !== undefined) {
				content.style.setProperty('min-width', `${contentWidth}px`)
			}

			toast.getBoundingClientRect()
			toast.style.setProperty('width', `${toWidth}px`, 'important')

			const fallbackTimer = window.setTimeout(() => finishResize(toast), RESIZE_FALLBACK_MS)

			const onTransitionEnd = (event: TransitionEvent) => {
				if (event.target !== toast || event.propertyName !== 'width') {
					return
				}

				window.clearTimeout(fallbackTimer)
				toast.removeEventListener('transitionend', onTransitionEnd)
				finishResize(toast)
			}

			toast.addEventListener('transitionend', onTransitionEnd)
		}

		const observer = new MutationObserver((mutations) => {
			const changedToasts = new Set<HTMLElement>()

			for (const mutation of mutations) {
				const target =
					mutation.target instanceof Element ? mutation.target : mutation.target.parentElement
				const toast = target?.closest<HTMLElement>(TOAST_SELECTOR)

				if (toast) {
					changedToasts.add(toast)
					continue
				}

				mutation.addedNodes.forEach((node) => {
					if (!(node instanceof HTMLElement)) {
						return
					}

					const addedToasts = node.matches(TOAST_SELECTOR)
						? [node]
						: node.querySelectorAll<HTMLElement>(TOAST_SELECTOR)

					addedToasts.forEach((toast) => widths.set(toast, toast.getBoundingClientRect().width))
				})
			}

			changedToasts.forEach(animateWidth)
		})

		observer.observe(toaster, { childList: true, characterData: true, subtree: true })

		return () => observer.disconnect()
	}, [toasterRef])
}
