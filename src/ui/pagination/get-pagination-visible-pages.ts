export type TPaginationPageSlot = number | 'ellipsis'

export interface IGetPaginationVisiblePagesOptions {
	/** Сколько соседних страниц показывать с каждой стороны от текущей. По умолчанию 1. */
	neighborRadius?: number
}

/**
 * Возвращает фиксированное число слотов пагинации: первая и последняя страницы,
 * текущая страница с соседями и многоточия. У краёв окна отображаются подряд идущие страницы.
 * Если страниц не больше числа слотов, возвращает их все без многоточий.
 */
export const getPaginationVisiblePages = (
	currentPage: number,
	totalPages: number,
	{ neighborRadius = 1 }: IGetPaginationVisiblePagesOptions = {},
): TPaginationPageSlot[] => {
	if (totalPages <= 0) {
		return []
	}

	const slotCount = neighborRadius * 2 + 5

	if (totalPages <= slotCount) {
		return Array.from({ length: totalPages }, (_, index) => index + 1)
	}

	const page = Math.min(Math.max(currentPage, 1), totalPages)
	const startPage = page - neighborRadius
	const endPage = page + neighborRadius
	const edgeLength = slotCount - 2

	if (startPage <= 3) {
		return [...Array.from({ length: edgeLength }, (_, index) => index + 1), 'ellipsis', totalPages]
	}

	if (endPage >= totalPages - 2) {
		return [
			1,
			'ellipsis',
			...Array.from({ length: edgeLength }, (_, index) => totalPages - edgeLength + 1 + index),
		]
	}

	return [
		1,
		'ellipsis',
		...Array.from({ length: neighborRadius * 2 + 1 }, (_, index) => startPage + index),
		'ellipsis',
		totalPages,
	]
}
