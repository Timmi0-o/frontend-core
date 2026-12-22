'use client'

import type { ComponentProps, ReactElement } from 'react'

import { cn } from '@/core/cn'
import { getSlotClassName } from '@/core/slot-class-name'
import type { TSlotVariant } from '@/core/slot-variant'

/**
 * Алиас `Breadcrumbs` в виде `<nav>`. Предпочтительнее составной `Breadcrumbs` + `Home`/`Item`.
 *
 * @example
 * ```tsx
 * <Breadcrumb>
 *   <BreadcrumbList>
 *     <BreadcrumbItem>
 *       <BreadcrumbLink href="/">Главная</BreadcrumbLink>
 *     </BreadcrumbItem>
 *     <BreadcrumbSeparator />
 *     <BreadcrumbItem>
 *       <BreadcrumbPage>Текущая</BreadcrumbPage>
 *     </BreadcrumbItem>
 *   </BreadcrumbList>
 * </Breadcrumb>
 * ```
 */
export const Breadcrumb = ({
	className,
	variant = 'default',
	...props
}: ComponentProps<'nav'> & { variant?: TSlotVariant }): ReactElement => {
	return (
		<nav
			aria-label="Хлебные крошки"
			{...props}
			data-slot="breadcrumbs"
			data-variant={variant}
			className={cn(getSlotClassName('breadcrumbs', variant), className)}
		/>
	)
}

/**
 * Контейнер пунктов для `Breadcrumb`.
 *
 * @example
 * ```tsx
 * <BreadcrumbList>
 *   <BreadcrumbItem>
 *     <BreadcrumbLink href="/">Главная</BreadcrumbLink>
 *   </BreadcrumbItem>
 * </BreadcrumbList>
 * ```
 */
export const BreadcrumbList = ({
	className,
	variant = 'default',
	...props
}: ComponentProps<'ol'> & { variant?: TSlotVariant }): ReactElement => {
	return <ol data-variant={variant} className={cn(className)} {...props} />
}

/**
 * Один пункт крошки.
 *
 * @example
 * ```tsx
 * <BreadcrumbItem>
 *   <BreadcrumbLink href="/tickets">Билеты</BreadcrumbLink>
 * </BreadcrumbItem>
 * ```
 */
export const BreadcrumbItem = ({
	className,
	variant = 'default',
	...props
}: ComponentProps<'li'> & { variant?: TSlotVariant }): ReactElement => {
	return (
		<li
			data-slot="breadcrumbs-item"
			data-variant={variant}
			className={cn(getSlotClassName('breadcrumbs-item', variant), className)}
			{...props}
		/>
	)
}

/**
 * Ссылка в крошке.
 *
 * @example
 * ```tsx
 * <BreadcrumbLink href="/tickets">Билеты</BreadcrumbLink>
 * ```
 */
export const BreadcrumbLink = ({
	className,
	variant = 'default',
	...props
}: ComponentProps<'a'> & { variant?: TSlotVariant }): ReactElement => {
	return (
		<a
			data-slot="breadcrumbs-link"
			data-variant={variant}
			className={cn(getSlotClassName('breadcrumbs-link', variant), className)}
			{...props}
		/>
	)
}

/**
 * Текущая страница (`aria-current="page"`), не ссылка.
 *
 * @example
 * ```tsx
 * <BreadcrumbPage>Поиск</BreadcrumbPage>
 * ```
 */
export const BreadcrumbPage = ({
	className,
	variant = 'default',
	...props
}: ComponentProps<'span'> & { variant?: TSlotVariant }): ReactElement => {
	return (
		<span
			data-slot="breadcrumbs-current"
			data-variant={variant}
			aria-current="page"
			className={cn(getSlotClassName('breadcrumbs-current', variant), className)}
			{...props}
		/>
	)
}

/**
 * Разделитель между пунктами. По умолчанию `/`.
 *
 * @example
 * ```tsx
 * <BreadcrumbSeparator />
 * ```
 */
export const BreadcrumbSeparator = ({
	className,
	children = '/',
	variant = 'default',
	...props
}: ComponentProps<'span'> & { variant?: TSlotVariant }): ReactElement => {
	return (
		<span
			data-slot="breadcrumbs-separator"
			data-variant={variant}
			className={cn(getSlotClassName('breadcrumbs-separator', variant), className)}
			{...props}
		>
			{children}
		</span>
	)
}

/**
 * Свёрнутые промежуточные крошки (`...`).
 *
 * @example
 * ```tsx
 * <BreadcrumbEllipsis />
 * ```
 */
export const BreadcrumbEllipsis = ({
	className,
	children = '...',
	variant = 'default',
	...props
}: ComponentProps<'span'> & { variant?: TSlotVariant }): ReactElement => {
	return (
		<span
			data-slot="breadcrumb-ellipsis"
			data-variant={variant}
			className={cn(getSlotClassName('breadcrumb-ellipsis', variant), className)}
			{...props}
		>
			{children}
		</span>
	)
}
