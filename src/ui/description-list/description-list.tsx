'use client'

import type { CSSProperties, HTMLAttributes, ReactElement, ReactNode } from 'react'

import { cn } from '@/core/cn'
import { getSlotClassName } from '@/core/slot-class-name'
import type { TSlotVariant } from '@/core/slot-variant'

export type TDescriptionListLayout = 'stacked' | 'horizontal' | 'grid'
export type TDescriptionListSize = 'sm' | 'md'
export type TDescriptionListColumns = 1 | 2 | 3 | 4

export interface IDescriptionListRootProps extends HTMLAttributes<HTMLDListElement> {
	className?: string
	variant?: TSlotVariant
	/**
	 * `stacked` — подпись над значением, `horizontal` — подпись слева, значение справа,
	 * `grid` — подпись над значением, элементы в сетке из `columns` колонок.
	 */
	layout?: TDescriptionListLayout
	size?: TDescriptionListSize
	/** Число колонок для `layout="grid"`. На узких экранах сетка схлопывается в одну колонку. */
	columns?: TDescriptionListColumns
	children?: ReactNode
}

const DescriptionListRoot = ({
	children,
	className,
	variant = 'default',
	layout = 'stacked',
	size = 'md',
	columns = 2,
	style,
	...rest
}: IDescriptionListRootProps): ReactElement => {
	const rootStyle: CSSProperties & Record<'--fc-description-list-columns', number> = {
		'--fc-description-list-columns': columns,
		...style,
	}

	return (
		<dl
			{...rest}
			data-slot="description-list"
			data-variant={variant}
			data-layout={layout}
			data-size={size}
			style={rootStyle}
			className={cn(getSlotClassName('description-list', variant), className)}
		>
			{children}
		</dl>
	)
}

DescriptionListRoot.displayName = 'DescriptionList'

export interface IDescriptionListItemProps extends HTMLAttributes<HTMLDivElement> {
	className?: string
	variant?: TSlotVariant
	/** Растянуть элемент на всю ширину сетки (`layout="grid"`). */
	isFullWidth?: boolean
	children?: ReactNode
}

const DescriptionListItem = ({
	children,
	className,
	variant = 'default',
	isFullWidth = false,
	...rest
}: IDescriptionListItemProps): ReactElement => {
	return (
		<div
			{...rest}
			data-slot="description-list-item"
			data-variant={variant}
			data-full-width={isFullWidth ? '' : undefined}
			className={cn(getSlotClassName('description-list-item', variant), className)}
		>
			{children}
		</div>
	)
}

DescriptionListItem.displayName = 'DescriptionList.Item'

export interface IDescriptionListLabelProps extends HTMLAttributes<HTMLElement> {
	className?: string
	variant?: TSlotVariant
	children?: ReactNode
}

const DescriptionListLabel = ({
	children,
	className,
	variant = 'default',
	...rest
}: IDescriptionListLabelProps): ReactElement => {
	return (
		<dt
			{...rest}
			data-slot="description-list-label"
			data-variant={variant}
			className={cn(getSlotClassName('description-list-label', variant), className)}
		>
			{children}
		</dt>
	)
}

DescriptionListLabel.displayName = 'DescriptionList.Label'

export interface IDescriptionListValueProps extends HTMLAttributes<HTMLElement> {
	className?: string
	variant?: TSlotVariant
	children?: ReactNode
}

const DescriptionListValue = ({
	children,
	className,
	variant = 'default',
	...rest
}: IDescriptionListValueProps): ReactElement => {
	return (
		<dd
			{...rest}
			data-slot="description-list-value"
			data-variant={variant}
			className={cn(getSlotClassName('description-list-value', variant), className)}
		>
			{children}
		</dd>
	)
}

DescriptionListValue.displayName = 'DescriptionList.Value'

export type IDescriptionListProps = IDescriptionListRootProps

/**
 * Список пар «подпись — значение» на семантических `<dl>` / `<dt>` / `<dd>`.
 *
 * @example
 * ```tsx
 * <DescriptionList layout="grid" columns={2}>
 *   <DescriptionList.Item>
 *     <DescriptionList.Label>Статус</DescriptionList.Label>
 *     <DescriptionList.Value>Решено</DescriptionList.Value>
 *   </DescriptionList.Item>
 *   <DescriptionList.Item isFullWidth>
 *     <DescriptionList.Label>Причина</DescriptionList.Label>
 *     <DescriptionList.Value>Клиент отменил запись</DescriptionList.Value>
 *   </DescriptionList.Item>
 * </DescriptionList>
 * ```
 */
export const DescriptionList = Object.assign(DescriptionListRoot, {
	Root: DescriptionListRoot,
	Item: DescriptionListItem,
	Label: DescriptionListLabel,
	Value: DescriptionListValue,
})
