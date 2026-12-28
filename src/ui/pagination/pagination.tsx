'use client'

import {
	type ButtonHTMLAttributes,
	type HTMLAttributes,
	type LiHTMLAttributes,
	type ReactElement,
	type ReactNode,
} from 'react'

import { cn } from '@/core/cn'
import type { ICompoundChildProps } from '@/core/create-compound-context'
import { getSlotClassName } from '@/core/slot-class-name'
import type { TSlotVariant } from '@/core/slot-variant'

import { getPaginationVisiblePages } from './get-pagination-visible-pages'

export type TPaginationSize = 'sm' | 'md'

const ChevronLeftIcon = (): ReactElement => {
	return (
		<svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
			<path
				d="m15 18-6-6 6-6"
				stroke="currentColor"
				strokeWidth="2"
				strokeLinecap="round"
				strokeLinejoin="round"
			/>
		</svg>
	)
}

const ChevronRightIcon = (): ReactElement => {
	return (
		<svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
			<path
				d="m9 18 6-6-6-6"
				stroke="currentColor"
				strokeWidth="2"
				strokeLinecap="round"
				strokeLinejoin="round"
			/>
		</svg>
	)
}

export interface IPaginationRootProps extends Omit<HTMLAttributes<HTMLElement>, 'children'> {
	className?: string
	variant?: TSlotVariant
	size?: TPaginationSize
	/** Доступное имя навигации. */
	'aria-label'?: string
	/** Текущая страница (с 1). Если задана вместе с `totalPages` и без children — рисуется готовая пагинация. */
	page?: number
	totalPages?: number
	onPageChange?: (page: number) => void
	/** Сколько соседних страниц показывать с каждой стороны от текущей. */
	neighborRadius?: number
	/** Подпись над кнопками, например «Показано 1–10 из 40». */
	summary?: ReactNode
	previousLabel?: ReactNode
	nextLabel?: ReactNode
	/** Доступное имя кнопки страницы. */
	getPageLabel?: (page: number) => string
	isDisabled?: boolean
	children?: ReactNode
}

const PaginationRoot = ({
	children,
	className,
	variant = 'default',
	size = 'md',
	'aria-label': ariaLabel = 'Пагинация',
	page,
	totalPages,
	onPageChange,
	neighborRadius,
	summary,
	previousLabel,
	nextLabel,
	getPageLabel = (pageNumber) => `Страница ${pageNumber}`,
	isDisabled = false,
	...rest
}: IPaginationRootProps): ReactElement => {
	const hasAutoContent = children === undefined && page !== undefined && totalPages !== undefined

	let content: ReactNode = children

	if (hasAutoContent) {
		const slots = getPaginationVisiblePages(page, totalPages, { neighborRadius })
		const isPreviousDisabled = isDisabled || page <= 1
		const isNextDisabled = isDisabled || page >= totalPages

		content = (
			<>
				{summary !== undefined && summary !== null ? (
					<PaginationSummary>{summary}</PaginationSummary>
				) : null}
				<PaginationContent>
					<PaginationItem>
						<PaginationPrevious
							isDisabled={isPreviousDisabled}
							onClick={() => onPageChange?.(page - 1)}
						>
							{previousLabel}
						</PaginationPrevious>
					</PaginationItem>
					{slots.map((slot, slotIndex) =>
						slot === 'ellipsis' ? (
							<PaginationItem key={`ellipsis-${slotIndex}`}>
								<PaginationEllipsis />
							</PaginationItem>
						) : (
							<PaginationItem key={`page-${slot}`}>
								<PaginationLink
									isActive={slot === page}
									isDisabled={isDisabled}
									aria-label={getPageLabel(slot)}
									onClick={() => onPageChange?.(slot)}
								>
									{slot}
								</PaginationLink>
							</PaginationItem>
						),
					)}
					<PaginationItem>
						<PaginationNext isDisabled={isNextDisabled} onClick={() => onPageChange?.(page + 1)}>
							{nextLabel}
						</PaginationNext>
					</PaginationItem>
				</PaginationContent>
			</>
		)
	}

	return (
		<nav
			{...rest}
			aria-label={ariaLabel}
			data-slot="pagination"
			data-variant={variant}
			data-size={size}
			className={cn(getSlotClassName('pagination', variant), className)}
		>
			{content}
		</nav>
	)
}

PaginationRoot.displayName = 'Pagination'

export interface IPaginationSlotProps extends ICompoundChildProps, HTMLAttributes<HTMLElement> {
	className?: string
	variant?: TSlotVariant
}

const PaginationSummary = ({
	children,
	className,
	variant = 'default',
	...rest
}: IPaginationSlotProps): ReactElement => {
	return (
		<p
			{...rest}
			data-slot="pagination-summary"
			data-variant={variant}
			className={cn(getSlotClassName('pagination-summary', variant), className)}
		>
			{children}
		</p>
	)
}

PaginationSummary.displayName = 'Pagination.Summary'

const PaginationContent = ({
	children,
	className,
	variant = 'default',
	...rest
}: IPaginationSlotProps): ReactElement => {
	return (
		<ul
			{...rest}
			data-slot="pagination-content"
			data-variant={variant}
			className={cn(getSlotClassName('pagination-content', variant), className)}
		>
			{children}
		</ul>
	)
}

PaginationContent.displayName = 'Pagination.Content'

export interface IPaginationItemProps extends ICompoundChildProps, LiHTMLAttributes<HTMLLIElement> {
	className?: string
	variant?: TSlotVariant
}

const PaginationItem = ({
	children,
	className,
	variant = 'default',
	...rest
}: IPaginationItemProps): ReactElement => {
	return (
		<li
			{...rest}
			data-slot="pagination-item"
			data-variant={variant}
			className={cn(getSlotClassName('pagination-item', variant), className)}
		>
			{children}
		</li>
	)
}

PaginationItem.displayName = 'Pagination.Item'

export interface IPaginationLinkProps
	extends ICompoundChildProps, ButtonHTMLAttributes<HTMLButtonElement> {
	className?: string
	variant?: TSlotVariant
	isActive?: boolean
	isDisabled?: boolean
}

const PaginationLink = ({
	children,
	className,
	variant = 'default',
	isActive = false,
	isDisabled = false,
	disabled,
	...rest
}: IPaginationLinkProps): ReactElement => {
	return (
		<button
			{...rest}
			type="button"
			disabled={disabled ?? isDisabled}
			aria-current={isActive ? 'page' : undefined}
			data-slot="pagination-link"
			data-variant={variant}
			data-active={isActive ? '' : undefined}
			className={cn(getSlotClassName('pagination-link', variant), className)}
		>
			{children}
		</button>
	)
}

PaginationLink.displayName = 'Pagination.Link'

export interface IPaginationStepProps
	extends ICompoundChildProps, ButtonHTMLAttributes<HTMLButtonElement> {
	className?: string
	variant?: TSlotVariant
	isDisabled?: boolean
}

const PaginationPrevious = ({
	children,
	className,
	variant = 'default',
	isDisabled = false,
	disabled,
	'aria-label': ariaLabel,
	...rest
}: IPaginationStepProps): ReactElement => {
	return (
		<button
			{...rest}
			type="button"
			disabled={disabled ?? isDisabled}
			aria-label={ariaLabel ?? (children ? undefined : 'Предыдущая страница')}
			data-slot="pagination-previous"
			data-variant={variant}
			className={cn(getSlotClassName('pagination-previous', variant), className)}
		>
			<span aria-hidden="true" className="fc-pagination-icon">
				<ChevronLeftIcon />
			</span>
			{children}
		</button>
	)
}

PaginationPrevious.displayName = 'Pagination.Previous'

const PaginationNext = ({
	children,
	className,
	variant = 'default',
	isDisabled = false,
	disabled,
	'aria-label': ariaLabel,
	...rest
}: IPaginationStepProps): ReactElement => {
	return (
		<button
			{...rest}
			type="button"
			disabled={disabled ?? isDisabled}
			aria-label={ariaLabel ?? (children ? undefined : 'Следующая страница')}
			data-slot="pagination-next"
			data-variant={variant}
			className={cn(getSlotClassName('pagination-next', variant), className)}
		>
			{children}
			<span aria-hidden="true" className="fc-pagination-icon">
				<ChevronRightIcon />
			</span>
		</button>
	)
}

PaginationNext.displayName = 'Pagination.Next'

export interface IPaginationEllipsisProps extends HTMLAttributes<HTMLSpanElement> {
	className?: string
	variant?: TSlotVariant
}

const PaginationEllipsis = ({
	className,
	variant = 'default',
	children,
	...rest
}: IPaginationEllipsisProps): ReactElement => {
	return (
		<span
			{...rest}
			aria-hidden="true"
			data-slot="pagination-ellipsis"
			data-variant={variant}
			className={cn(getSlotClassName('pagination-ellipsis', variant), className)}
		>
			{children ?? '…'}
		</span>
	)
}

PaginationEllipsis.displayName = 'Pagination.Ellipsis'

/**
 * Пагинация. Короткий путь — `page`, `totalPages`, `onPageChange` (кнопки и многоточия строятся сами).
 * Слоты `Summary` / `Content` / `Item` / `Link` / `Previous` / `Next` / `Ellipsis` — для своей разметки.
 *
 * @example
 * ```tsx
 * <Pagination
 *   page={page}
 *   totalPages={pages}
 *   onPageChange={setPage}
 *   summary={`Показано ${from}–${to} из ${count}`}
 *   previousLabel="Назад"
 *   nextLabel="Далее"
 * />
 * ```
 */
export const Pagination = Object.assign(PaginationRoot, {
	Root: PaginationRoot,
	Summary: PaginationSummary,
	Content: PaginationContent,
	Item: PaginationItem,
	Link: PaginationLink,
	Button: PaginationLink,
	Previous: PaginationPrevious,
	Next: PaginationNext,
	Ellipsis: PaginationEllipsis,
})
