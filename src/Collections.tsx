import { useState, useRef, type ReactNode, type PointerEvent } from 'react'
import { Check, ChevronRight } from 'lucide-react'
import { Button, type ButtonProps } from './Button'
import type { Tone } from './tokens'
import s from './collections.module.css'

export function ShortcutGrid<K extends string>({
  layout,
  cols,
  rows,
  items,
  onMove,
  onOpen,
  allowed = () => true,
  className,
}: {
  layout: Record<K, number>
  cols: number
  rows: number
  items: readonly { id: K; icon: ReactNode; label: string }[]
  onMove: (layout: Record<K, number>) => void
  onOpen: (id: K) => void
  allowed?: (slot: number) => boolean
  className?: string
}) {
  const board = useRef<HTMLDivElement>(null)
  const start = useRef<{ x: number; y: number; moved: boolean } | undefined>(undefined)
  const [drag, set] = useState<{ id: K; target: number; dx: number; dy: number }>()
  const point = (e: PointerEvent) => {
    const rect = board.current!.getBoundingClientRect()
    const x = Math.floor(((e.clientX - rect.left) * cols) / rect.width),
      y = Math.floor(((e.clientY - rect.top) * rows) / rect.height)
    return x < 0 || x >= cols || y < 0 || y >= rows ? -1 : y * cols + x
  }
  const grid = (n: number) => ({ gridColumn: (n % cols) + 1, gridRow: Math.floor(n / cols) + 1 })
  return (
    <div
      className={[s.grid, className].filter(Boolean).join(' ')}
      style={{
        gridTemplateColumns: 'repeat(' + cols + ',minmax(0,1fr))',
        gridTemplateRows: 'repeat(' + rows + ',minmax(0,1fr))',
      }}
      ref={board}
      data-dragging={!!drag}
    >
      {drag &&
        Array.from(
          { length: cols * rows },
          (_, i) =>
            allowed(i) && (
              <div className={s.cell} key={i} style={grid(i)} data-target={drag.target === i} />
            ),
        )}
      {items.map(({ id, icon, label }) => {
        const moving = drag?.id === id
        return (
          <Button
            key={id}
            data-id={id}
            data-slot={layout[id]}
            className={s.shortcut}
            style={{
              ...grid(layout[id]),
              transform: moving ? 'translate(' + drag.dx + 'px,' + drag.dy + 'px)' : undefined,
              zIndex: moving ? 2 : 1,
            }}
            onPointerDown={(e) => {
              if (e.button !== 0) return
              start.current = { x: e.clientX, y: e.clientY, moved: false }
              e.currentTarget.setPointerCapture(e.pointerId)
            }}
            onPointerMove={(e) => {
              if (!e.currentTarget.hasPointerCapture(e.pointerId) || !start.current) return
              const dx = e.clientX - start.current.x,
                dy = e.clientY - start.current.y
              if (!start.current.moved && Math.hypot(dx, dy) < 6) return
              start.current.moved = true
              set({ id, target: point(e), dx, dy })
            }}
            onPointerCancel={() => {
              start.current = undefined
              set(undefined)
            }}
            onPointerUp={(e) => {
              if (!start.current?.moved) return
              set(undefined)
              const target = point(e)
              if (target < 0 || !allowed(target) || Object.values(layout).includes(target)) return
              onMove({ ...layout, [id]: target })
            }}
            onClick={(e) => {
              if (!e.detail || !start.current?.moved) {
                onOpen(id)
              }
            }}
          >
            {icon}
            {label}
          </Button>
        )
      })}
    </div>
  )
}

export function StatusIcon({
  label,
  tone,
  children,
}: {
  label: string
  tone: Tone
  children: ReactNode
}) {
  return (
    <span role="img" aria-label={label} title={label} className={s.status} data-state={tone}>
      {children}
    </span>
  )
}
export function SelectionCard({
  selected,
  children,
  className,
  ...props
}: Omit<ButtonProps, 'aria-pressed'> & { selected: boolean }) {
  return (
    <Button
      {...props}
      aria-pressed={selected}
      className={[s.selection, className].filter(Boolean).join(' ')}
    >
      {children}
      <span className={s.indicator} aria-hidden="true">
        <span>
          <Check size={16} strokeWidth={2.5} />
        </span>
      </span>
    </Button>
  )
}

export function ExpandableCard({
  image,
  title,
  description,
  extra,
  expanded,
  onToggle,
  children,
}: {
  image: ReactNode
  title: ReactNode
  description: ReactNode
  extra?: ReactNode
  expanded: boolean
  onToggle: () => void
  children: ReactNode
}) {
  return (
    <div className={s.row}>
      <div className={s.summary}>
        <Button className={s.card} aria-expanded={expanded} onClick={onToggle}>
          {image}
          <span>
            <b>{title}</b>
            <small>{description}</small>
          </span>
          <ChevronRight size={18} />
        </Button>
        {extra}
      </div>
      {expanded && children}
    </div>
  )
}

export type Segment = { title?: string; color?: string }
export function Timeline({
  start,
  end,
  value,
  segments,
}: {
  start: ReactNode
  end: ReactNode
  value: number
  segments: readonly Segment[]
}) {
  return (
    <header className={s.timeline}>
      {start}
      <div>
        {segments.map(({ title, color }, i) => (
          <span
            key={i}
            title={title}
            style={{ background: color ?? (i < value ? 'var(--progress)' : '#233945') }}
          />
        ))}
      </div>
      {end}
    </header>
  )
}
