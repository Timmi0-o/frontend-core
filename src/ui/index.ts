export type { TSlotVariant, WithUnstyledVariant } from '@/core/slot-variant'
export { Accordion } from './accordion/accordion'
export { AdaptiveDialog, useAdaptiveDialog } from './adaptive-dialog/adaptive-dialog'
export type {
	IAdaptiveDialogCloseButtonProps,
	IAdaptiveDialogContentProps,
	IAdaptiveDialogRootProps,
	IAdaptiveDialogSlotProps,
	TAdaptiveDialogMode,
} from './adaptive-dialog/adaptive-dialog'
export { AdaptiveAutocomplete } from './adaptive-autocomplete/adaptive-autocomplete'
export type { IAdaptiveAutocompleteProps } from './adaptive-autocomplete/adaptive-autocomplete'
export { AdaptiveSelect } from './adaptive-select/adaptive-select'
export type { IAdaptiveSelectProps } from './adaptive-select/adaptive-select'
export { AdaptiveDropdownMenu } from './adaptive-dropdown-menu/adaptive-dropdown-menu'
export type { IAdaptiveDropdownMenuRootProps } from './adaptive-dropdown-menu/adaptive-dropdown-menu'
export type {
	IAccordionHeaderProps,
	IAccordionItemProps,
	IAccordionPanelProps,
	IAccordionProps,
	IAccordionRootProps,
	IAccordionTriggerProps,
} from './accordion/accordion'
export { AlertBanner } from './alert-banner/alert-banner'
export type {
	IAlertBannerDescriptionProps,
	IAlertBannerProps,
	IAlertBannerRootProps,
	IAlertBannerTitleProps,
	IAlertBannerVariant,
} from './alert-banner/alert-banner'
export { AutoComplete } from './autocomplete/autocomplete'
export type {
	IAutocompleteDropdownProps,
	IAutocompleteInputProps,
	IAutocompleteOption,
	IAutocompleteOptionItemProps,
	IAutocompleteProps,
	TAutocompleteSize,
	TAutocompleteVariant,
} from './autocomplete/autocomplete'
export { BottomSheet } from './modal/bottom-sheet/bottom-sheet'
export type { IBottomSheetRootProps, TBottomSheetVariant } from './modal/bottom-sheet/bottom-sheet'
export { Drawer } from './modal/drawer/drawer'
export type { IDrawerCloseButtonProps, IDrawerRootProps } from './modal/drawer/drawer'
export {
	Breadcrumbs,
	BreadcrumbsHome,
	BreadcrumbsItem,
	BreadcrumbsRoot,
} from './breadcrumbs/breadcrumbs'
export {
	Breadcrumb,
	BreadcrumbEllipsis,
	BreadcrumbItem,
	BreadcrumbLink,
	BreadcrumbList,
	BreadcrumbPage,
	BreadcrumbSeparator,
} from './breadcrumb/breadcrumb'
export type {
	IBreadcrumbsHomeProps,
	IBreadcrumbsItemProps,
	IBreadcrumbsRootProps,
	TBreadcrumbsVariant,
} from './breadcrumbs/breadcrumbs'
export { Button } from './button/button'
export { ButtonGroup } from './button-group/button-group'
export type { IButtonGroupProps, TButtonGroupVariant } from './button-group/button-group'
export { Calendar } from './calendar/calendar'
export type { ICalendarProps } from './calendar/calendar'
export type {
	IButtonClickHandler,
	IButtonProps,
	IButtonSize,
	IButtonVariant,
} from './button/types/i-button-props'
export { Card } from './card/card'
export type {
	ICardContentProps,
	ICardDescriptionProps,
	ICardFooterProps,
	ICardHeaderProps,
	ICardRootProps,
	ICardTitleProps,
} from './card/card'
export { Checkbox } from './checkbox/checkbox'
export type {
	ICheckboxControlProps,
	ICheckboxLabelProps,
	ICheckboxProps,
	ICheckboxRootProps,
	TCheckboxSize,
	TCheckboxVariant,
} from './checkbox/checkbox'
export { Chip } from './chip/chip'
export { CopyableId } from './copyable-id/copyable-id'
export type { ICopyableIdProps } from './copyable-id/copyable-id'
export { DescriptionList } from './description-list/description-list'
export type {
	IDescriptionListItemProps,
	IDescriptionListLabelProps,
	IDescriptionListProps,
	IDescriptionListRootProps,
	IDescriptionListValueProps,
	TDescriptionListColumns,
	TDescriptionListLayout,
	TDescriptionListSize,
} from './description-list/description-list'
export { ContextMenu } from './context-menu/context-menu'
export {
	ContextMenuContent,
	ContextMenuItem,
	ContextMenuLabel,
	ContextMenuSection,
	ContextMenuSeparator,
	ContextMenuTrigger,
} from './context-menu/context-menu'
export type {
	IContextMenuContentProps,
	IContextMenuItemProps,
	IContextMenuLabelProps,
	IContextMenuRootProps,
	IContextMenuSectionProps,
	IContextMenuSeparatorProps,
	IContextMenuTriggerProps,
	TContextMenuSectionChild,
} from './context-menu/context-menu'
export type { IChipLabelProps, IChipRootProps, IChipVariant } from './chip/chip'
export { DatePicker } from './date-picker/date-picker'
export { RangeDatePicker } from './range-date-picker/range-date-picker'
export { DateTimePicker } from './date-time-picker/date-time-picker'
export type {
	IDateTimePickerInputProps,
	IDateTimePickerPopoverProps,
	IDateTimePickerProps,
} from './date-time-picker/types/i-date-time-picker-props'
export { DropdownMenu } from './dropdown-menu/dropdown-menu'
export type {
	IDropdownMenuCheckboxItemProps,
	IDropdownMenuContentProps,
	IDropdownMenuItemProps,
	IDropdownMenuLabelProps,
	IDropdownMenuRootProps,
	IDropdownMenuSectionProps,
	IDropdownMenuSeparatorProps,
	IDropdownMenuTriggerProps,
	TDropdownMenuSectionChild,
} from './dropdown-menu/dropdown-menu'
export type {
	IDatePickerInputProps,
	IDatePickerPopoverProps,
	IDatePickerProps,
	TDatePickerSize,
	TDatePickerVariant,
} from './date-picker/date-picker'
export type {
	IDateRangeValue,
	IRangeDatePickerInputProps,
	IRangeDatePickerPopoverProps,
	IRangeDatePickerProps,
} from './range-date-picker/range-date-picker'
export { Input } from './input/input'
export {
	InputOTP,
	REGEXP_ONLY_CHARS,
	REGEXP_ONLY_DIGITS,
	REGEXP_ONLY_DIGITS_AND_CHARS,
} from './input-otp/input-otp'
export type {
	IInputOTPGroupProps,
	IInputOTPRootProps,
	IInputOTPSeparatorProps,
	IInputOTPSlotProps,
} from './input-otp/input-otp'
export { InputGroup } from './input-group/input-group'
export type {
	IInputGroupAddonProps,
	IInputGroupInputProps,
	IInputGroupPasswordToggleProps,
	IInputGroupRootProps,
} from './input-group/input-group'
export { JsonBlock } from './json-block/json-block'
export type { IJsonBlockProps } from './json-block/json-block'
export { Label } from './label/label'
export type { ILabelProps } from './label/label'
export type {
	IInputFieldProps,
	IInputProps,
	IInputRootProps,
	IInputSize,
	TInputVariant,
} from './input/input'
export { Modal } from './modal/modal'
export type {
	IModalCloseButtonProps,
	IModalCloseProps,
	IModalRootProps,
	IModalTitleProps,
} from './modal/modal'
export { PhotoGallery } from './photo-gallery/photo-gallery'
export type {
	IPhotoGalleryGridProps,
	IPhotoGalleryImage,
	IPhotoGalleryLabels,
	IPhotoGalleryProps,
	IPhotoGallerySlideControl,
	IPhotoGallerySlideControls,
} from './photo-gallery/photo-gallery'
export { Popover } from './popover/popover'
export type {
	IPopoverAnchorProps,
	IPopoverContentProps,
	IPopoverProps,
	IPopoverTriggerProps,
	TPopoverPlacement,
	TPopoverPortalContainer,
} from './popover/types/i-popover-props'
export { Separator } from './separator/separator'
export type { ISeparatorProps, TSeparatorMode } from './separator/separator'
export { Toaster } from './sonner/sonner'
/**
 * Показ тоста. В дереве должен быть `<Toaster />`.
 *
 * @example
 * ```ts
 * import { toast } from '@timmi0-o/frontend-core/ui-kit'
 *
 * toast.success('Сохранено')
 * toast.error('Не удалось загрузить')
 * ```
 */
export { toast } from 'sonner'
export type { IToasterProps } from './sonner/sonner'
export { ScrollShadow } from './scroll-shadow/scroll-shadow'
export type {
	IScrollShadowProps,
	TScrollShadowOrientation,
	TScrollShadowVisibility,
} from './scroll-shadow/scroll-shadow'
export { Select } from './select/select'
export type {
	ISelectDropdownProps,
	ISelectIndicatorProps,
	ISelectLabelProps,
	ISelectMultiselectProps,
	ISelectOption,
	ISelectOptionItemProps,
	ISelectOptionRenderParams,
	ISelectProps,
	ISelectSingleProps,
	ISelectValueProps,
	ISelectValueRenderParams,
	ISelectValueState,
	TSelectSelectionMode,
	TSelectSize,
	TSelectTone,
	TSelectVariant,
} from './select/select'
export { Skeleton } from './skeleton/skeleton'
export type { ISkeletonProps, ISkeletonRootProps } from './skeleton/skeleton'
export { Spinner } from './spinner/spinner'
export { Textarea } from './textarea/textarea'
export type { ITextareaProps, TTextareaSize } from './textarea/textarea'
export { TimePicker } from './time-picker/time-picker'
export type {
	ITimePickerInputProps,
	ITimePickerPopoverProps,
	ITimePickerProps,
} from './time-picker/types/i-time-picker-props'
export { Tooltip } from './tooltip/tooltip'
export type { ISpinnerProps, ISpinnerSize, TSpinnerVariant } from './spinner/types/i-spinner-props'
export {
	Avatar,
	type IAvatarBadgeProps,
	type IAvatarFallbackProps,
	type IAvatarGroupCountProps,
	type IAvatarGroupProps,
	type IAvatarImageProps,
	type IAvatarRootProps,
	type TAvatarSize,
} from './avatar/avatar'
export { Badge } from './badge/badge'
export type { IBadgeProps, TBadgePlacement, TBadgePosition, TBadgeVariant } from './badge/badge'
export { Slider } from './slider/slider'
export type {
	ISliderControlProps,
	ISliderHeaderProps,
	ISliderHintProps,
	ISliderHintsProps,
	ISliderIndicatorProps,
	ISliderLabelProps,
	ISliderProps,
	ISliderRootProps,
	ISliderThumbProps,
	ISliderValueProps,
	TSliderFormatValue,
	TSliderHintSide,
	TSliderOrientation,
	TSliderThumbCollisionBehavior,
	TSliderSize,
	TSliderTone,
	TSliderValue,
	TSliderVariant,
} from './slider/slider'
export { Switch } from './switch/switch'
export type {
	ISwitchDescriptionProps,
	ISwitchFieldProps,
	ISwitchLabelProps,
	ISwitchProps,
	ISwitchRootProps,
	ISwitchThumbProps,
	TSwitchLabelPosition,
} from './switch/switch'
export { SwiperCarousel } from './swiper-carousel/swiper-carousel'
export type {
	ISwiperCarouselProps,
	ISwiperCarouselRootProps,
} from './swiper-carousel/swiper-carousel'
export { Tabs } from './tabs/tabs'
export type {
	IDisplayTabItem,
	ITabItem,
	ITabsIndicatorProps,
	ITabsListContainerProps,
	ITabsListProps,
	ITabsPanelProps,
	ITabsProps,
	ITabsRootProps,
	ITabsSeparatorProps,
	ITabsTabProps,
	TTabActionColor,
	TTabsSize,
	TTabsVariant,
} from './tabs/tabs'
export { Table } from './table/table'
export type {
	ITableBodyProps,
	ITableCellProps,
	ITableElementProps,
	ITableEmptyProps,
	ITableHeadProps,
	ITableHeaderCellContentProps,
	ITableHeaderCellProps,
	ITableHeaderRowProps,
	ITableLoadingProps,
	ITableRootProps,
	ITableRowProps,
	ITableScrollContainerProps,
	ITableVariant,
} from './table/table'
export { TextField } from './text-field/text-field'
export type {
	ITextFieldErrorProps,
	ITextFieldInputProps,
	ITextFieldLabelProps,
	ITextFieldRootProps,
	ITextFieldSize,
} from './text-field/text-field'
export { Radio, RadioGroup } from './radio-group/radio-group'
export type {
	IRadioControlProps,
	IRadioGroupProps,
	IRadioIndicatorProps,
	IRadioProps,
	IRadioSlotProps,
	TRadioGroupOrientation,
	TRadioSize,
} from './radio-group/radio-group'
export { Pagination } from './pagination/pagination'
export type {
	IPaginationEllipsisProps,
	IPaginationItemProps,
	IPaginationLinkProps,
	IPaginationRootProps,
	IPaginationSlotProps,
	IPaginationStepProps,
	TPaginationSize,
} from './pagination/pagination'
export { getPaginationVisiblePages } from './pagination/get-pagination-visible-pages'
export type {
	IGetPaginationVisiblePagesOptions,
	TPaginationPageSlot,
} from './pagination/get-pagination-visible-pages'
