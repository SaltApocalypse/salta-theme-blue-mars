import { useId, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { ArrowLeft, ArrowRight, Check, Scan } from 'lucide-react'
import { Button } from './Button'
import s from './tour.module.css'

type Side = 'top' | 'bottom' | 'left' | 'right'
export type TourStep = {
  title: string
  description: ReactNode
  target?: () => Element | null
  placement?: Side
}
export type TourProps = {
  steps: readonly TourStep[]
  label?: string
  labels?: Partial<Record<'skip' | 'previous' | 'next' | 'finish', string>>
  onClose: (reason: 'skip' | 'finish') => void
}

const clamp = (n: number, min: number, max: number) => Math.max(min, Math.min(max, n))

function position(
  root: HTMLElement,
  card: HTMLElement,
  ring: HTMLElement,
  target: Element | null,
  preferred: Side,
) {
  const w = root.clientWidth,
    h = root.clientHeight
  const cw = card.offsetWidth,
    ch = card.offsetHeight
  const margin = 14,
    gap = 18,
    pad = 6
  const rect = target?.getBoundingClientRect()
  const visible =
    rect &&
    rect.width > 0 &&
    rect.height > 0 &&
    rect.right > 0 &&
    rect.bottom > 0 &&
    rect.left < w &&
    rect.top < h
  ring.hidden = !visible
  let x = (w - cw) / 2,
    y = (h - ch) / 2
  let side: Side | undefined
  if (visible) {
    const left = Math.max(2, rect.left - pad),
      right = Math.min(w - 2, rect.right + pad)
    const top = Math.max(2, rect.top - pad),
      bottom = Math.min(h - 2, rect.bottom + pad)
    Object.assign(ring.style, {
      left: left + 'px',
      top: top + 'px',
      width: right - left + 'px',
      height: bottom - top + 'px',
    })
    const cx = (left + right) / 2,
      cy = (top + bottom) / 2
    const available = { top: top - ch, bottom: h - bottom - ch, left: left - cw, right: w - right - cw }
    const sides: Side[] = ['bottom', 'top', 'right', 'left']
    side =
      available[preferred] >= margin + gap
        ? preferred
        : sides.sort((a, b) => available[b] - available[a])[0]
    if (available[side] < margin + gap) side = undefined
    if (side) {
      x = clamp(
        side === 'left' ? left - cw - gap : side === 'right' ? right + gap : cx - cw / 2,
        margin,
        w - cw - margin,
      )
      y = clamp(
        side === 'top' ? top - ch - gap : side === 'bottom' ? bottom + gap : cy - ch / 2,
        margin,
        h - ch - margin,
      )
      card.style.setProperty('--tip-x', clamp(cx - x, 22, cw - 22) + 'px')
      card.style.setProperty('--tip-y', clamp(cy - y, 22, ch - 22) + 'px')
    }
  }
  card.dataset.side = side ?? 'center'
  card.style.left = x + 'px'
  card.style.top = y + 'px'
}

// The native top layer keeps the underlying controls inert, including a parent modal.
export function Tour({ steps, label = 'Guided tour', labels, onClose }: TourProps) {
  const [index, setIndex] = useState(0)
  const root = useRef<HTMLDialogElement>(null)
  const ring = useRef<HTMLDivElement>(null)
  const card = useRef<HTMLDivElement>(null)
  const next = useRef<HTMLButtonElement>(null)
  const id = useId()
  const active = Math.min(index, steps.length - 1)
  const step = steps[active]
  const last = active === steps.length - 1
  const open = !!step
  useLayoutEffect(() => {
    const el = root.current
    if (!el) return
    el.showModal()
    next.current?.focus({ preventScroll: true })
    return () => el.close()
  }, [open])
  useLayoutEffect(() => {
    if (!step) return
    const el = root.current!,
      panel = card.current!,
      spot = ring.current!
    const target = step.target?.() ?? null
    target?.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'instant' })
    const update = () => position(el, panel, spot, target, step.placement ?? 'bottom')
    update()
    const observer = new ResizeObserver(update)
    for (const node of [el, panel, target]) if (node) observer.observe(node)
    window.addEventListener('scroll', update, true)
    window.addEventListener('resize', update)
    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', update, true)
      window.removeEventListener('resize', update)
    }
  }, [step])
  if (!step) return null
  const skip = () => onClose('skip')
  const advance = () => (last ? onClose('finish') : setIndex(active + 1))
  return (
    <dialog
      ref={root}
      className={s.tour}
      aria-label={label}
      aria-describedby={id}
      onCancel={(e) => {
        e.stopPropagation()
        e.preventDefault()
        skip()
      }}
      onKeyDown={(e) => {
        e.stopPropagation()
        if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
          e.preventDefault()
          if (e.key === 'ArrowLeft') setIndex(Math.max(0, active - 1))
          else if (!last) setIndex(active + 1)
        }
      }}
    >
      <div className={s.ring} ref={ring} aria-hidden data-tour-spotlight="" />
      <div className={s.card} ref={card} data-tour-card="">
        <div className={s.inner}>
          <div className={s.meta}>
            <Scan size={16} aria-hidden />
            {label}
            <span>
              {String(active + 1).padStart(2, '0')} / {String(steps.length).padStart(2, '0')}
            </span>
          </div>
          <div className={s.track} aria-hidden>
            {steps.map((_, i) => (
              <i key={i} data-lit={i <= active} />
            ))}
          </div>
          <div id={id} aria-live="polite" aria-atomic="true">
            <div key={active} className={s.content}>
              <strong>{step.title}</strong>
              <div>{step.description}</div>
            </div>
          </div>
          <div className={s.buttons}>
            <Button size="sm" variant="ghost" onClick={skip}>
              {labels?.skip ?? 'Skip'}
            </Button>
            <Button size="sm" disabled={!active} onClick={() => setIndex(active - 1)}>
              <ArrowLeft size={14} aria-hidden />
              {labels?.previous ?? 'Back'}
            </Button>
            <Button ref={next} size="sm" variant="primary" onClick={advance}>
              {last ? (labels?.finish ?? 'Finish') : (labels?.next ?? 'Next')}
              {last ? <Check size={14} aria-hidden /> : <ArrowRight size={14} aria-hidden />}
            </Button>
          </div>
        </div>
      </div>
    </dialog>
  )
}

// A non-modal step. The host advances it from the live control's own state.
export function TourHint({
  step,
  label = 'Guided action',
  progress,
}: {
  step: TourStep
  label?: string
  progress?: { current: number; total: number }
}) {
  const root = useRef<HTMLDivElement>(null)
  const card = useRef<HTMLDivElement>(null)
  const ring = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    const el = root.current!,
      panel = card.current!,
      spot = ring.current!
    const target = step.target?.()
    el.hidden = !target
    if (!target) return
    target.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'instant' })
    const update = () => position(el, panel, spot, target, step.placement ?? 'bottom')
    // A draggable window or a panned map can move a target without resizing it.
    let frame = 0
    let last: DOMRect | undefined
    const follow = () => {
      const rect = target.getBoundingClientRect()
      if (
        !last ||
        rect.x !== last.x ||
        rect.y !== last.y ||
        rect.width !== last.width ||
        rect.height !== last.height
      ) {
        last = rect
        update()
      }
      frame = requestAnimationFrame(follow)
    }
    follow()
    const observer = new ResizeObserver(update)
    observer.observe(el)
    observer.observe(panel)
    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
    }
  }, [step])
  return (
    <div ref={root} className={s.hint} role="status" aria-label={label} data-tour-hint="">
      <div className={s.ring} ref={ring} aria-hidden data-tour-spotlight="" />
      <div className={s.card} ref={card} data-tour-card="">
        <div className={s.inner}>
          <div className={s.meta}>
            <Scan size={16} aria-hidden />
            {label}
            {progress && (
              <span>
                {progress.current} / {progress.total}
              </span>
            )}
          </div>
          <div className={s.content} key={step.title}>
            <strong>{step.title}</strong>
            <div>{step.description}</div>
          </div>
        </div>
      </div>
    </div>
  )
}
