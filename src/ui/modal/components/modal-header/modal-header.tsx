'use client'

import type { ReactElement, ReactNode } from 'react'

import { cn } from '@/core/cn'
import { getSlotClassName } from '@/core/slot-class-name'
import type { TSlotVariant } from '@/core/slot-variant'

import { MODAL_DISPLAY_NAMES } from '../../constants/modal.constants'

/**
 * Шапка модалки: Title и Close.
 *
 * @example
 * ```tsx
 * <Modal.Header>
 *   <Modal.Title>Заголовок</Modal.Title>
 *   <Modal.Close />
 * </Modal.Header>
 * ```
 */
export const ModalHeader = ({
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
			data-slot="modal-header"
			data-variant={variant}
			className={cn(getSlotClassName('modal-header', variant), className)}
		>
			{children}
		</div>
	)
}

ModalHeader.displayName = MODAL_DISPLAY_NAMES.HEADER
