import type { ZodSchema } from 'zod'

import { defaultQueryFormatter } from './default-query-formatter'
import { sanitizeQueryFiltersBySchema } from './sanitize-query-filters-by-schema'
import type { IActionFilters } from './types/i-action.types'

/**
 * Дописывает к URL query string из zod-проверенных фильтров.
 * Нужен abstractAction().GET и abstractAction().SSE перед fetch.
 */
export const setQueryFilters = async <TFilters>(
	url: string,
	filters: IActionFilters<TFilters> | undefined,
	requestQueryValidationSchema?: ZodSchema<TFilters>,
	customFormatter?: (filters: IActionFilters<TFilters>) => Record<string, string> | undefined,
): Promise<string> => {
	if (requestQueryValidationSchema && filters) {
		const sanitizedFilters = sanitizeQueryFiltersBySchema(requestQueryValidationSchema, filters)

		if (Object.keys(sanitizedFilters).length) {
			const formattedParams = customFormatter
				? customFormatter(sanitizedFilters)
				: defaultQueryFormatter(sanitizedFilters)

			const searchParams = new URLSearchParams()

			if (formattedParams) {
				Object.entries(formattedParams).forEach(([key, value]) => {
					searchParams.set(key, value)
				})
			}

			if ([...searchParams.keys()].length > 0) {
				url += `?${searchParams.toString()}`
			}
		}
	}

	return url
}
