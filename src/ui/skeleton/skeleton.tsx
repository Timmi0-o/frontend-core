'use client'

import type { HTMLAttributes, ReactElement } from 'react'

import { cn } from '@/core/cn'
import { getSlotClassName } from '@/core/slot-class-name'
import type { TSlotVariant } from '@/core/slot-variant'

export interface ISkeletonRootProps extends HTMLAttributes<HTMLDivElement> {
	className?: string
	variant?: TSlotVariant
}

const SkeletonRoot = ({
	className,
	variant = 'default',
	...rest
}: ISkeletonRootProps): ReactElement => {
	return (
		<div
			data-slot="skeleton"
			data-variant={variant}
			className={cn(getSlotClassName('skeleton', variant), className)}
			aria-hidden="true"
			{...rest}
		/>
	)
}

SkeletonRoot.displayName = 'Skeleton'

export type ISkeletonProps = ISkeletonRootProps

/**
 * Плейсхолдер загрузки: прямоугольник с shimmer кита. Размер задаёт `className`.
 *
 * Ставить на место контента, пока нет данных. `aria-hidden` — не дублирует status.
 *
 * @example
 * ```tsx
 * <Skeleton className={styles.card} />
 * <Skeleton className={styles.title} />
 * ```
 */
export const Skeleton = Object.assign(SkeletonRoot, {
	Root: SkeletonRoot,
})
