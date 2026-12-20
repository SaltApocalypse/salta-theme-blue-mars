import { useEffect, useRef, useState, type ReactNode, type ComponentProps } from 'react'
import { ChevronDown, Check, X, Pencil, Copy } from 'lucide-react'
import { Button } from './Button'
import s from './forms.module.css'

export function Input(props: ComponentProps<'input'>) {
  return <input {...props} />
}
export function Select(props: ComponentProps<'select'>) {
  return <select {...props} />
}
export function FileButton({ children, ...props }: Omit<ComponentProps<'input'>, 'type'>) {
  return (
    <label data-file="" aria-disabled={props.disabled}>
      {children}
      <Input {...props} type="file" />
    </label>
  )
}
export function Field({ label, children }: { label: ReactNode; children: ReactNode }) {
  return (
    <div className={s.row}>
      {label}
      {children}
    </div>
  )
}
export type DropdownItem = { label: string; action?: () => void; selected?: boolean }
export function Dropdown({
  label,
  items,
  value,
}: {
  label: string
  value?: string
  items: readonly DropdownItem[]
}) {
  const [expanded, set] = useState(false)
  const box = useRef<HTMLDivElement>(null)
  const button = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    if (!expanded) return
    const outside = (e: Event) => {
      if (!box.current?.contains(e.target as Node)) set(false)
    }
    document.addEventListener('pointerdown', outside)
    document.addEventListener('focusin', outside)
    return () => {
      document.removeEventListener('pointerdown', outside)
      document.removeEventListener('focusin', outside)
    }
  }, [expanded])
  return (
    <div
      className={s.drop}
      ref={box}
      onKeyDown={(e) => {
        if (e.key === 'Escape' && expanded) {
          e.stopPropagation()
          e.preventDefault()
          set(false)
          button.current?.focus()
        }
        if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
          e.preventDefault()
          set(true)
          const target = e.target
          requestAnimationFrame(() => {
            const all = Array.from(
              box.current?.querySelectorAll<HTMLButtonElement>('div>button:not(:disabled)') ?? [],
            ).filter((b) => b !== button.current)
            const index = all.indexOf(target as HTMLButtonElement)
            const forward = e.key === 'ArrowDown'
            if (!all.length) return
            const next =
              index === -1
                ? forward
                  ? 0
                  : all.length - 1
                : (index + (forward ? 1 : -1) + all.length) % all.length
            all[next].focus()
          })
        }
      }}
    >
      <Button ref={button} aria-label={label} aria-expanded={expanded} onClick={() => set(!expanded)}>
        {value ?? label}
        <ChevronDown size={14} />
      </Button>
      {expanded && (
        <div className={s.popup}>
          {items.map((item) => (
            <Button
              key={item.label}
              disabled={!item.action}
              data-selected={item.selected}
              onClick={() => {
                set(false)
                button.current?.focus()
                item.action?.()
              }}
            >
              {item.label}
              {item.selected && <Check size={14} />}
            </Button>
          ))}
        </div>
      )}
    </div>
  )
}

export function InlineEdit({
  label,
  value: name,
  save,
  compact = false,
  maxLength,
  resetKey,
}: {
  label: string
  value: string
  save: (value: string) => void
  compact?: boolean
  maxLength?: number
  resetKey?: string | boolean
}) {
  const [draft, edit] = useState<string>()
  const trigger = useRef<HTMLButtonElement>(null)
  // Discard stale edits if the other control saved a new value or the context changed.
  useEffect(() => edit(undefined), [name, resetKey])
  const value = draft ?? name
  const changed = value !== name
  function close() {
    edit(undefined)
    if (compact) requestAnimationFrame(() => trigger.current?.focus({ preventScroll: true }))
  }
  function apply() {
    if (!value.trim()) return
    if (value.trim() !== name) save(value.trim())
    close()
  }
  if (compact && draft === undefined)
    return (
      <span className={s.inlineEdit} data-compact={compact || undefined}>
        <strong title={name}>{name}</strong>
        <Button
          ref={trigger}
          aria-label={'Edit ' + label.toLowerCase()}
          title={'Edit ' + label.toLowerCase()}
          onClick={() => edit(name)}
        >
          <Pencil />
        </Button>
      </span>
    )
  return (
    <span className={s.inlineEdit} data-compact={compact || undefined}>
      <Input
        aria-label={label}
        autoFocus={compact}
        onFocus={compact ? (e) => e.currentTarget.select() : undefined}
        maxLength={maxLength}
        value={value}
        onChange={(e) => edit(e.target.value)}
        onKeyDown={(e) => {
          if (e.nativeEvent.isComposing) return
          if (e.key === 'Enter') apply()
          if (e.key === 'Escape' && (compact || changed)) {
            e.stopPropagation()
            e.preventDefault()
            close()
          }
        }}
      />
      <Button
        aria-label={'Confirm ' + label.toLowerCase()}
        disabled={!value.trim() || !changed}
        onClick={apply}
      >
        <Check />
      </Button>
      <Button
        aria-label={'Cancel ' + label.toLowerCase()}
        disabled={!compact && !changed}
        onClick={close}
      >
        <X />
      </Button>
    </span>
  )
}

export function Switch({
  label,
  on,
  set,
  disabled = false,
  labels = ['Off', 'On'],
}: {
  label: string
  on: boolean
  set: (v: boolean) => void
  disabled?: boolean
  labels?: [string, string]
}) {
  return (
    <label className={s.row}>
      {label}
      <span>
        {labels[Number(on)]}
        <Input
          type="checkbox"
          aria-label={label}
          checked={on}
          disabled={disabled}
          onChange={(e) => set(e.target.checked)}
        />
      </span>
    </label>
  )
}
export function Slider({
  label,
  value,
  min = 0,
  max = 100,
  step = 10,
  disabled,
  set,
}: {
  label: string
  min?: number
  max?: number
  step?: number
  disabled?: boolean
  value: number
  set: (v: number) => void
}) {
  return (
    <label className={s.row}>
      {label}
      <span>
        <Input
          type="range"
          aria-label={label}
          disabled={disabled}
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => set(+e.target.value)}
          style={{ backgroundSize: ((value - min) / Math.max(1, max - min)) * 100 + '% 100%' }}
        />
        <output>{value}</output>
      </span>
    </label>
  )
}

export function CopyField({
  value,
  label,
  copyLabel = 'Copy',
}: {
  value: string
  label: string
  copyLabel?: string
}) {
  const [ok, set] = useState(false)
  useEffect(() => set(false), [value])
  return (
    <div className={s.copy}>
      <Input aria-label={label} readOnly value={value} onFocus={(e) => e.target.select()} />
      <Button
        aria-label={copyLabel}
        onClick={async (e) => {
          const input = e.currentTarget.previousElementSibling as HTMLInputElement
          input.select()
          try {
            await navigator.clipboard.writeText(value)
            set(true)
          } catch {
            input.focus()
          }
        }}
      >
        {ok ? <Check size={16} /> : <Copy size={16} />}
      </Button>
    </div>
  )
}
