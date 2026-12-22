'use client'

import type { ReactElement, ReactNode } from 'react'

import { cn } from '@/core/cn'
import { getSlotClassName } from '@/core/slot-class-name'
import type { TSlotVariant } from '@/core/slot-variant'

import { MODAL_DISPLAY_NAMES } from '../../constants/modal.constants'

/**
 * Основной контент модалки.
 *
 * @example
 * ```tsx
 * <Modal.Body>Текст диалога</Modal.Body>
 * ```
 */
export const ModalBody = ({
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
			data-slot="modal-body"
			data-variant={variant}
			className={cn(getSlotClassName('modal-body', variant), className)}
		>
			{children}
		</div>
	)
}

ModalBody.displayName = MODAL_DISPLAY_NAMES.BODY
