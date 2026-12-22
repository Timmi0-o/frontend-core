'use client'

import { forwardRef, type HTMLAttributes, type ReactElement, type ReactNode } from 'react'

import { cn } from '@/core/cn'
import { getSlotClassName } from '@/core/slot-class-name'
import type { TSlotVariant } from '@/core/slot-variant'

import { TABLE_DISPLAY_NAMES } from '../../constants/table.constants'

export interface ITableRowProps extends HTMLAttributes<HTMLTableRowElement> {
	children?: ReactNode
	minWidth?: number
	variant?: TSlotVariant
}

const TableRowInner = forwardRef<HTMLTableRowElement, ITableRowProps>(
	({ children, className, minWidth, variant = 'default', style, ...rest }, ref): ReactElement => {
		return (
			<tr
				ref={ref}
				data-slot="table-row"
				data-variant={variant}
				className={cn(getSlotClassName('table-row', variant), className)}
				style={{
					...(minWidth != null ? { minWidth: `${String(minWidth)}px` } : {}),
					...style,
				}}
				{...rest}
			>
				{children}
			</tr>
		)
	},
)

TableRowInner.displayName = TABLE_DISPLAY_NAMES.ROW

export const TableRow = TableRowInner
