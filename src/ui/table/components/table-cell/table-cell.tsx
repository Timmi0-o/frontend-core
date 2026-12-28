'use client'

import type { CSSProperties, ReactElement, ReactNode, TdHTMLAttributes } from 'react'

import { cn } from '@/core/cn'
import { getSlotClassName } from '@/core/slot-class-name'

import { TABLE_DISPLAY_NAMES } from '../../constants/table.constants'

export interface ITableCellProps extends TdHTMLAttributes<HTMLTableCellElement> {
	children?: ReactNode
	variant?: 'default' | 'settings' | 'unstyled'
	width?: number
	minColumnWidth?: number
	/** Закрепить колонку слева или справа при горизонтальном скролле. */
	pinned?: 'left' | 'right'
	/** Смещение закреплённой ячейки от края в px (для нескольких закреплённых колонок). */
	pinnedOffset?: number
	/** Внутренний край группы закреплённых колонок: рисует границу и тень. */
	isLastPinned?: boolean
}

export const TableCell = ({
	children,
	className,
	variant = 'default',
	width,
	minColumnWidth,
	pinned,
	pinnedOffset,
	isLastPinned,
	style,
	...rest
}: ITableCellProps): ReactElement => {
	const columnStyle: CSSProperties = {
		...(width != null ? { width: `${String(width)}px` } : {}),
		...(minColumnWidth != null ? { minWidth: `${String(minColumnWidth)}px` } : {}),
		...(pinned === 'left' ? { left: `${String(pinnedOffset ?? 0)}px` } : {}),
		...(pinned === 'right' ? { right: `${String(pinnedOffset ?? 0)}px` } : {}),
		...style,
	}

	return (
		<td
			data-slot="table-cell"
			data-variant={variant}
			data-pinned={pinned}
			data-pinned-edge={pinned != null && isLastPinned ? '' : undefined}
			className={cn(getSlotClassName('table-cell', variant), className)}
			style={columnStyle}
			{...rest}
		>
			{children}
		</td>
	)
}

TableCell.displayName = TABLE_DISPLAY_NAMES.CELL
