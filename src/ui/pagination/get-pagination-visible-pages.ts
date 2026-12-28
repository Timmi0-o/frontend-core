export type TPaginationPageSlot = number | 'ellipsis'

export interface IGetPaginationVisiblePagesOptions {
	/** Сколько соседних страниц показывать с каждой стороны от текущей. По умолчанию 1. */
	neighborRadius?: number
}

/**
 * Возвращает номера страниц для пагинации с многоточиями: всегда первая и последняя,
 * текущая и `neighborRadius` соседей. Если страниц мало, возвращает их все без многоточий.
 */
export const getPaginationVisiblePages = (
	currentPage: number,
	totalPages: number,
	{ neighborRadius = 1 }: IGetPaginationVisiblePagesOptions = {},
): TPaginationPageSlot[] => {
	if (totalPages <= 0) {
		return []
	}

	const maxCompactLength = neighborRadius * 2 + 5

	if (totalPages <= maxCompactLength) {
		return Array.from({ length: totalPages }, (_, index) => index + 1)
	}

	const pageSet = new Set<number>([1, totalPages])

	for (
		let pageNumber = currentPage - neighborRadius;
		pageNumber <= currentPage + neighborRadius;
		pageNumber++
	) {
		if (pageNumber >= 1 && pageNumber <= totalPages) {
			pageSet.add(pageNumber)
		}
	}

	const sortedPages = Array.from(pageSet).sort((leftPage, rightPage) => leftPage - rightPage)
	const slots: TPaginationPageSlot[] = []

	for (let index = 0; index < sortedPages.length; index++) {
		const pageNumber = sortedPages[index]
		const previousPage = sortedPages[index - 1]

		if (previousPage !== undefined && pageNumber - previousPage === 2) {
			slots.push(previousPage + 1)
		} else if (previousPage !== undefined && pageNumber - previousPage > 2) {
			slots.push('ellipsis')
		}

		slots.push(pageNumber)
	}

	return slots
}
