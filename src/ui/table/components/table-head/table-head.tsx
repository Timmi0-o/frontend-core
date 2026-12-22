'use client'

import type { HTMLAttributes, ReactElement, ReactNode } from 'react'

import { cn } from '@/core/cn'
import { getSlotClassName } from '@/core/slot-class-name'
import type { TSlotVariant } from '@/core/slot-variant'

import { TABLE_DISPLAY_NAMES } from '../../constants/table.constants'

export interface ITableHeadProps extends HTMLAttributes<HTMLTableSectionElement> {
	children?: ReactNode
	minWidth?: number
	variant?: TSlotVariant
}

export const TableHead = ({
	children,
	className,
	minWidth,
	variant = 'default',
	style,
	...rest
}: ITableHeadProps): ReactElement => {
	return (
		<thead
			data-slot="table-head"
			data-variant={variant}
			className={cn(getSlotClassName('table-head', variant), className)}
			style={{
				...(minWidth != null ? { minWidth: `${String(minWidth)}px` } : {}),
				...style,
			}}
			{...rest}
		>
			{children}
		</thead>
	)
}

TableHead.displayName = TABLE_DISPLAY_NAMES.HEAD
