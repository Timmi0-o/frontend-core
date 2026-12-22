'use client'

import type { LabelHTMLAttributes, ReactElement } from 'react'

import { cn } from '@/core/cn'
import { getSlotClassName } from '@/core/slot-class-name'
import type { TSlotVariant } from '@/core/slot-variant'

export interface ILabelProps extends LabelHTMLAttributes<HTMLLabelElement> {
	className?: string
	variant?: TSlotVariant
}

const LabelRoot = ({ className, variant = 'default', ...props }: ILabelProps): ReactElement => {
	return (
		<label
			data-slot="label"
			data-variant={variant}
			className={cn(getSlotClassName('label', variant), className)}
			{...props}
		/>
	)
}

LabelRoot.displayName = 'Label'

/**
 * Подпись к контролу (`htmlFor` = id инпута). Для полей с ошибкой — `TextField.Label`.
 *
 * @example
 * ```tsx
 * <Label htmlFor="email">Email</Label>
 * <Input id="email" type="email" />
 * ```
 */
export const Label = Object.assign(LabelRoot, {
	Root: LabelRoot,
})
