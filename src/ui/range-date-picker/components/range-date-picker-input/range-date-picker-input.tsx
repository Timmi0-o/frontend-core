'use client'

import type { ReactElement } from 'react'

import { cn } from '@/core/cn'
import { getSlotClassName } from '@/core/slot-class-name'
import { resolveChildSlotVariant } from '@/core/slot-variant'
import { Popover } from '@/ui/popover/popover'

import { RANGE_DATE_PICKER_DISPLAY_NAMES } from '../../constants/range-date-picker.constants'
import { useRangeDatePickerContext } from '../../context/range-date-picker-context'
import type { IRangeDatePickerInputProps } from '../../types/i-range-date-picker-props'

const CalendarIcon = (): ReactElement => {
	return (
		<svg viewBox="0 0 16 16" width="16" height="16" fill="none" aria-hidden="true">
			<rect x="2.5" y="3.5" width="11" height="10" rx="2" stroke="currentColor" strokeWidth="1.5" />
			<path
				d="M2.5 6.5h11M5.5 2.5v2M10.5 2.5v2"
				stroke="currentColor"
				strokeWidth="1.5"
				strokeLinecap="round"
			/>
		</svg>
	)
}

export const RangeDatePickerInput = ({
	className,
	variant: variantProp,
	...rest
}: IRangeDatePickerInputProps): ReactElement => {
	const {
		displayValue,
		placeholder,
		isOpen,
		isDisabled,
		isMobile,
		size,
		variant: contextVariant,
		handleOpenChange,
	} = useRangeDatePickerContext()
	const variant = resolveChildSlotVariant(variantProp, contextVariant, 'default')

	const handleClick: IRangeDatePickerInputProps['onClick'] = (event) => {
		rest.onClick?.(event)

		if (isMobile && !isDisabled) {
			handleOpenChange(!isOpen)
		}
	}

	const input = (
		<button
			{...rest}
			type="button"
			disabled={isDisabled}
			aria-expanded={isOpen}
			aria-label={placeholder}
			data-slot="date-picker-input"
			data-size={size}
			data-variant={variant}
			data-disabled={isDisabled ? '' : undefined}
			data-open={isOpen ? '' : undefined}
			className={cn(getSlotClassName('date-picker-input', variant), className)}
			onClick={handleClick}
		>
			<span
				data-slot="date-picker-value"
				data-empty={displayValue ? undefined : ''}
				className="fc-date-picker-value"
			>
				{displayValue || placeholder}
			</span>
			<span data-slot="date-picker-icon" className="fc-date-picker-icon">
				<CalendarIcon />
			</span>
		</button>
	)

	if (isMobile) {
		return input
	}

	return <Popover.Trigger>{input}</Popover.Trigger>
}

RangeDatePickerInput.displayName = RANGE_DATE_PICKER_DISPLAY_NAMES.INPUT
