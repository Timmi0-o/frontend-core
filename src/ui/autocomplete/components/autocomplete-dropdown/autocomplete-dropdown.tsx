'use client'

import { useRef, type ReactNode } from 'react'

import { cn } from '@/core/cn'
import { getSlotClassName } from '@/core/slot-class-name'
import { resolveChildSlotVariant } from '@/core/slot-variant'
import { Popover } from '@/ui/popover/popover'
import { Spinner } from '@/ui/spinner/spinner'

import { AUTOCOMPLETE_DISPLAY_NAMES } from '../../constants/autocomplete.constants'
import { useAutocompleteContext } from '../../context/autocomplete-context'
import type { IAutocompleteDropdownProps } from '../../types/i-autocomplete-props'
import { AutocompleteLoadMoreSentinel } from '../autocomplete-load-more-sentinel/autocomplete-load-more-sentinel'
import { AutocompleteOption } from '../autocomplete-option/autocomplete-option'

export const AutocompleteDropdown = ({
	className,
	variant: variantProp,
}: IAutocompleteDropdownProps): ReactNode => {
	const {
		filteredOptions,
		isLoading,
		loadingLabel,
		noResultsLabel,
		listboxId,
		minDropdownWidth,
		isOptionSelected,
		handleSelect,
		variant: contextVariant,
	} = useAutocompleteContext()
	const variant = resolveChildSlotVariant(variantProp, contextVariant, 'default')
	const listRef = useRef<HTMLDivElement | null>(null)

	return (
		<Popover.Content
			hasPanel={false}
			initialFocus={false}
			finalFocus={false}
			className={cn(className)}
			style={minDropdownWidth > 0 ? { minWidth: minDropdownWidth } : undefined}
		>
			<div
				data-slot="autocomplete-dropdown"
				data-variant={variant}
				data-vaul-no-drag=""
				className={getSlotClassName('autocomplete-dropdown', variant)}
			>
				<div
					ref={listRef}
					data-slot="autocomplete-dropdown-list"
					id={listboxId}
					role="listbox"
					onTouchMove={(event) => {
						event.stopPropagation()
					}}
					onWheel={(event) => {
						event.stopPropagation()
					}}
					className="fc-autocomplete-dropdown-list"
				>
					{isLoading ? (
						<div data-slot="autocomplete-loading" className="fc-autocomplete-loading">
							<Spinner size="sm" />
							<span>{loadingLabel}</span>
						</div>
					) : null}

					{!isLoading && filteredOptions.length === 0 ? (
						<div data-slot="autocomplete-empty" className="fc-autocomplete-empty">
							{noResultsLabel}
						</div>
					) : null}

					{!isLoading
						? filteredOptions.map((option) => (
								<AutocompleteOption
									key={String(option.value)}
									option={option}
									isSelected={isOptionSelected(option)}
									onSelect={handleSelect}
								/>
							))
						: null}

					{!isLoading ? <AutocompleteLoadMoreSentinel listRef={listRef} /> : null}
				</div>
			</div>
		</Popover.Content>
	)
}

AutocompleteDropdown.displayName = AUTOCOMPLETE_DISPLAY_NAMES.DROPDOWN
