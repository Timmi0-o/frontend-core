'use client'

import { Radio as RadioPrimitive } from '@base-ui/react/radio'
import { RadioGroup as RadioGroupPrimitive } from '@base-ui/react/radio-group'
import { type ReactElement, type ReactNode, useMemo } from 'react'

import { cn } from '@/core/cn'
import { createCompoundContext, type ICompoundChildProps } from '@/core/create-compound-context'
import { getSlotClassName } from '@/core/slot-class-name'
import type { TSlotVariant } from '@/core/slot-variant'

export type TRadioGroupOrientation = 'vertical' | 'horizontal'
export type TRadioSize = 'sm' | 'md' | 'lg'

interface IRadioGroupContextValue {
	size: TRadioSize
	isDisabled: boolean
	isInvalid: boolean
}

const { Context: RadioGroupContext, useCompoundContext: useRadioGroupContext } =
	createCompoundContext<IRadioGroupContextValue>('RadioGroup')

export interface IRadioGroupProps<TValue extends string = string> extends Omit<
	RadioGroupPrimitive.Props<TValue>,
	'className' | 'disabled' | 'onValueChange' | 'defaultValue' | 'value'
> {
	value?: TValue
	defaultValue?: TValue
	/** Вызывается при выборе другого варианта. */
	onValueChange?: (value: TValue) => void
	orientation?: TRadioGroupOrientation
	isDisabled?: boolean
	isInvalid?: boolean
	size?: TRadioSize
	variant?: TSlotVariant
	className?: string
	children?: ReactNode
}

const RadioGroupRoot = <TValue extends string = string>({
	children,
	className,
	variant = 'default',
	orientation = 'vertical',
	isDisabled = false,
	isInvalid = false,
	size = 'md',
	onValueChange,
	...rest
}: IRadioGroupProps<TValue>): ReactElement => {
	const contextValue = useMemo(
		() => ({ size, isDisabled, isInvalid }),
		[size, isDisabled, isInvalid],
	)

	return (
		<RadioGroupContext.Provider value={contextValue}>
			<RadioGroupPrimitive<TValue>
				{...rest}
				disabled={isDisabled}
				aria-invalid={isInvalid || undefined}
				aria-orientation={orientation}
				onValueChange={(nextValue) => onValueChange?.(nextValue)}
				data-slot="radio-group"
				data-variant={variant}
				data-orientation={orientation}
				data-size={size}
				data-invalid={isInvalid ? '' : undefined}
				className={cn(getSlotClassName('radio-group', variant), className)}
			>
				{children}
			</RadioGroupPrimitive>
		</RadioGroupContext.Provider>
	)
}

RadioGroupRoot.displayName = 'RadioGroup'

interface IRadioContextValue<TValue extends string = string> {
	value: TValue
	isDisabled: boolean
}

const { Context: RadioContext, useCompoundContext: useRadioContext } =
	createCompoundContext<IRadioContextValue>('Radio')

export interface IRadioProps<TValue extends string = string> extends ICompoundChildProps {
	value: TValue
	isDisabled?: boolean
	variant?: TSlotVariant
	className?: string
	/** Короткий путь: подпись рядом с кружком, если не переданы children. */
	label?: ReactNode
	/** Короткий путь: пояснение под подписью, если не переданы children. */
	description?: ReactNode
}

const RadioRoot = <TValue extends string = string>({
	children,
	className,
	variant = 'default',
	value,
	isDisabled = false,
	label,
	description,
}: IRadioProps<TValue>): ReactElement => {
	const group = useRadioGroupContext()
	const isRadioDisabled = isDisabled || group.isDisabled

	const contextValue = useMemo<IRadioContextValue>(
		() => ({ value, isDisabled: isRadioDisabled }),
		[value, isRadioDisabled],
	)

	return (
		<RadioContext.Provider value={contextValue}>
			<label
				data-slot="radio"
				data-variant={variant}
				data-size={group.size}
				data-disabled={isRadioDisabled ? '' : undefined}
				data-invalid={group.isInvalid ? '' : undefined}
				className={cn(getSlotClassName('radio', variant), className)}
			>
				{children ?? (
					<>
						<RadioControl />
						{label || description ? (
							<RadioContent>
								{label ? <RadioLabel>{label}</RadioLabel> : null}
								{description ? <RadioDescription>{description}</RadioDescription> : null}
							</RadioContent>
						) : null}
					</>
				)}
			</label>
		</RadioContext.Provider>
	)
}

RadioRoot.displayName = 'Radio'

export interface IRadioControlProps {
	className?: string
	variant?: TSlotVariant
	/** По умолчанию — `Radio.Indicator` с точкой. */
	children?: ReactNode
}

const RadioControl = ({
	children,
	className,
	variant = 'default',
}: IRadioControlProps): ReactElement => {
	const { value, isDisabled } = useRadioContext()

	return (
		<RadioPrimitive.Root
			value={value}
			disabled={isDisabled}
			data-slot="radio-control"
			data-variant={variant}
			className={cn(getSlotClassName('radio-control', variant), className)}
		>
			{children ?? <RadioIndicator />}
		</RadioPrimitive.Root>
	)
}

RadioControl.displayName = 'Radio.Control'

export interface IRadioIndicatorProps {
	className?: string
	children?: ReactNode
}

const RadioIndicator = ({ children, className }: IRadioIndicatorProps): ReactElement => {
	return (
		<RadioPrimitive.Indicator
			data-slot="radio-indicator"
			className={cn('fc-radio-indicator', className)}
		>
			{children}
		</RadioPrimitive.Indicator>
	)
}

RadioIndicator.displayName = 'Radio.Indicator'

export interface IRadioSlotProps extends ICompoundChildProps {
	className?: string
	variant?: TSlotVariant
}

const RadioContent = ({
	children,
	className,
	variant = 'default',
}: IRadioSlotProps): ReactElement => {
	return (
		<span
			data-slot="radio-content"
			data-variant={variant}
			className={cn(getSlotClassName('radio-content', variant), className)}
		>
			{children}
		</span>
	)
}

RadioContent.displayName = 'Radio.Content'

const RadioLabel = ({
	children,
	className,
	variant = 'default',
}: IRadioSlotProps): ReactElement => {
	return (
		<span
			data-slot="radio-label"
			data-variant={variant}
			className={cn(getSlotClassName('radio-label', variant), className)}
		>
			{children}
		</span>
	)
}

RadioLabel.displayName = 'Radio.Label'

const RadioDescription = ({
	children,
	className,
	variant = 'default',
}: IRadioSlotProps): ReactElement => {
	return (
		<span
			data-slot="radio-description"
			data-variant={variant}
			className={cn(getSlotClassName('radio-description', variant), className)}
		>
			{children}
		</span>
	)
}

RadioDescription.displayName = 'Radio.Description'

/**
 * Один вариант внутри `RadioGroup`. Короткий путь — `label` / `description`,
 * слоты `Control` / `Indicator` / `Content` / `Label` / `Description` — для своей вёрстки.
 */
export const Radio = Object.assign(RadioRoot, {
	Control: RadioControl,
	Indicator: RadioIndicator,
	Content: RadioContent,
	Label: RadioLabel,
	Description: RadioDescription,
})

/**
 * Группа радиокнопок на Base UI: один выбранный вариант, стрелки клавиатуры, `role="radiogroup"`.
 *
 * @example
 * ```tsx
 * <RadioGroup value={legalType} onValueChange={setLegalType} aria-label="Тип лица">
 *   <Radio value="individual" label="Физлицо" />
 *   <Radio value="company" label="Организация" description="ООО или ИП" />
 * </RadioGroup>
 *
 * <RadioGroup defaultValue="card" orientation="horizontal">
 *   <RadioGroup.Item value="card">
 *     <Radio.Control />
 *     <Radio.Content>
 *       <Radio.Label>Карта</Radio.Label>
 *       <Radio.Description>Оплата картой</Radio.Description>
 *     </Radio.Content>
 *   </RadioGroup.Item>
 * </RadioGroup>
 * ```
 */
export const RadioGroup = Object.assign(RadioGroupRoot, {
	Root: RadioGroupRoot,
	Item: RadioRoot,
})
