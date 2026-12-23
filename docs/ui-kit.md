# UI-kit frontend-core — как использовать компоненты (кнопки, переключатели, модалки)

Гайд для разработчиков и агентов: как правильно юзать компоненты UI-kit `@timmi0-o/frontend-core/ui-kit` в приложениях My Master (my-master-next-app, my-master-admin-panel). Всё ниже сверено с `src/ui` и `src/kits/ui-kit/index.ts`.

## Подключение и темы

Все компоненты импортируются только из публичного entry `@timmi0-o/frontend-core/ui-kit` (глубокие импорты `src/ui/...` и `dist/...` запрещены, см. `.cursor/rules/public-api.mdc`).

```tsx
import { uiKit, Button, Card, Modal, Switch, Input, toast } from '@timmi0-o/frontend-core/ui-kit'

;<body data-ui-kit={uiKit}>{children}</body>
```

Компоненты идут без CSS — внешний вид задаёт кит, который подключает приложение:

```css
@import '@timmi0-o/frontend-core/ui-kit/social/styles.css'; /* социальное приложение */
@import '@timmi0-o/frontend-core/ui-kit/admin/styles.css';  /* админка */
```

- `data-ui-kit` на корне обязателен, иначе стили кита не применятся.
- У большинства слотов есть `variant?: 'default' | 'unstyled'` (`TSlotVariant`): `default` — стили кита (`className` точечно перекрывает), `unstyled` — снять chrome слота полностью.
- Прикладной UI (ConfirmationModal, доменные формы) живёт в приложении, не в либе.

## Кнопки (Button)

Как правильно использовать кнопки в проекте: только `Button` из UI-kit, не нативный `<button>` со своими стилями.

Пропсы (`IButtonProps`, плюс нативные атрибуты button, кроме `disabled`):

| Проп | Значения | По умолчанию |
|------|----------|--------------|
| `variant` (`IButtonVariant`) | `primary`, `secondary`, `tertiary`, `outline`, `ghost`, `light`, `danger`, `soft-danger`, `unstyled` | `primary` |
| `size` (`IButtonSize`) | `xxs`, `xs`, `sm`, `md`, `lg`, `xl` | `md` |
| `isDisabled` | блокирует кнопку (вместо нативного `disabled`) | `false` |
| `isPending` | спиннер вместо children, клик блокируется | `false` |
| `isIconOnly` | квадратная кнопка-иконка, нужен `aria-label` | `false` |
| `fullWidth` | на всю ширину | `false` |
| `render` | отрисовать как другой элемент (например, ссылку) | — |

`type` по умолчанию `button` — для отправки формы явно ставь `type="submit"`.

```tsx
<Button variant="primary" onClick={handleSave}>Сохранить</Button>
<Button type="submit" isPending={isSubmitting} fullWidth>Войти</Button>
<Button variant="ghost" size="sm" isIconOnly aria-label="Закрыть"><XIcon /></Button>
<Button variant="danger" onClick={handleDelete}>Удалить</Button>
<Button render={<Link href="/orders" />}>Мои заказы</Button>
```

Выбор варианта: `primary` — главное действие экрана (одно), `secondary`/`outline`/`light` — второстепенные, `ghost` — «Отмена», «Назад», иконки, `danger`/`soft-danger` — разрушающие действия, `unstyled` — своя вёрстка через `className` (хедер, иконки). Группа кнопок — `ButtonGroup` (`IButtonGroupProps`, `TButtonGroupVariant`).

## Переключатели (Switch)

Тумблер контролируемый: `isChecked` + `onCheckedChange(isChecked)`. Обязателен либо `label`, либо `ariaLabel`.

```tsx
<Switch label="Уведомления" isChecked={isEnabled} onCheckedChange={setIsEnabled} />
<Switch ariaLabel="Включить фильтр" isChecked={isOn} onCheckedChange={setIsOn} />
```

Своя вёрстка и описание — слоты `Switch.Field`, `Switch.Root`, `Switch.Thumb`, `Switch.Label`, `Switch.Description` (`Label` только внутри `Field`; `labelPosition: 'start' | 'end'`). Блокировка — `isDisabled`.

## Модалки / диалоги

`Modal` — контролируемый диалог: `open`, `onOpenChange`, опц. `title`, `animation: 'default' | 'bottom-sheet'`. Слоты: `Header`, `Title`, `Description`, `Body`, `Footer`, `Close`, `CloseButton`.

```tsx
<Modal open={isOpen} onOpenChange={setIsOpen} title="Подтверждение">
  <Modal.Header>
    <Modal.Title>Отменить заказ?</Modal.Title>
    <Modal.Description>Бронь снимется.</Modal.Description>
    <Modal.CloseButton />
  </Modal.Header>
  <Modal.Body>…</Modal.Body>
  <Modal.Footer>
    <Button variant="ghost" onClick={() => setIsOpen(false)}>Назад</Button>
    <Button variant="danger" isPending={isCancelling} onClick={handleCancel}>Отменить</Button>
  </Modal.Footer>
</Modal>
```

`AdaptiveDialog` (+ `useAdaptiveDialog`) — диалог, который адаптируется под экран (`TAdaptiveDialogMode`); слоты `Trigger`, `Content`, `Header`, `Title`, `Description`, `Body`, `Footer`, `Close`, `CloseButton`. Также есть `Drawer` и `BottomSheet`.

## Карточки (Card)

`Card` со слотами `Card.Header`, `Card.Title`, `Card.Description`, `Card.Content`, `Card.Footer`. `isClickable` + `onClick` дают role=button, фокус и Enter/Space.

```tsx
<Card isClickable onClick={openOrder}>
  <Card.Header><Card.Title>Заказ #42</Card.Title></Card.Header>
  <Card.Content>…</Card.Content>
  <Card.Footer><Button size="sm">Открыть</Button></Card.Footer>
</Card>
```

## Поля ввода (Input)

`Input`: пропсы native input + `size: 'xs' | 'sm' | 'md' | 'lg'`, `invalid`, `isDisabled`, `isClearable`, `onClear`, `variant: 'default' | 'unstyled' | 'light' | 'secondary'`. Иконка внутри — `Input.Root` + `Input.Field`.

```tsx
<Input placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} invalid={!!error} />
<Input.Root><SearchIcon /><Input.Field placeholder="Поиск" /></Input.Root>
```

Ещё есть `TextField`, `Textarea`, `InputGroup`, `InputOTP`, `Select`/`AdaptiveSelect`, `AutoComplete`, `Checkbox`, `DatePicker`, `TimePicker`. Уведомления — `<Toaster />` один раз в layout и `toast(...)`.

## Карусель / слайдер слайдов (SwiperCarousel)

Горизонтальная лента карточек, фото, тарифов/планов и т.п. — только `SwiperCarousel` из UI-kit (обёртка над Swiper), не свой overflow-scroll и не прямой импорт `swiper/react`. CSS Swiper (`swiper/css`, `free-mode`) подключается внутри компонента.

Пропсы (`ISwiperCarouselProps`): все опции `SwiperProps` (`slidesPerView`, `spaceBetween`, `breakpoints`, `freeMode` — модуль `FreeMode` добавится сам, `onSlideChange`, `onSwiper`…) плюс:

- `showNavigation` (по умолчанию `true`) — стрелки «назад/вперёд»; скрываются сами на краях и когда всё влезает (`watchOverflow`).
- `previousLabel` / `nextLabel` (aria-label, дефолт «Предыдущий слайд» / «Следующий слайд»), `previousIcon` / `nextIcon`.
- `className` (корень), `swiperClassName`, `slideClassName`, `navigationButtonClassName`, `variant`.

Каждый прямой ребёнок автоматически становится слайдом (оборачивать в `SwiperSlide` не нужно, `key` берётся с ребёнка). Слоты: `carousel`, `carousel-slide`, `carousel-previous`, `carousel-next`.

```tsx
<SwiperCarousel slidesPerView="auto" spaceBetween={12} freeMode>
  {plans.map((plan) => (
    <Card key={plan.id}>…</Card>
  ))}
</SwiperCarousel>

<SwiperCarousel slidesPerView={1} breakpoints={{ 768: { slidesPerView: 3 } }} showNavigation={false}>
  {photos.map((photo) => <img key={photo.id} src={photo.src} alt="" />)}
</SwiperCarousel>
```

- Фото с полноэкранным просмотром — `PhotoGallery` (`PhotoGallery.Grid` превью + оверлей через `open` / `onOpenChange`).
- Выбор числа/диапазона ползунком (цена, радиус) — это `Slider` (не карусель): `value` / `defaultValue` / `onValueChange` (`number | number[]`), `size: 'sm' | 'md' | 'lg'`, `orientation`, слоты `Slider.Header`, `Slider.Label`, `Slider.Value`, `Slider.Control`, `Slider.Track`, `Slider.Indicator`.

## Прочие компоненты UI-kit

Не расписаны выше, но есть в `@timmi0-o/frontend-core/ui-kit` — сначала ищи готовый компонент, потом пиши свой: `Accordion`, `AlertBanner`, `Avatar`, `Badge`, `Chip`, `Breadcrumbs`, `ButtonGroup`, `Tabs`, `Table`, `Popover`, `Tooltip`, `DropdownMenu`/`AdaptiveDropdownMenu`, `ContextMenu`, `AdaptiveAutocomplete`, `Calendar`, `DateTimePicker`, `RangeDatePicker`, `Label`, `Separator`, `Skeleton`, `Spinner`, `ScrollShadow`. Точные пропсы — в `src/ui/<component>/<component>.tsx`.

## Недоступные действия (скрытие vs disabled)

Правило для кнопок, переключателей и пунктов меню:

- **Действие запрещено бизнес-правилами навсегда** (удалить или отключить системную сущность, системную роль/категорию) — контрол **не рендерим вообще**. Никаких `isDisabled`-кнопок «Удалить» у системных записей.
- **Действие временно недоступно** из-за меняющегося условия (идёт загрузка, форма невалидна, достигнут лимит, нет прав в текущем состоянии) — рендерим с `isDisabled` (или `isPending` при загрузке) **и объясняем причину** (`Tooltip`, подпись, `Switch.Description`).

```tsx
{!entity.isSystem && (
  <Button variant="danger" onClick={handleDelete}>Удалить</Button>
)}

<Button type="submit" isDisabled={!isValid} isPending={isSubmitting}>Сохранить</Button>
{!isValid && <p>Заполните обязательные поля</p>}
```

Подсказка через `Tooltip` — составной API: `<Tooltip><Tooltip.Trigger>…</Tooltip.Trigger><Tooltip.Content>Причина</Tooltip.Content></Tooltip>`.
