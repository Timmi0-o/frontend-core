'use client'

import {
	type CSSProperties,
	type HTMLAttributes,
	type ReactElement,
	type ReactNode,
	useEffect,
	useRef,
	useState,
} from 'react'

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

const formatJsonString = (value: string): string => {
	try {
		const parsed: unknown = JSON.parse(value)

		return JSON.stringify(parsed, null, 2) ?? value
	} catch {
		return value
	}
}

/**
 * Форматирует значение в JSON с отступом 2. Строка, похожая на JSON, тоже форматируется,
 * обычная строка выводится как есть. Циклические ссылки и `bigint` не роняют рендер.
 */
const formatJsonValue = (value: unknown): string => {
	if (typeof value === 'string') {
		return formatJsonString(value)
	}

	try {
		return JSON.stringify(value, null, 2) ?? String(value)
	} catch {
		try {
			return (
				JSON.stringify(
					value,
					(_key, nestedValue: unknown) =>
						typeof nestedValue === 'bigint' ? nestedValue.toString() : nestedValue,
					2,
				) ?? String(value)
			)
		} catch {
			return String(value)
		}
	}
}

export interface IJsonBlockProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
	value: unknown
	className?: string
	variant?: TSlotVariant
	/** Подпись в шапке блока. */
	label?: ReactNode
	/** Максимальная высота прокручиваемой области, число — в пикселях. */
	maxHeight?: number | string
	/** Показать кнопку копирования в шапке. */
	copyable?: boolean
	copyLabel?: string
	copiedLabel?: string
	/** Текст, если `value` равно `null` или `undefined`. */
	emptyText?: ReactNode
	onCopied?: (text: string) => void
}

const JsonBlockRoot = ({
	value,
	className,
	variant = 'default',
	label,
	maxHeight,
	copyable = false,
	copyLabel = 'Скопировать',
	copiedLabel = 'Скопировано',
	emptyText = '—',
	onCopied,
	style,
	...rest
}: IJsonBlockProps): ReactElement => {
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

	const isEmpty = value === null || value === undefined
	const formattedValue = isEmpty ? '' : formatJsonValue(value)
	const hasLabel = label !== undefined && label !== null
	const hasCopyButton = copyable && !isEmpty
	const hasHeader = hasLabel || hasCopyButton

	const handleCopy = async (): Promise<void> => {
		const isCopySucceeded = await copyTextToClipboard(formattedValue)

		if (!isCopySucceeded) {
			return
		}

		onCopied?.(formattedValue)
		setIsCopied(true)

		if (resetTimeoutRef.current) {
			clearTimeout(resetTimeoutRef.current)
		}

		resetTimeoutRef.current = setTimeout(() => {
			setIsCopied(false)
		}, COPIED_FEEDBACK_DURATION_MS)
	}

	const rootStyle: CSSProperties & Record<'--fc-json-block-max-height', string | undefined> = {
		'--fc-json-block-max-height': typeof maxHeight === 'number' ? `${maxHeight}px` : maxHeight,
		...style,
	}

	return (
		<div
			{...rest}
			data-slot="json-block"
			data-variant={variant}
			data-empty={isEmpty ? '' : undefined}
			style={rootStyle}
			className={cn(getSlotClassName('json-block', variant), className)}
		>
			{hasHeader ? (
				<div data-slot="json-block-header" className="fc-json-block-header">
					{hasLabel ? (
						<span data-slot="json-block-label" className="fc-json-block-label">
							{label}
						</span>
					) : (
						<span />
					)}
					{hasCopyButton ? (
						<button
							type="button"
							data-slot="json-block-copy"
							data-copied={isCopied ? '' : undefined}
							className="fc-json-block-copy"
							aria-label={isCopied ? copiedLabel : copyLabel}
							title={isCopied ? copiedLabel : copyLabel}
							onClick={() => void handleCopy()}
						>
							{isCopied ? <CheckIcon /> : <CopyIcon />}
							<span className="fc-json-block-status" role="status" aria-live="polite">
								{isCopied ? copiedLabel : ''}
							</span>
						</button>
					) : null}
				</div>
			) : null}
			{isEmpty ? (
				<p data-slot="json-block-empty" className="fc-json-block-empty">
					{emptyText}
				</p>
			) : (
				<pre data-slot="json-block-pre" className="fc-json-block-pre" tabIndex={0}>
					<code data-slot="json-block-code" className="fc-json-block-code">
						{formattedValue}
					</code>
				</pre>
			)}
		</div>
	)
}

JsonBlockRoot.displayName = 'JsonBlock'

/**
 * Прокручиваемый блок отформатированного JSON (`<pre><code>`) с необязательной подписью
 * и кнопкой копирования.
 *
 * @example
 * ```tsx
 * <JsonBlock label="Предыдущее значение" value={log.oldValue} copyable maxHeight={256} />
 * ```
 */
export const JsonBlock = Object.assign(JsonBlockRoot, {
	Root: JsonBlockRoot,
})
