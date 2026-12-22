'use client'

import { Popover as PopoverPrimitive } from '@base-ui/react/popover'
import type { ReactNode } from 'react'

import { cn } from '@/core/cn'
import { useFloatingPositionerProps } from '@/core/overlay-layer'
import { getSlotClassName } from '@/core/slot-class-name'

import { POPOVER_DISPLAY_NAMES } from '../../constants/popover.constants'
import { usePopoverContext } from '../../context/popover-context'
import type { IPopoverContentProps } from '../../types/i-popover-props'

/**
 * Тело попапа. Рендерится в портале поверх кита.
 *
 * @example
 * ```tsx
 * <Popover.Content>Фильтры</Popover.Content>
 * ```
 */
export const PopoverContent = ({
	children,
	className,
	panelClassName,
	hasPanel = true,
	initialFocus = true,
	finalFocus,
	style,
	variant = 'default',
	container,
}: IPopoverContentProps): ReactNode => {
	const { side, align, sideOffset, anchorElement, uiKit, portalContainer } = usePopoverContext()
	const { ref: positionerRef, style: positionerStyle } = useFloatingPositionerProps()

	return (
		<PopoverPrimitive.Portal container={container ?? portalContainer ?? undefined}>
			<PopoverPrimitive.Positioner
				ref={positionerRef}
				side={side}
				align={align}
				sideOffset={sideOffset}
				collisionPadding={8}
				positionMethod="fixed"
				{...(anchorElement ? { anchor: anchorElement } : {})}
				data-slot="popover-positioner"
				data-ui-kit={uiKit}
				style={positionerStyle}
				className="fc-popover-positioner"
			>
				<PopoverPrimitive.Popup
					data-slot="popover-content"
					data-variant={variant}
					initialFocus={initialFocus}
					finalFocus={finalFocus}
					className={cn(
						getSlotClassName('popover-content', variant),
						hasPanel ? undefined : className,
					)}
					style={style}
				>
					{hasPanel ? (
						<div
							data-slot="popover-panel"
							className={cn('fc-popover-panel', className, panelClassName)}
						>
							{children}
						</div>
					) : (
						children
					)}
				</PopoverPrimitive.Popup>
			</PopoverPrimitive.Positioner>
		</PopoverPrimitive.Portal>
	)
}

PopoverContent.displayName = POPOVER_DISPLAY_NAMES.CONTENT
