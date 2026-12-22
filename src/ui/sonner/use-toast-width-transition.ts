import { useEffect, type RefObject } from 'react'

const TOAST_SELECTOR = '[data-sonner-toast]'
const RESIZING_ATTRIBUTE = 'data-resizing'
const RESIZE_DURATION_MS = 280
const RESIZE_EASING = 'cubic-bezier(0.2, 0.9, 0.28, 1)'

/**
 * Плавно меняет ширину тоста, когда у него меняется текст (`toast.loading` → `toast.success` с тем же id).
 *
 * Ширина тоста — `max-content`, а смена контента не меняет вычисленное значение свойства,
 * поэтому CSS-переход сам не запускается. Хук ловит мутацию, замеряет новую естественную ширину
 * и запускает Web Animations API (`Element.animate`) от старой ширины к новой; обрезка во время
 * анимации задана в `toast-anchor.css` по `data-resizing`.
 */
export const useToastWidthTransition = (toasterRef: RefObject<HTMLElement | null>): void => {
	useEffect(() => {
		const toaster = toasterRef.current

		if (!toaster) {
			return
		}

		const widths = new WeakMap<HTMLElement, number>()
		const activeAnimations = new WeakMap<HTMLElement, Animation>()
		const runningAnimations = new Set<Animation>()
		const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')

		const cleanupResize = (toast: HTMLElement) => {
			toast.removeAttribute(RESIZING_ATTRIBUTE)
			toast.querySelector<HTMLElement>('[data-content]')?.style.removeProperty('min-width')
		}

		const animateWidth = (toast: HTMLElement) => {
			const previousAnimation = activeAnimations.get(toast)
			let fromWidth: number | undefined

			if (previousAnimation) {
				fromWidth = toast.getBoundingClientRect().width
				activeAnimations.delete(toast)
				runningAnimations.delete(previousAnimation)
				previousAnimation.cancel()
				cleanupResize(toast)
			} else {
				fromWidth = widths.get(toast)
			}

			const toWidth = toast.getBoundingClientRect().width
			widths.set(toast, toWidth)

			if (
				fromWidth === undefined ||
				Math.abs(fromWidth - toWidth) < 1 ||
				reducedMotion.matches ||
				toast.getAttribute('data-swiping') === 'true' ||
				typeof toast.animate !== 'function'
			) {
				return
			}

			const content = toast.querySelector<HTMLElement>('[data-content]')
			const contentWidth = content?.getBoundingClientRect().width

			toast.setAttribute(RESIZING_ATTRIBUTE, '')

			if (content && contentWidth !== undefined) {
				content.style.setProperty('min-width', `${contentWidth}px`)
			}

			const animation = toast.animate([{ width: `${fromWidth}px` }, { width: `${toWidth}px` }], {
				duration: RESIZE_DURATION_MS,
				easing: RESIZE_EASING,
			})

			activeAnimations.set(toast, animation)
			runningAnimations.add(animation)

			const handleAnimationEnd = () => {
				runningAnimations.delete(animation)

				if (activeAnimations.get(toast) === animation) {
					activeAnimations.delete(toast)
					cleanupResize(toast)
				}
			}

			animation.onfinish = handleAnimationEnd
			animation.oncancel = handleAnimationEnd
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

					addedToasts.forEach((addedToast) =>
						widths.set(addedToast, addedToast.getBoundingClientRect().width),
					)
				})
			}

			changedToasts.forEach(animateWidth)
		})

		observer.observe(toaster, { childList: true, characterData: true, subtree: true })

		return () => {
			observer.disconnect()
			runningAnimations.forEach((animation) => animation.cancel())
			runningAnimations.clear()
		}
	}, [toasterRef])
}
