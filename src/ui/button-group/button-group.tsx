'use client'

import type { HTMLAttributes, ReactElement } from 'react'

import { cn } from '@/core/cn'
import { getSlotClassName } from '@/core/slot-class-name'

export type TButtonGroupVariant = 'default' | 'secondary' | 'unstyled'

export interface IButtonGroupProps extends HTMLAttributes<HTMLDivElement> {
	className?: string
	variant?: TButtonGroupVariant
}

const ButtonGroupRoot = ({
	className,
	variant = 'default',
	...props
}: IButtonGroupProps): ReactElement => {
	return (
		<div
			role="group"
			data-slot="button-group"
			data-variant={variant}
			className={cn(getSlotClassName('button-group', variant), className)}
			{...props}
		/>
	)
}

ButtonGroupRoot.displayName = 'ButtonGroup'

/**
 * Группирует соседние `Button`: `default` — один склеенный контрол,
 * `secondary` — glass-трек с отдельными сегментами внутри.
 *
 * @example
 * ```tsx
 * <ButtonGroup>
 *   <Button>Сохранить</Button>
 *   <Button variant="outline">Отмена</Button>
 * </ButtonGroup>
 *
 * <ButtonGroup variant="secondary">
 *   <Button variant="primary">Фильтры</Button>
 *   <Button isIconOnly variant="primary" aria-label="Сбросить">
 *     ×
 *   </Button>
 * </ButtonGroup>
 * ```
 */
export const ButtonGroup = Object.assign(ButtonGroupRoot, {
	Root: ButtonGroupRoot,
})
