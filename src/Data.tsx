import { useId, useState, type ReactNode, type ComponentProps } from 'react'
import type { LucideIcon } from 'lucide-react'
import { Button, Tooltip, type ButtonProps } from './Button'
import type { Tone } from './tokens'
import s from './data.module.css'
import forms from './forms.module.css'

export function SectionLabel({ children }: { children: ReactNode }) {
  return <h3 className={s.sectionLabel}>{children}</h3>
}
export function Kbd({ className, ...props }: ComponentProps<'kbd'>) {
  return <kbd {...props} className={[s.kbd, className].filter(Boolean).join(' ')} />
}
export function Progress(props: ComponentProps<'progress'>) {
  return <progress {...props} className={[forms.progress, props.className].filter(Boolean).join(' ')} />
}
export function LoadingBar() {
  return (
    <div className={s.loading} aria-hidden>
      <i />
    </div>
  )
}
export function Badge({ tone, children }: { tone: Tone; children: ReactNode }) {
  return (
    <span className={s.badge} data-tone={tone}>
      {children}
    </span>
  )
}
export function Alert({ children }: { children: ReactNode }) {
  return <div role="alert">{children}</div>
}
export function Toast({ tone, children }: { tone: Tone; children: ReactNode }) {
  return (
    <b role="status" className={s.toast} data-tone={tone}>
      {children}
    </b>
  )
}
export function Facts({ className, ...props }: ComponentProps<'dl'>) {
  return <dl {...props} className={[s.facts, className].filter(Boolean).join(' ')} />
}
export function Disclosure({
  summary,
  children,
  ...props
}: Omit<ComponentProps<'details'>, 'summary'> & { summary: ReactNode }) {
  return (
    <details {...props}>
      <summary>{summary}</summary>
      {children}
    </details>
  )
}
export function Choice({ className, ...props }: ButtonProps) {
  return <Button {...props} className={[s.choice, className].filter(Boolean).join(' ')} />
}
export function CellGrid({
  columns,
  rows,
  style,
  ...props
}: ComponentProps<'div'> & { columns: number; rows: number }) {
  return (
    <div
      {...props}
      className={[s.grid, props.className].filter(Boolean).join(' ')}
      style={{
        gridTemplateColumns: 'repeat(' + columns + ', minmax(0,1fr))',
        gridTemplateRows: 'repeat(' + rows + ', minmax(0,1fr))',
        ...style,
      }}
    />
  )
}
export function FallbackImage({
  children,
  src,
  ...props
}: Omit<ComponentProps<'img'>, 'onError'> & { children?: ReactNode }) {
  const [failed, setFailed] = useState<string>()
  if (!src || src === failed) return children ?? null
  return (
    <img
      alt=""
      draggable={false}
      loading="lazy"
      referrerPolicy="no-referrer"
      {...props}
      src={src}
      onError={() => setFailed(src)}
    />
  )
}
export function IconMeter({
  value,
  max,
  label,
  icon: Icon,
}: {
  value: number
  max: number
  label: string
  icon: LucideIcon
}) {
  return (
    <span
      className={s.meter}
      role="meter"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={value}
    >
      {Array.from({ length: max }, (_, i) => {
        const filled = Math.min(1, Math.max(0, value - i))
        return (
          <span key={i} data-filled={filled} aria-hidden>
            <Icon size={17} />
            <Icon
              size={17}
              fill="currentColor"
              style={{ clipPath: 'inset(' + (1 - filled) * 100 + '% 0 0)' }}
            />
          </span>
        )
      })}
    </span>
  )
}
export type LogEntry = { id: string | number; stamp: ReactNode; text: ReactNode; tone?: Tone }
export function LogList({
  entries,
  reveal,
}: {
  entries: readonly LogEntry[]
  reveal?: 'paused' | 'running'
}) {
  return (
    <div className={s.logs} data-reveal={reveal}>
      {entries.map(({ id, stamp, text, tone = 'progress' }, index) => (
        <div
          key={id}
          style={
            reveal
              ? {
                  animationDelay: 220 + index * Math.min(90, 1600 / entries.length) + 'ms',
                  animationPlayState: reveal,
                }
              : undefined
          }
        >
          <small>{stamp}</small>
          <p data-tone={tone}>{text}</p>
        </div>
      ))}
    </div>
  )
}
function placeTip(target: HTMLElement) {
  const tip = target.querySelector<HTMLElement>('[role="tooltip"]')
  if (!tip) return
  const bounds = target.closest('[data-tip-scroll]')?.getBoundingClientRect()
  const anchor = target.getBoundingClientRect()
  const below = (bounds?.bottom ?? innerHeight) - anchor.bottom
  target.toggleAttribute(
    'data-above',
    below < tip.offsetHeight + 8 && anchor.top - (bounds?.top ?? 0) > below,
  )
}
export function HintGroup({ children }: { children: ReactNode }) {
  return <div className={s.skills}>{children}</div>
}
export function Hint({ label, children, ...rest }: ComponentProps<'span'> & { label: ReactNode }) {
  const id = useId()
  return (
    <span
      {...rest}
      className={s.skill}
      tabIndex={0}
      aria-describedby={id}
      onPointerEnter={(e) => placeTip(e.currentTarget)}
      onFocus={(e) => placeTip(e.currentTarget)}
    >
      {label}
      <Tooltip id={id}>{children}</Tooltip>
    </span>
  )
}
