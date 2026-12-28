'use client'

import { type ButtonHTMLAttributes, type ReactElement, useEffect, useRef, useState } from 'react'

import { cn } from '@/core/cn'
import { copyTextToClipboard } from '@/core/copy-text-to-clipboard'
import { getSlotClassName } from '@/core/slot-class-name'
import type { TSlotVariant } from '@/core/slot-variant'

const COPIED_FEEDBACK_DURATION_MS = 1_500

const iconProps = {
	viewBox: '0 0 24 24',
	width: 16,
	height: 16,
	fill: 'none',
	'aria-hidden': true,
} as const

const CopyIcon = (): ReactElement => {
	return (
		<svg {...iconProps}>
			<rect x="9" y="9" width="12" height="12" rx="2.5" stroke="currentColor" strokeWidth="2" />
			<path
				d="M5 15H4.5A1.5 1.5 0 0 1 3 13.5v-9A1.5 1.5 0 0 1 4.5 3h9A1.5 1.5 0 0 1 15 4.5V5"
				stroke="currentColor"
				strokeWidth="2"
				strokeLinecap="round"
			/>
		</svg>
	)
}

const CheckIcon = (): ReactElement => {
	return (
		<svg {...iconProps}>
			<path
				d="m5 12.5 4.5 4.5L19 7.5"
				stroke="currentColor"
				strokeWidth="2.2"
				strokeLinecap="round"
				strokeLinejoin="round"
			/>
		</svg>
	)
}

const formatDisplayId = (
	value: string,
	isTruncated: boolean,
	prefixLength: number,
	suffixLength: number,
): string => {
	if (!isTruncated || value.length <= prefixLength + suffixLength + 1) {
		return value
	}

	const suffix = suffixLength > 0 ? value.slice(-suffixLength) : ''

	return `${value.slice(0, prefixLength)}…${suffix}`
}

export interface ICopyableIdProps extends Omit<
	ButtonHTMLAttributes<HTMLButtonElement>,
	'value' | 'children'
> {
	value: string | null | undefined
	className?: string
	variant?: TSlotVariant
	/** Сокращать значение до `prefixLength`…`suffixLength`. По умолчанию `true`. */
	truncate?: boolean
	prefixLength?: number
	suffixLength?: number
	/** Подпись действия для `aria-label` и подсказки. */
	copyLabel?: string
	/** Подпись после успешного копирования. */
	copiedLabel?: string
	/** Что показать, если значения нет. */
	emptyText?: string
	onCopied?: (value: string) => void
}

const CopyableIdRoot = ({
	value,
	className,
	variant = 'default',
	truncate = true,
	prefixLength = 8,
	suffixLength = 4,
	copyLabel = 'Скопировать',
	copiedLabel = 'Скопировано',
	emptyText = '—',
	onCopied,
	onClick,
	...rest
}: ICopyableIdProps): ReactElement => {
	const [isCopied, setIsCopied] = useState(false)
	const resetTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)

	useEffect(
		() => () => {
			if (resetTimeoutRef.current) {
				clearTimeout(resetTimeoutRef.current)
			}
		},
		[],
	)

	const handleCopy = async (): Promise<void> => {
		if (!value) {
			return
		}

		const isCopySucceeded = await copyTextToClipboard(value)

		if (!isCopySucceeded) {
			return
		}

		onCopied?.(value)
		setIsCopied(true)

		if (resetTimeoutRef.current) {
			clearTimeout(resetTimeoutRef.current)
		}

		resetTimeoutRef.current = setTimeout(() => {
			setIsCopied(false)
		}, COPIED_FEEDBACK_DURATION_MS)
	}

	if (!value) {
		return (
			<span
				data-slot="copyable-id"
				data-variant={variant}
				data-empty=""
				className={cn(getSlotClassName('copyable-id', variant), className)}
			>
				{emptyText}
			</span>
		)
	}

	const displayValue = formatDisplayId(value, truncate, prefixLength, suffixLength)

	return (
		<button
			{...rest}
			type="button"
			data-slot="copyable-id"
			data-variant={variant}
			data-copied={isCopied ? '' : undefined}
			title={value}
			aria-label={`${isCopied ? copiedLabel : copyLabel}: ${value}`}
			className={cn(getSlotClassName('copyable-id', variant), className)}
			onClick={(event) => {
				onClick?.(event)

				if (!event.defaultPrevented) {
					event.stopPropagation()
					void handleCopy()
				}
			}}
		>
			<code data-slot="copyable-id-value" className="fc-copyable-id-value">
				{displayValue}
			</code>
			<span data-slot="copyable-id-icon" aria-hidden="true" className="fc-copyable-id-icon">
				{isCopied ? <CheckIcon /> : <CopyIcon />}
			</span>
			<span className="fc-copyable-id-status" role="status" aria-live="polite">
				{isCopied ? copiedLabel : ''}
			</span>
		</button>
	)
}

CopyableIdRoot.displayName = 'CopyableId'

/**
 * Идентификатор моноширинным шрифтом: сокращённый вид, полное значение в `title`,
 * клик копирует полное значение в буфер и на время показывает галочку.
 *
 * @example
 * ```tsx
 * <CopyableId value={appointment.id} />
 * <CopyableId value={requestId} truncate={false} copyLabel="Скопировать" copiedLabel="Скопировано" />
 * ```
 */
export const CopyableId = Object.assign(CopyableIdRoot, {
	Root: CopyableIdRoot,
})
