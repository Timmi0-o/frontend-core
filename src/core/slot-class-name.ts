/**
 * Возвращает плоский CSS-класс `fc-<slot>` для стилизации слота китом.
 * При `variant === 'unstyled'` класс не вешается, чтобы CSS-селекторам не требовался `:not([data-variant='unstyled'])`.
 */
export const getSlotClassName = (slot: string, variant?: string): string | undefined => {
	return variant === 'unstyled' ? undefined : `fc-${slot}`
}
