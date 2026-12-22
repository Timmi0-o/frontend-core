'use client'

import { Popover as PopoverPrimitive } from '@base-ui/react/popover'
import type { ReactNode } from 'react'

import { cn } from '@/core/cn'
import { isNativeButtonTrigger } from '@/core/is-native-button-trigger'
import { getSlotClassName } from '@/core/slot-class-name'

import { POPOVER_DISPLAY_NAMES } from '../../constants/popover.constants'
import type { IPopoverTriggerProps } from '../../types/i-popover-props'

/**
 * Элемент, клик по которому открывает Popover. Ребёнок — один React-элемент (`Button`).
 *
 * @example
 * ```tsx
 * <Popover.Trigger>
 *   <Button variant="outline">Открыть</Button>
 * </Popover.Trigger>
 * ```
 */
export const PopoverTrigger = ({
	children,
	className,
	variant = 'default',
}: IPopoverTriggerProps): ReactNode => {
	return (
		<PopoverPrimitive.Trigger
			render={children}
			nativeButton={isNativeButtonTrigger(children)}
			className={cn(getSlotClassName('popover-trigger', variant), className)}
			data-slot="popover-trigger"
			data-variant={variant}
		/>
	)
}

PopoverTrigger.displayName = POPOVER_DISPLAY_NAMES.TRIGGER
