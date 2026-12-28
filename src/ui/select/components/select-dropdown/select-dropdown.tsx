'use client'

import { useRef, type ReactNode } from 'react'

import { cn } from '@/core/cn'
import { getSlotClassName } from '@/core/slot-class-name'
import { resolveChildSlotVariant } from '@/core/slot-variant'
import { Popover } from '@/ui/popover/popover'

import { SELECT_DISPLAY_NAMES } from '../../constants/select.constants'
import { useSelectChrome } from '../../context/select-context'
import type { ISelectDropdownProps } from '../../types/i-select-props'
import { SelectLoadMoreSentinel } from '../select-load-more-sentinel/select-load-more-sentinel'
import { SelectOption } from '../select-option/select-option'

export const SelectDropdown = ({
	className,
	variant: variantProp,
	children,
}: ISelectDropdownProps): ReactNode => {
	const { options, isMultiselect, minDropdownWidth, variant: contextVariant } = useSelectChrome()
	const variant = resolveChildSlotVariant(variantProp, contextVariant, 'default')
	const listRef = useRef<HTMLDivElement | null>(null)

	return (
		<Popover.Content
			hasPanel={false}
			className={cn(className)}
			style={minDropdownWidth > 0 ? { minWidth: minDropdownWidth } : undefined}
		>
			<div
				data-slot="select-dropdown"
				data-variant={variant}
				data-multiselect={isMultiselect ? '' : undefined}
				data-vaul-no-drag=""
				className={getSlotClassName('select-dropdown', variant)}
			>
				<div
					ref={listRef}
					data-slot="select-dropdown-list"
					role="listbox"
					onTouchMove={(event) => {
						event.stopPropagation()
					}}
					onWheel={(event) => {
						event.stopPropagation()
					}}
					className="fc-select-dropdown-list"
				>
					{children ??
						options.map((option) => <SelectOption key={String(option.value)} option={option} />)}
					<SelectLoadMoreSentinel listRef={listRef} />
				</div>
			</div>
		</Popover.Content>
	)
}

SelectDropdown.displayName = SELECT_DISPLAY_NAMES.DROPDOWN
