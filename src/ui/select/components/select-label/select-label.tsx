'use client'

import type { ReactElement } from 'react'

import { cn } from '@/core/cn'
import { getSlotClassName } from '@/core/slot-class-name'
import { resolveChildSlotVariant } from '@/core/slot-variant'

import { SELECT_DISPLAY_NAMES } from '../../constants/select.constants'
import { useSelectChrome } from '../../context/select-context'
import type { ISelectLabelProps } from '../../types/i-select-props'

export const SelectLabel = ({
	className,
	variant: variantProp,
	children,
}: ISelectLabelProps): ReactElement | null => {
	const { fieldLabel, variant: contextVariant } = useSelectChrome()
	const variant = resolveChildSlotVariant(variantProp, contextVariant, 'default')
	const content = children ?? fieldLabel

	if (content == null || content === '') {
		return null
	}

	return (
		<label
			data-slot="select-label"
			data-variant={variant}
			className={cn(getSlotClassName('select-label', variant), className)}
		>
			{content}
		</label>
	)
}

SelectLabel.displayName = SELECT_DISPLAY_NAMES.LABEL
