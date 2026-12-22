'use client'

import type { MouseEvent, PointerEvent, ReactElement } from 'react'

import { cn } from '@/core/cn'
import { getSlotClassName } from '@/core/slot-class-name'
import { resolveChildSlotVariant } from '@/core/slot-variant'

import { SELECT_DISPLAY_NAMES } from '../../constants/select.constants'
import {
	useSelectChrome,
	useSelectInteraction,
	useSelectSelection,
} from '../../context/select-context'
import type { ISelectClearProps } from '../../types/i-select-props'

const ClearIcon = (): ReactElement => {
	return (
		<svg viewBox="0 0 16 16" width="16" height="16" fill="none" aria-hidden="true">
			<path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
		</svg>
	)
}

export const SelectClear = ({
	className,
	variant: variantProp,
}: ISelectClearProps): ReactElement | null => {
	const { isClearable, variant: contextVariant } = useSelectChrome()
	const { isDisabled, handleClear } = useSelectInteraction()
	const { selectedItems } = useSelectSelection()
	const variant = resolveChildSlotVariant(variantProp, contextVariant, 'default')

	if (!isClearable || isDisabled || selectedItems.length === 0) {
		return null
	}

	const stopTriggerToggle = (
		event: MouseEvent<HTMLSpanElement> | PointerEvent<HTMLSpanElement>,
	): void => {
		event.preventDefault()
		event.stopPropagation()
	}

	return (
		<span
			data-slot="select-clear"
			data-variant={variant}
			role="button"
			tabIndex={-1}
			aria-label="Очистить"
			className={cn(getSlotClassName('select-clear', variant), className)}
			onPointerDown={stopTriggerToggle}
			onClick={(event) => {
				stopTriggerToggle(event)
				handleClear()
			}}
		>
			<ClearIcon />
		</span>
	)
}

SelectClear.displayName = SELECT_DISPLAY_NAMES.CLEAR
