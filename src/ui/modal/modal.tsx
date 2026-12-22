'use client'

import { Dialog } from '@base-ui/react/dialog'
import {
	useMemo,
	useCallback,
	useLayoutEffect,
	useState,
	type ComponentProps,
	type PointerEvent as ReactPointerEvent,
	type ReactElement,
	type ReactNode,
} from 'react'

import { cn } from '@/core/cn'
import { isNativeButtonTrigger } from '@/core/is-native-button-trigger'
import { isOverlayParentDismissLocked } from '@/core/overlay-floating-dismiss-lock'
import {
	OverlayLayerProvider,
	overlayLayerStyle,
	useOpenOverlayZ,
	useOverlayPortalContainer,
} from '@/core/overlay-layer'
import { getSlotClassName } from '@/core/slot-class-name'
import type { TSlotVariant } from '@/core/slot-variant'
import { useInheritedUiKit } from '@/core/use-inherited-ui-kit'

import { ModalBody } from './components/modal-body/modal-body'
import { ModalFooter } from './components/modal-footer/modal-footer'
import { ModalHeader } from './components/modal-header/modal-header'
import { OverlayCloseIcon } from './components/overlay-close-icon/overlay-close-icon'
import { MODAL_DISPLAY_NAMES } from './constants/modal.constants'
import { ModalContext, useModalContext } from './context/modal-context'

const DEFAULT_DIALOG_TITLE = 'Диалог'

export interface IModalRootProps {
	open: boolean
	onOpenChange: (isOpen: boolean) => void
	children: ReactNode
	className?: string
	animation?: 'default' | 'bottom-sheet'
	title?: string
	variant?: TSlotVariant
}

const ModalRoot = ({
	open,
	onOpenChange,
	children,
	className,
	animation = 'default',
	title,
	variant = 'default',
}: IModalRootProps): ReactElement => {
	const [hasVisibleTitle, setHasVisibleTitle] = useState(false)
	const { hostRef, uiKit } = useInheritedUiKit()
	const overlayZ = useOpenOverlayZ(open)
	const portalContainer = useOverlayPortalContainer()

	const handleOpenChange = useCallback(
		(
			isNextOpen: boolean,
			eventDetails?: Parameters<NonNullable<Dialog.Root.Props['onOpenChange']>>[1],
		) => {
			if (!isNextOpen && isOverlayParentDismissLocked()) {
				eventDetails?.cancel()
				return
			}

			onOpenChange(isNextOpen)
		},
		[onOpenChange],
	)

	const dismissFromBackdrop = useCallback(
		(event: ReactPointerEvent<HTMLDivElement>) => {
			if (event.button !== 0) {
				return
			}

			if (event.target !== event.currentTarget) {
				return
			}

			if (isOverlayParentDismissLocked()) {
				return
			}

			onOpenChange(false)
		},
		[onOpenChange],
	)

	const contextValue = useMemo(
		() => ({ isOpen: open, onOpenChange, setHasVisibleTitle }),
		[open, onOpenChange, setHasVisibleTitle],
	)

	return (
		<Dialog.Root open={open} onOpenChange={handleOpenChange}>
			<span ref={hostRef} hidden />
			<ModalContext.Provider value={contextValue}>
				{portalContainer ? (
					<Dialog.Portal container={portalContainer}>
						<div data-ui-kit={uiKit} style={overlayLayerStyle(overlayZ)}>
							<Dialog.Backdrop
								forceRender
								data-slot="modal-overlay"
								style={{
									zIndex: overlayZ,
									pointerEvents: 'auto',
								}}
								onPointerDown={dismissFromBackdrop}
								className="fc-modal-overlay"
							/>
							<Dialog.Popup
								data-slot="modal-content"
								data-variant={variant}
								data-animation={animation}
								className={cn(getSlotClassName('modal-content', variant), className)}
								style={{ pointerEvents: 'auto', zIndex: overlayZ + 1 }}
							>
								<OverlayLayerProvider overlayZ={overlayZ}>
									{hasVisibleTitle ? null : (
										<Dialog.Title data-slot="modal-title-hidden" className="fc-modal-title-hidden">
											{title ?? DEFAULT_DIALOG_TITLE}
										</Dialog.Title>
									)}
									{children}
								</OverlayLayerProvider>
							</Dialog.Popup>
						</div>
					</Dialog.Portal>
				) : null}
			</ModalContext.Provider>
		</Dialog.Root>
	)
}

ModalRoot.displayName = MODAL_DISPLAY_NAMES.ROOT

export interface IModalTitleProps {
	children: ReactNode
	className?: string
	variant?: TSlotVariant
}

const ModalTitle = ({
	children,
	className,
	variant = 'default',
}: IModalTitleProps): ReactElement => {
	const { setHasVisibleTitle } = useModalContext()

	useLayoutEffect(() => {
		setHasVisibleTitle(true)
		return () => setHasVisibleTitle(false)
	}, [setHasVisibleTitle])

	return (
		<Dialog.Title
			data-slot="modal-title"
			data-variant={variant}
			className={cn(getSlotClassName('modal-title', variant), className)}
		>
			{children}
		</Dialog.Title>
	)
}

ModalTitle.displayName = MODAL_DISPLAY_NAMES.TITLE

export interface IModalDescriptionProps {
	children: ReactNode
	className?: string
	variant?: TSlotVariant
}

/**
 * Подзаголовок модалки. Ставит `modal-description`, чтобы текст был меньше title.
 */
const ModalDescription = ({
	children,
	className,
	variant = 'default',
}: IModalDescriptionProps): ReactElement => {
	return (
		<p
			data-slot="modal-description"
			data-variant={variant}
			className={cn(getSlotClassName('modal-description', variant), className)}
		>
			{children}
		</p>
	)
}

ModalDescription.displayName = MODAL_DISPLAY_NAMES.DESCRIPTION

export interface IModalCloseProps {
	children?: ReactNode
	className?: string
	variant?: TSlotVariant
}

const ModalClose = ({
	children,
	className,
	variant = 'default',
}: IModalCloseProps): ReactElement => {
	return (
		<Dialog.Close
			data-slot="modal-close"
			data-variant={variant}
			className={cn(getSlotClassName('modal-close', variant), className)}
		>
			{children}
		</Dialog.Close>
	)
}

ModalClose.displayName = MODAL_DISPLAY_NAMES.CLOSE

export type IModalCloseButtonProps = Omit<
	ComponentProps<typeof Dialog.Close>,
	'children' | 'render'
> & {
	children?: ReactElement
	variant?: TSlotVariant
}

const ModalCloseButton = ({
	children,
	className,
	variant = 'default',
	'aria-label': ariaLabel = 'Close',
	...props
}: IModalCloseButtonProps): ReactElement => {
	if (children) {
		return (
			<Dialog.Close
				data-slot="modal-close-button"
				data-variant={variant}
				data-custom-control=""
				className={cn(getSlotClassName('modal-close-button', variant), className)}
				aria-label={ariaLabel}
				nativeButton={isNativeButtonTrigger(children)}
				render={children}
				{...props}
			/>
		)
	}

	return (
		<Dialog.Close
			data-slot="modal-close-button"
			data-variant={variant}
			className={cn(getSlotClassName('modal-close-button', variant), className)}
			aria-label={ariaLabel}
			{...props}
		>
			<OverlayCloseIcon data-slot="overlay-close-icon" className="fc-overlay-close-icon" />
		</Dialog.Close>
	)
}

ModalCloseButton.displayName = MODAL_DISPLAY_NAMES.CLOSE_BUTTON

type TModalComponent = typeof ModalRoot & {
	Header: typeof ModalHeader
	Body: typeof ModalBody
	Footer: typeof ModalFooter
	Title: typeof ModalTitle
	Description: typeof ModalDescription
	Close: typeof ModalClose
	CloseButton: typeof ModalCloseButton
	Root: typeof ModalRoot
}

/**
 * Модалка. Контролируется `open` / `onOpenChange`. Без видимого Title кит ставит скрытый заголовок.
 *
 * @example
 * ```tsx
 * <Modal open={isOpen} onOpenChange={setIsOpen} title="Подтверждение">
 *   <Modal.Header>
 *     <Modal.Title>Отменить заказ?</Modal.Title>
 *     <Modal.Description>Бронь снимется.</Modal.Description>
 *     <Modal.CloseButton />
 *   </Modal.Header>
 *   <Modal.Body>Бронь снимется.</Modal.Body>
 *   <Modal.Footer>
 *     <Button variant="ghost" onClick={() => setIsOpen(false)}>Назад</Button>
 *     <Button variant="danger" onClick={handleCancel}>Отменить</Button>
 *   </Modal.Footer>
 * </Modal>
 * ```
 */
export const Modal: TModalComponent = Object.assign(ModalRoot, {
	Root: ModalRoot,
	Header: ModalHeader,
	Body: ModalBody,
	Footer: ModalFooter,
	Title: ModalTitle,
	Description: ModalDescription,
	Close: ModalClose,
	CloseButton: ModalCloseButton,
})
