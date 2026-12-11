# Consistência de API

Auditoria somente de leitura. “—” indica que a prop não foi declarada na camada própria do DS; atributos nativos podem ser herdados. Nenhum nome ou assinatura foi alterado.

## Divergências e aliases compatíveis propostos

- Button usa `variant`; AlertBox usa `state`; FeedbackAlert usa `type`. Propor aliases opcionais só após definir um vocabulário comum, preservando todos os valores atuais.
- Tabs usa opções com `id`; Select/Segmented usam `value`. Propor conversores de dados, sem renomear a API atual.
- Pagination usa `page/onPageChange` e é controlado; NumberButton/Slider usam `value/defaultValue/onChange`. Propor aliases `value/onChange` na Pagination, sem remover a forma atual.
- Checkbox/Radio/Toggle usam `checked/defaultChecked` e eventos nativos; Select/Segmented retornam strings; Slider retorna número; Calendar retorna Date ou intervalo. Não unificar esses callbacks sem um adaptador tipado.
- Modal usa montagem condicional e `onClose`; Tooltip e menus expõem `open`. Documentar essa diferença; um futuro alias `open` precisa preservar o uso por montagem.
- Calendar não tem `defaultValue` para seleção simples e aceita valor Date ou intervalo conforme `mode`. Documentar controle da seleção.
- Nem todos os componentes têm disabled ou permitem aria-label diretamente (Select expõe label, sem aria-label próprio). Propor encaminhamento compatível em etapa autorizada.

## Inventário de assinaturas

| Componente | size | variant | disabled | onChange | value | defaultValue | aria-label |
| --- | --- | --- | --- | --- | --- | --- | --- |
| ActionIcon | `ButtonSize \| undefined` | `ButtonVariant \| undefined` | — | — | — | — | `string` |
| AreaIcon | `AreaIconSize \| undefined` | — | — | — | — | — | — |
| Avatar | `AvatarSize \| undefined` | — | — | — | — | — | — |
| AvatarGroup | `"md" \| "sm" \| "xs" \| undefined` | — | — | — | — | — | — |
| Badge | — | `BadgeVariant \| undefined` | — | — | — | — | — |
| Breadcrumbs | `"md" \| "sm" \| undefined` | — | — | — | — | — | — |
| Button | `ButtonSize \| undefined` | `ButtonVariant \| undefined` | — | — | — | — | — |
| Calendar | — | — | — | `((date: Date) => void) \| ((range: DateRange) => void) \| undefined` | `Date \| DateRange \| null \| undefined` | — | — |
| CalendarDay | — | — | `boolean \| undefined` | — | — | — | — |
| ChatBubble | — | `ChatBubbleVariant \| undefined` | — | — | — | — | — |
| ChatInput | — | — | — | `((v: string) => void) \| undefined` | `string \| undefined` | `string \| undefined` | — |
| ChatMenuOption | — | — | `boolean \| undefined` | — | — | — | — |
| CircularProgress | `number \| undefined` | — | — | — | `number` | — | — |
| Cropper | — | — | — | `((v: CropperValue) => void) \| undefined` | `CropperValue \| undefined` | `CropperValue \| undefined` | — |
| DatePicker | `"lg" \| "md" \| "sm" \| "xs" \| undefined` | — | `boolean \| undefined` | `((date: Date \| null) => void) \| undefined` | `Date \| null \| undefined` | `Date \| null \| undefined` | — |
| HeaderProfile | — | — | — | — | `string` | — | — |
| HolographicGradients | `"desktop" \| "notebook" \| "tablet" \| "mobile" \| "mobile-360" \| undefined` | — | — | — | — | — | — |
| Icon | `number \| undefined` | — | — | — | — | — | — |
| IconButton | — | — | — | — | — | — | `string` |
| Logo | `LogoSize \| undefined` | — | — | — | — | — | — |
| MetricCard | — | — | — | — | `ReactNode` | — | — |
| NumberButton | `"lg" \| "md" \| "sm" \| "xs" \| undefined` | — | `boolean \| undefined` | `((value: number) => void) \| undefined` | `number \| undefined` | `number \| undefined` | — |
| PasswordInput | `"lg" \| "md" \| "sm" \| "xs" \| undefined` | — | — | — | — | — | — |
| PieChart | — | `"pie" \| "donut" \| "half" \| undefined` | — | — | — | — | — |
| ProgressBar | — | — | — | — | `number` | — | `string \| undefined` |
| RemoveButton | — | — | — | — | — | — | `string \| undefined` |
| RichTextEditor | — | — | — | `((html: string) => void) \| undefined` | — | `string \| undefined` | — |
| Search | `"lg" \| "md" \| "sm" \| "xs" \| undefined` | — | — | — | — | — | — |
| Segmented | — | — | — | `((value: string) => void) \| undefined` | `string \| undefined` | `string \| undefined` | — |
| Select | `"lg" \| "md" \| "sm" \| "xs" \| undefined` | — | `boolean \| undefined` | `((value: string) => void) \| undefined` | `string \| undefined` | `string \| undefined` | — |
| Slider | — | — | `boolean \| undefined` | `((value: number) => void) \| undefined` | `number \| undefined` | `number \| undefined` | `string \| undefined` |
| SliderDots | — | — | — | `((index: number) => void) \| undefined` | — | — | — |
| Snackbar | `"desktop" \| "mobile" \| undefined` | — | — | — | — | — | — |
| TableDropdown | — | — | — | — | — | — | `string \| undefined` |
| TableRow | — | `"default" \| "secondary" \| undefined` | — | — | — | — | — |
| Tabs | — | — | — | `((id: string) => void) \| undefined` | `string \| undefined` | `string \| undefined` | — |
| Tag | — | `TagVariant \| undefined` | — | — | — | — | — |
| TextInput | `"lg" \| "md" \| "sm" \| "xs" \| undefined` | — | — | — | — | — | — |
| TimePicker | `"lg" \| "md" \| "sm" \| "xs" \| undefined` | — | `boolean \| undefined` | `((value: string) => void) \| undefined` | `string \| undefined` | `string \| undefined` | — |
| Toggle | `"lg" \| "xs" \| undefined` | — | — | — | — | — | — |
| UploadFile | — | — | `boolean \| undefined` | — | — | — | — |
| Widget | `WidgetSize \| undefined` | — | — | — | — | — | — |
