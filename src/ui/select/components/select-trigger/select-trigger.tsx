'use client'

import type { ReactElement, ReactNode } from 'react'

import { cn } from '@/core/cn'
import { getSlotClassName } from '@/core/slot-class-name'
import { resolveChildSlotVariant } from '@/core/slot-variant'
import { Popover } from '@/ui/popover/popover'
import { Spinner } from '@/ui/spinner/spinner'

import { SELECT_DISPLAY_NAMES } from '../../constants/select.constants'
import {
	useSelectChrome,
	useSelectInteraction,
	useSelectSelection,
} from '../../context/select-context'
import { hasSelectValueChild } from '../../helpers/has-select-value-child'
import type { ISelectTriggerProps } from '../../types/i-select-props'
import { SelectClear } from '../select-clear/select-clear'
import { SelectIndicator } from '../select-indicator/select-indicator'
import { SelectValue } from '../select-value/select-value'

const SelectTriggerLoading = ({ loadingLabel }: { loadingLabel: string }): ReactElement => {
	return (
		<span data-slot="select-value" className="fc-select-value">
			<Spinner size="sm" />
			<span>{loadingLabel}</span>
		</span>
	)
}

/**
 * Состав триггера: loading, дефолтная строка Value, либо кастомный слот.
 */
const resolveTriggerContent = (
	children: ReactNode,
	isLoading: boolean,
	loadingLabel: string,
): ReactNode => {
	if (isLoading) {
		return <SelectTriggerLoading loadingLabel={loadingLabel} />
	}

	if (!children) {
		return (
			<>
				<SelectValue />
				<SelectClear />
				<SelectIndicator />
			</>
		)
	}

	if (!hasSelectValueChild(children)) {
		return (
			<>
				<SelectValue />
				{children}
			</>
		)
	}

	return children
}

export const SelectTrigger = ({
	className,
	children,
	variant: variantProp,
}: ISelectTriggerProps): ReactElement => {
	const { isOpen, isDisabled, isLoading } = useSelectInteraction()
	const { placeholder, loadingLabel, size, variant: contextVariant, tone } = useSelectChrome()
	const { triggerLabel, selectedItems } = useSelectSelection()
	const variant = resolveChildSlotVariant(variantProp, contextVariant, 'default')
	const isEmpty = !isLoading && selectedItems.length === 0

	return (
		<Popover.Trigger>
			<button
				type="button"
				disabled={isDisabled}
				data-slot="select-trigger"
				data-size={size}
				data-variant={variant}
				data-tone={tone}
				data-disabled={isDisabled ? '' : undefined}
				data-loading={isLoading ? '' : undefined}
				data-open={isOpen ? '' : undefined}
				data-empty={isEmpty ? '' : undefined}
				className={cn(getSlotClassName('select-trigger', variant), className)}
				aria-busy={isLoading}
				aria-haspopup="listbox"
				aria-expanded={isOpen}
				aria-label={isLoading ? loadingLabel : triggerLabel || placeholder}
			>
				{resolveTriggerContent(children, isLoading, loadingLabel)}
			</button>
		</Popover.Trigger>
	)
}

SelectTrigger.displayName = SELECT_DISPLAY_NAMES.TRIGGER
