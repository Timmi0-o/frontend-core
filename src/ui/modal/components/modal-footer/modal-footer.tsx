'use client'

import type { ReactElement, ReactNode } from 'react'

import { cn } from '@/core/cn'
import { getSlotClassName } from '@/core/slot-class-name'
import type { TSlotVariant } from '@/core/slot-variant'

import { MODAL_DISPLAY_NAMES } from '../../constants/modal.constants'

/**
 * Низ модалки: действия.
 *
 * @example
 * ```tsx
 * <Modal.Footer>
 *   <Button variant="ghost">Отмена</Button>
 *   <Button>Ок</Button>
 * </Modal.Footer>
 * ```
 */
export const ModalFooter = ({
	children,
	className,
	variant = 'default',
}: {
	children: ReactNode
	className?: string
	variant?: TSlotVariant
}): ReactElement => {
	return (
		<div
			data-slot="modal-footer"
			data-variant={variant}
			className={cn(getSlotClassName('modal-footer', variant), className)}
		>
			{children}
		</div>
	)
}

ModalFooter.displayName = MODAL_DISPLAY_NAMES.FOOTER
