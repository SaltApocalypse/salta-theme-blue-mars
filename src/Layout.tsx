import { useId, type ReactNode, type ComponentProps } from 'react'
import { Tooltip } from './Button'
import s from './layout.module.css'

export function Toolbar({ className, ...props }: ComponentProps<'nav'>) {
  return <nav {...props} className={[s.bar, className].filter(Boolean).join(' ')} />
}
export function ActionRow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <section className={s.actionRow} aria-label={label}>
      {children}
    </section>
  )
}
export function InfoCard({
  children,
  color,
  label,
}: {
  children: ReactNode
  color?: string
  label?: string
}) {
  return (
    <div className={s.tileCard} role="status" aria-label={label} style={{ borderLeftColor: color }}>
      {children}
    </div>
  )
}
export type LegendItem = { name: string; icon: ReactNode; color?: string; text: ReactNode }
export function Legend({
  label,
  items,
  columns = 4,
}: {
  label: string
  items: readonly LegendItem[]
  columns?: number
}) {
  const id = useId()
  return (
    <div
      className={s.guide}
      role="group"
      aria-label={label}
      style={{ gridTemplateColumns: 'repeat(' + columns + ',minmax(0,1fr))' }}
    >
      {items.map(({ name, icon, color, text }, i) => (
        <span key={name} tabIndex={0} aria-describedby={id + i}>
          {icon}
          {name}
          <Tooltip id={id + i}>
            <b style={{ color }}>{name}</b>
            {text}
          </Tooltip>
        </span>
      ))}
    </div>
  )
}
