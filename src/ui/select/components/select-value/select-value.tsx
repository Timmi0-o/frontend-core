'use client'

import type { ReactElement } from 'react'

import { cn } from '@/core/cn'
import { getSlotClassName } from '@/core/slot-class-name'
import { resolveChildSlotVariant } from '@/core/slot-variant'

import { SELECT_DISPLAY_NAMES } from '../../constants/select.constants'
import {
	useSelectChrome,
	useSelectInteraction,
	useSelectSelection,
} from '../../context/select-context'
import { renderSelectSlot } from '../../helpers/render-select-slot'
import type { ISelectValueProps } from '../../types/i-select-props'

export const SelectValue = ({
	className,
	variant: variantProp,
	children,
}: ISelectValueProps): ReactElement => {
	const { isLoading } = useSelectInteraction()
	const { placeholder, loadingLabel, variant: contextVariant } = useSelectChrome()
	const { selectedItems, triggerLabel } = useSelectSelection()
	const variant = resolveChildSlotVariant(variantProp, contextVariant, 'default')
	const isPlaceholder = !isLoading && selectedItems.length === 0
	const defaultChildren = isLoading ? loadingLabel : isPlaceholder ? placeholder : triggerLabel

	return (
		<span
			data-slot="select-value"
			data-variant={variant}
			data-placeholder={isPlaceholder ? '' : undefined}
			data-rich={children != null ? '' : undefined}
			className={cn(getSlotClassName('select-value', variant), className)}
		>
			{renderSelectSlot(
				children,
				{
					defaultChildren,
					isPlaceholder,
					state: { selectedItems },
				},
				defaultChildren,
			)}
		</span>
	)
}

SelectValue.displayName = SELECT_DISPLAY_NAMES.VALUE
