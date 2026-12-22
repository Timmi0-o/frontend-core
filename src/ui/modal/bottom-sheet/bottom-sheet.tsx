'use client'

import {
	createContext,
	forwardRef,
	useCallback,
	useContext,
	type ComponentProps,
	type CSSProperties,
	type ReactElement,
	type ReactNode,
} from 'react'
import { Drawer as DrawerPrimitive } from 'vaul'

import { cn } from '@/core/cn'
import { shouldPreventOverlayDismiss } from '@/core/overlay-floating-target'
import {
	OpenOverlayZProvider,
	OverlayLayerProvider,
	overlayLayerStyle,
	useActiveOverlayZ,
	useGuardedOverlayOpenChange,
	useHasOverlayAbove,
	useOverlayPortalContainer,
} from '@/core/overlay-layer'
import { getSlotClassName } from '@/core/slot-class-name'
import type { WithUnstyledVariant } from '@/core/slot-variant'
import { useInheritedUiKit } from '@/core/use-inherited-ui-kit'

const BottomSheetKitContext = createContext<string | undefined>(undefined)

const useBottomSheetUiKit = (): string | undefined => useContext(BottomSheetKitContext)

export type TBottomSheetVariant = WithUnstyledVariant<'default' | 'secondary'>

const DEFAULT_SHEET_HEIGHT = 'calc(100svh - 10px)'

export interface IBottomSheetRootProps {
	open: boolean
	onOpenChange: (isOpen: boolean) => void
	onCloseAnimationEnd?: () => void
	title: string
	children: ReactNode
	height?: CSSProperties['height']
	className?: string
	contentClassName?: string
	/** `default` — на всю ширин. `secondary` — парящий блок с отступами. */
	variant?: TBottomSheetVariant
}

function BottomSheetPrimitiveRoot({
	shouldScaleBackground = false,
	repositionInputs = false,
	fixed = true,
	setBackgroundColorOnScale = false,
	direction = 'bottom',
	dismissible = true,
	modal = true,
	handleOnly = false,
	...props
}: ComponentProps<typeof DrawerPrimitive.Root>): ReactElement {
	const isOpen = props.open === true

	return (
		<OpenOverlayZProvider isOpen={isOpen}>
			<BottomSheetGuardedRoot
				shouldScaleBackground={shouldScaleBackground}
				repositionInputs={repositionInputs}
				fixed={fixed}
				setBackgroundColorOnScale={setBackgroundColorOnScale}
				direction={direction}
				dismissible={dismissible}
				modal={modal}
				handleOnly={handleOnly}
				{...props}
			/>
		</OpenOverlayZProvider>
	)
}

function BottomSheetGuardedRoot({
	dismissible = true,
	onOpenChange,
	children,
	...props
}: ComponentProps<typeof DrawerPrimitive.Root>): ReactElement {
	const { hostRef, uiKit } = useInheritedUiKit()
	const { hasOverlayAbove, onOpenChange: handleOpenChange } =
		useGuardedOverlayOpenChange(onOpenChange)

	return (
		<BottomSheetKitContext.Provider value={uiKit}>
			<DrawerPrimitive.Root
				data-slot="bottom-sheet"
				dismissible={dismissible && !hasOverlayAbove}
				onOpenChange={handleOpenChange}
				{...props}
			>
				<span ref={hostRef} hidden />
				{children}
			</DrawerPrimitive.Root>
		</BottomSheetKitContext.Provider>
	)
}

function BottomSheetTrigger({
	...props
}: ComponentProps<typeof DrawerPrimitive.Trigger>): ReactElement {
	return <DrawerPrimitive.Trigger data-slot="bottom-sheet-trigger" {...props} />
}

function BottomSheetPortal({
	container,
	...props
}: ComponentProps<typeof DrawerPrimitive.Portal>): ReactElement | null {
	const defaultContainer = useOverlayPortalContainer()
	const resolvedContainer = container ?? defaultContainer

	if (!resolvedContainer) {
		return null
	}

	return (
		<DrawerPrimitive.Portal
			data-slot="bottom-sheet-portal"
			{...props}
			container={resolvedContainer}
		/>
	)
}

function BottomSheetClose({
	...props
}: ComponentProps<typeof DrawerPrimitive.Close>): ReactElement {
	return <DrawerPrimitive.Close data-slot="bottom-sheet-close" {...props} />
}

const BottomSheetOverlay = forwardRef<
	HTMLDivElement,
	ComponentProps<typeof DrawerPrimitive.Overlay> & {
		uiKit?: string
		variant?: TBottomSheetVariant
	}
>(function BottomSheetOverlay(
	{ uiKit, variant = 'default', className, style, ...props },
	ref,
): ReactElement {
	return (
		<DrawerPrimitive.Overlay
			ref={ref}
			data-ui-kit={uiKit}
			data-slot="bottom-sheet-overlay"
			data-variant={variant}
			className={cn(getSlotClassName('bottom-sheet-overlay', variant), className)}
			style={style}
			{...props}
		/>
	)
})

const BottomSheetContent = forwardRef<
	HTMLDivElement,
	ComponentProps<typeof DrawerPrimitive.Content> & {
		uiKit?: string
		bodyClassName?: string
		variant?: TBottomSheetVariant
	}
>(function BottomSheetContent(
	{
		uiKit,
		bodyClassName: _bodyClassName,
		variant = 'default',
		className,
		style,
		onPointerDownOutside,
		onInteractOutside,
		onFocusOutside,
		children,
		...props
	},
	ref,
): ReactElement {
	const preventFloatingOutsideDismiss = useCallback(
		(event: CustomEvent<{ originalEvent: Event }>) => {
			if (shouldPreventOverlayDismiss(event)) {
				event.preventDefault()
			}
		},
		[],
	)

	const handlePointerDownOutside = useCallback(
		(event: CustomEvent<{ originalEvent: PointerEvent }>) => {
			preventFloatingOutsideDismiss(event)
			onPointerDownOutside?.(event)
		},
		[onPointerDownOutside, preventFloatingOutsideDismiss],
	)

	const handleInteractOutside = useCallback(
		(event: CustomEvent<{ originalEvent: PointerEvent | FocusEvent }>) => {
			preventFloatingOutsideDismiss(event)
			onInteractOutside?.(event)
		},
		[onInteractOutside, preventFloatingOutsideDismiss],
	)

	const handleFocusOutside = useCallback(
		(event: CustomEvent<{ originalEvent: FocusEvent }>) => {
			preventFloatingOutsideDismiss(event)
			onFocusOutside?.(event)
		},
		[onFocusOutside, preventFloatingOutsideDismiss],
	)

	return (
		<DrawerPrimitive.Content
			ref={ref}
			data-ui-kit={uiKit}
			data-slot="bottom-sheet-content"
			data-variant={variant}
			className={cn(getSlotClassName('bottom-sheet-content', variant), className)}
			style={style}
			onPointerDownOutside={handlePointerDownOutside}
			onInteractOutside={handleInteractOutside}
			onFocusOutside={handleFocusOutside}
			{...props}
		>
			<div
				data-slot="bottom-sheet-surface"
				data-variant={variant}
				className={getSlotClassName('bottom-sheet-surface', variant)}
			>
				{children}
			</div>
		</DrawerPrimitive.Content>
	)
})

function BottomSheetHeader({ className, ...props }: ComponentProps<'div'>): ReactElement {
	return (
		<div
			data-slot="bottom-sheet-header"
			className={cn('fc-bottom-sheet-header', className)}
			{...props}
		/>
	)
}

function BottomSheetFooter({ className, ...props }: ComponentProps<'div'>): ReactElement {
	return (
		<div
			data-slot="bottom-sheet-footer"
			className={cn('fc-bottom-sheet-footer', className)}
			{...props}
		/>
	)
}

function BottomSheetTitle({
	children,
	className,
	variant = 'default',
	...props
}: ComponentProps<typeof DrawerPrimitive.Title> & {
	variant?: TBottomSheetVariant
}): ReactElement {
	return (
		<DrawerPrimitive.Title
			data-slot="bottom-sheet-title"
			data-variant={variant}
			className={cn(getSlotClassName('bottom-sheet-title', variant), className)}
			{...props}
		>
			{children}
		</DrawerPrimitive.Title>
	)
}

function BottomSheetDescription({
	className,
	...props
}: ComponentProps<typeof DrawerPrimitive.Description>): ReactElement {
	return (
		<DrawerPrimitive.Description
			data-slot="bottom-sheet-description"
			className={cn('fc-bottom-sheet-description', className)}
			{...props}
		/>
	)
}

function BottomSheetHandle({
	variant = 'default',
	className,
	...props
}: ComponentProps<typeof DrawerPrimitive.Handle> & {
	variant?: TBottomSheetVariant
}): ReactElement {
	return (
		<DrawerPrimitive.Handle
			data-slot="bottom-sheet-handle"
			data-variant={variant}
			className={cn(getSlotClassName('bottom-sheet-handle', variant), className)}
			aria-hidden="true"
			{...props}
		/>
	)
}

/**
 * Готовая шторка с порталом, оверлеем и a11y-заголовком.
 * Для кастомной разметки используйте BottomSheet.Root + BottomSheet.Content.
 */
const BottomSheetConvenience = ({
	open,
	onOpenChange,
	onCloseAnimationEnd,
	title,
	children,
	height,
	className,
	contentClassName,
	variant = 'default',
}: IBottomSheetRootProps): ReactElement => {
	const resolvedHeight = height ?? (variant === 'secondary' ? 'auto' : DEFAULT_SHEET_HEIGHT)

	return (
		<BottomSheetPrimitiveRoot
			open={open}
			onOpenChange={onOpenChange}
			onAnimationEnd={(isOpen) => {
				if (!isOpen) {
					onCloseAnimationEnd?.()
				}
			}}
		>
			<BottomSheetConvenienceBody
				title={title}
				height={resolvedHeight}
				className={className}
				contentClassName={contentClassName}
				variant={variant}
			>
				{children}
			</BottomSheetConvenienceBody>
		</BottomSheetPrimitiveRoot>
	)
}

function BottomSheetConvenienceBody({
	title,
	children,
	height,
	className,
	contentClassName,
	variant = 'default',
}: Pick<
	IBottomSheetRootProps,
	'title' | 'children' | 'height' | 'className' | 'contentClassName' | 'variant'
>): ReactElement {
	const uiKit = useBottomSheetUiKit()
	const overlayZ = useActiveOverlayZ()
	const hasOverlayAbove = useHasOverlayAbove()
	const layerStyle = overlayLayerStyle(overlayZ)

	const overlayStyle: CSSProperties = {
		...layerStyle,
		pointerEvents: hasOverlayAbove ? 'none' : 'auto',
		zIndex: overlayZ,
	}
	const contentStyle: CSSProperties = {
		...layerStyle,
		pointerEvents: hasOverlayAbove || variant === 'secondary' ? 'none' : 'auto',
		zIndex: overlayZ + 1,
		height,
	}

	return (
		<BottomSheetPortal>
			<BottomSheetOverlay uiKit={uiKit} style={overlayStyle} variant={variant} />
			<BottomSheetContent
				uiKit={uiKit}
				className={className}
				style={contentStyle}
				variant={variant}
			>
				<OverlayLayerProvider overlayZ={overlayZ}>
					<BottomSheetTitle variant={variant}>{title}</BottomSheetTitle>
					<BottomSheetHandle variant={variant} />
					<div
						data-slot="bottom-sheet-body"
						data-variant={variant}
						className={cn(getSlotClassName('bottom-sheet-body', variant), contentClassName)}
					>
						{children}
					</div>
				</OverlayLayerProvider>
			</BottomSheetContent>
		</BottomSheetPortal>
	)
}

BottomSheetConvenience.displayName = 'BottomSheet'

type TBottomSheetComponent = typeof BottomSheetConvenience & {
	Root: typeof BottomSheetPrimitiveRoot
	Trigger: typeof BottomSheetTrigger
	Portal: typeof BottomSheetPortal
	Close: typeof BottomSheetClose
	Overlay: typeof BottomSheetOverlay
	Content: typeof BottomSheetContent
	Header: typeof BottomSheetHeader
	Footer: typeof BottomSheetFooter
	Title: typeof BottomSheetTitle
	Description: typeof BottomSheetDescription
	Handle: typeof BottomSheetHandle
}

/**
 * Нижняя шторка. Короткий путь: `open`, `title`, дети. Кастом — `Root` + `Content`.
 *
 * @example
 * ```tsx
 * <BottomSheet open={isOpen} onOpenChange={setIsOpen} title="Фильтры">
 *   <Checkbox label="Только с питанием" checked={hasMeal} onCheckedChange={setHasMeal} />
 * </BottomSheet>
 * ```
 */
export const BottomSheet: TBottomSheetComponent = Object.assign(BottomSheetConvenience, {
	Root: BottomSheetPrimitiveRoot,
	Trigger: BottomSheetTrigger,
	Portal: BottomSheetPortal,
	Close: BottomSheetClose,
	Overlay: BottomSheetOverlay,
	Content: BottomSheetContent,
	Header: BottomSheetHeader,
	Footer: BottomSheetFooter,
	Title: BottomSheetTitle,
	Description: BottomSheetDescription,
	Handle: BottomSheetHandle,
})
