'use client'

import { memo, type ReactElement, type ReactNode } from 'react'

import { cn } from '@/core/cn'
import { getSlotClassName } from '@/core/slot-class-name'
import { resolveChildSlotVariant } from '@/core/slot-variant'
import { Checkbox } from '@/ui/checkbox/checkbox'

import { SELECT_DISPLAY_NAMES } from '../../constants/select.constants'
import { useSelectChrome, useSelectSelection } from '../../context/select-context'
import { renderSelectSlot } from '../../helpers/render-select-slot'
import type { ISelectOptionItemProps } from '../../types/i-select-props'

const DefaultOptionContent = ({
	isMultiselect,
	isSelected,
	label,
	isDisabled,
}: {
	isMultiselect: boolean
	isSelected: boolean
	label: string
	isDisabled?: boolean
}): ReactElement => {
	if (isMultiselect) {
		return <Checkbox label={label} checked={isSelected} readOnly isDisabled={isDisabled} />
	}

	return <span>{label}</span>
}

/**
 * Пункт выпадающего списка. Обычно рисуется самим `Select` из `options`.
 *
 * @example
 * ```tsx
 * <Select.Dropdown>
 *   {options.map((option) => (
 *     <Select.Option key={option.value} option={option} />
 *   ))}
 * </Select.Dropdown>
 * ```
 */
const SelectOptionComponent = ({
	option,
	className,
	variant: variantProp,
	children,
}: ISelectOptionItemProps): ReactElement => {
	const { isMultiselect, variant: contextVariant } = useSelectChrome()
	const { isOptionSelected, handleSelect } = useSelectSelection()
	const variant = resolveChildSlotVariant(variantProp, contextVariant, 'default')
	const isSelected = isOptionSelected(option)
	const defaultChildren = (
		<DefaultOptionContent
			isMultiselect={isMultiselect}
			isSelected={isSelected}
			label={option.label}
			isDisabled={option.disabled}
		/>
	)
	const content: ReactNode = renderSelectSlot(
		children,
		{ option, isSelected, defaultChildren },
		defaultChildren,
	)

	const onSelect = (): void => {
		if (option.disabled) {
			return
		}

		handleSelect(option)
	}

	return (
		<div
			role="option"
			aria-selected={isSelected}
			aria-disabled={option.disabled}
			data-slot="select-option"
			data-variant={variant}
			data-selected={isSelected ? '' : undefined}
			data-disabled={option.disabled ? '' : undefined}
			data-rich={children != null ? '' : undefined}
			className={cn(getSlotClassName('select-option', variant), className)}
			onClick={onSelect}
			onKeyDown={(event) => {
				if (event.key === 'Enter' || event.key === ' ') {
					event.preventDefault()
					onSelect()
				}
			}}
		>
			{content}
		</div>
	)
}

SelectOptionComponent.displayName = SELECT_DISPLAY_NAMES.OPTION

export const SelectOption = memo(SelectOptionComponent) as typeof SelectOptionComponent
