import {
  useId,
  useRef,
  useState,
  useEffect,
  useLayoutEffect,
  type ReactNode,
  type ComponentProps,
} from 'react'
import { X, Radio, ChevronUp, ChevronRight } from 'lucide-react'
import { Button } from './Button'
import s from './surfaces.module.css'
export function Modal({
  title,
  children,
  close,
  wide = false,
  clear = false,
}: {
  title: string
  children: ReactNode
  close?: () => void
  wide?: boolean
  clear?: boolean
}) {
  const ref = useRef<HTMLDialogElement>(null)
  useLayoutEffect(() => {
    const el = ref.current!
    el.showModal()
    return () => el.close()
  }, [])
  return (
    <dialog
      ref={ref}
      data-clear={clear}
      aria-label={title}
      className={wide ? s.wide : ''}
      onCancel={(e) => {
        e.preventDefault()
        close?.()
      }}
    >
      <header>
        <h2>{title}</h2>
        {close && (
          <Button aria-label="Close" onClick={close}>
            <X size={18} />
          </Button>
        )}
      </header>
      {children}
    </dialog>
  )
}
const windows: HTMLElement[] = []
function raise(node: HTMLElement) {
  const index = windows.indexOf(node)
  if (index >= 0) windows.splice(index, 1)
  windows.push(node)
  windows.forEach((el, i) => {
    el.style.zIndex = String(i + 10)
    el.dataset.front = String(el === node)
  })
}
export function focusWindow(title: string) {
  const node = windows.find((el) => !el.inert && el.getAttribute('aria-label')?.startsWith(title))
  if (node) {
    node.focus()
    raise(node)
  }
}
export function WindowFrame({
  title,
  close,
  children,
  back = false,
  wide = false,
  closeLabel = 'Close window',
}: {
  title: string
  close: () => void
  children: ReactNode
  back?: boolean
  wide?: boolean
  closeLabel?: string
}) {
  const box = useRef<HTMLElement>(null),
    drag = useRef<[number, number]>([0, 0])
  const latest = useRef(close)
  latest.current = close
  function clamp(x: number, y: number) {
    const node = box.current!
    node.style.left = Math.max(0, Math.min(x, innerWidth - node.offsetWidth)) + 'px'
    const top =
      node.closest('[data-blue-mars]')?.querySelector('[data-window-boundary]')?.getBoundingClientRect()
        .bottom ?? 0
    node.style.top = Math.max(top, Math.min(y, innerHeight - node.offsetHeight)) + 'px'
  }
  useEffect(() => {
    const node = box.current!,
      last = document.activeElement as HTMLElement | null
    raise(node)
    node.focus({ preventScroll: true })
    function fit() {
      clamp(node.offsetLeft, node.offsetTop)
    }
    const escape = (e: KeyboardEvent) => {
      if (
        e.key === 'Escape' &&
        !e.defaultPrevented &&
        windows.at(-1) === node &&
        !node.inert &&
        !document.querySelector('dialog[open]')
      ) {
        e.preventDefault()
        latest.current()
      }
    }
    window.addEventListener('resize', fit)
    window.addEventListener('keydown', escape)
    return () => {
      window.removeEventListener('resize', fit)
      window.removeEventListener('keydown', escape)
      const active = windows.at(-1) === node
      windows.splice(windows.indexOf(node), 1)
      if (active) {
        const next = windows.at(-1)
        if (next) raise(next)
        if (last?.isConnected && !last.closest('[inert]') && (!next || next.contains(last)))
          last.focus({ preventScroll: true })
        else next?.focus({ preventScroll: true })
      }
    }
  }, [])
  return (
    <section
      className={s.window + ' ' + (wide ? s.settingsWindow : '')}
      inert={back}
      ref={box}
      tabIndex={-1}
      role="dialog"
      aria-label={title}
      onFocusCapture={(e) => raise(e.currentTarget)}
      onPointerDownCapture={(e) => {
        raise(e.currentTarget)
        if (!(e.target as HTMLElement).closest('input,button,select,label'))
          e.currentTarget.focus({ preventScroll: true })
      }}
    >
      <header
        onPointerDown={(e) => {
          if (e.button !== 0 || (e.target as HTMLElement).closest('button')) return
          const node = box.current!
          drag.current = [e.clientX - node.offsetLeft, e.clientY - node.offsetTop]
          e.currentTarget.setPointerCapture(e.pointerId)
        }}
        onPointerMove={(e) => {
          if (e.currentTarget.hasPointerCapture(e.pointerId))
            clamp(e.clientX - drag.current[0], e.clientY - drag.current[1])
        }}
      >
        <strong>
          <Radio size={17} />
          {title}
        </strong>
        <Button aria-label={closeLabel} onClick={close}>
          <X size={17} />
        </Button>
      </header>
      {children}
    </section>
  )
}

export function Panel({ className, ...rest }: ComponentProps<'section'>) {
  return <section {...rest} className={[s.panel, className].filter(Boolean).join(' ')} />
}
export function Drawer({
  title,
  close,
  closeLabel = 'Close',
  children,
  footer,
  className,
}: {
  title: string
  close: () => void
  closeLabel?: string
  children: ReactNode
  footer?: ReactNode
  className?: string
}) {
  return (
    <aside aria-label={title} className={[s.drawer, className].filter(Boolean).join(' ')}>
      <header>
        <h2>{title}</h2>
        <Button aria-label={closeLabel} onClick={close}>
          <X size={17} />
        </Button>
      </header>
      <div data-tip-scroll="" data-salta-motion="content">
        {children}
      </div>
      {footer}
    </aside>
  )
}
export function SlideUp({
  label,
  region,
  children,
  icon,
  id,
  className,
}: {
  label: string
  region: string
  icon?: ReactNode
  id?: string
  className?: string
  children: ReactNode
}) {
  const auto = useId()
  const [expanded, toggle] = useState(false)
  return (
    <aside className={[s.notices, className].filter(Boolean).join(' ')} data-open={expanded}>
      <Button aria-expanded={expanded} aria-controls={id ?? auto} onClick={() => toggle(!expanded)}>
        {icon}
        {label}
        <ChevronUp size={15} />
      </Button>
      <div className={s.fold} inert={!expanded}>
        <div id={id ?? auto} className={s.feed} role="region" aria-label={region} tabIndex={0}>
          {children}
        </div>
      </div>
    </aside>
  )
}
export type RailItem<K extends string> = { id: K; label: string; icon: ReactNode; content: ReactNode }

export type RailSide = 'left' | 'right'
export type RailDock = {
  edge?: RailSide
  decorated?: boolean
  autoHide?: boolean
  openLabel: string
  closeLabel: string
}

export function TabRail<K extends string>({
  label,
  tabs,
  active,
  onChange,
  heading,
  footer,
  side = 'left',
  dock,
}: {
  label: string
  tabs: readonly RailItem<K>[]
  active: K
  onChange: (value: K) => void
  heading?: ReactNode
  footer?: ReactNode
  side?: RailSide
  dock?: RailDock
}) {
  const prefix = useId()
  const tabId = (id: K) => prefix + '-tab-' + id
  const pageId = (id: K) => prefix + '-page-' + id
  const host = useRef<HTMLElement>(null)
  const handle = useRef<HTMLButtonElement>(null)
  const selected = useRef<HTMLButtonElement>(null)
  const edgeTimer = useRef<number | undefined>(undefined)
  const swipe = useRef<{ id: number; x: number; y: number } | null>(null)
  const [mode, setMode] = useState<'closed' | 'hover' | 'pinned'>('closed')
  const docked = !!dock
  const edge = dock?.edge ?? side
  const open = !docked || mode !== 'closed'
  const hidden = !open && !!dock?.autoHide

  useEffect(() => () => window.clearTimeout(edgeTimer.current), [hidden])

  useEffect(() => {
    if (!docked || !open) return
    function outside({ target }: MouseEvent) {
      if (!(target instanceof Element) || host.current?.contains(target)) return
      if (!target.closest('dialog, [role="alert"]')) setMode('closed')
    }
    document.addEventListener('click', outside, true)
    return () => document.removeEventListener('click', outside, true)
  }, [docked, open])

  function close() {
    setMode('closed')
    // Wait for the tab strip and the edge button to swap their inert states.
    requestAnimationFrame(() => (dock?.autoHide ? handle : selected).current?.focus())
  }

  function select(id: K) {
    if (dock) setMode('pinned')
    onChange(id)
  }

  return (
    <aside
      className={s.railHost}
      ref={host}
      data-side={side}
      data-dock={dock ? mode : undefined}
      data-dock-edge={dock && edge}
      data-slide={dock && edge !== side ? true : undefined}
      data-decorated={dock?.decorated || undefined}
      data-edge={hidden || undefined}
      onPointerEnter={(event) => {
        if (!dock || event.pointerType !== 'mouse' || open) return
        if (!hidden && edge === side) {
          setMode('hover')
          return
        }
        // Give clicks a chance to land before the trigger moves across the panel.
        edgeTimer.current = window.setTimeout(() => {
          if (!hidden) {
            const hovered = host.current?.querySelector('[role="tab"]:hover')
            const tab = tabs.find(({ id }) => tabId(id) === hovered?.id)
            if (tab) onChange(tab.id)
          }
          setMode('hover')
        }, 140)
      }}
      onPointerLeave={(event) => {
        if (event.pointerType === 'mouse') window.clearTimeout(edgeTimer.current)
        if (mode === 'hover') setMode('closed')
      }}
      onPointerDownCapture={(event) => {
        if (!dock || !event.isPrimary || event.button !== 0) return
        window.clearTimeout(edgeTimer.current)
        if (open) setMode('pinned')
        if (
          event.pointerType === 'mouse' ||
          (event.target as Element).closest('input, textarea, select')
        )
          return
        swipe.current = { id: event.pointerId, x: event.clientX, y: event.clientY }
      }}
      onPointerCancel={() => {
        swipe.current = null
      }}
      onPointerUp={(event) => {
        const start = swipe.current
        if (!start || event.pointerId !== start.id) return
        swipe.current = null
        const dx = (event.clientX - start.x) * (edge === 'left' ? 1 : -1)
        const dy = event.clientY - start.y
        // Keep the handle under the finger until click. Some browsers omit click after a swipe.
        if (hidden && Math.hypot(dx, dy) < 10) {
          edgeTimer.current = window.setTimeout(() => setMode('pinned'), 120)
          return
        }
        if (Math.abs(dx) < Math.max(36, Math.abs(dy) * 1.5)) return
        setMode(dx > 0 ? 'pinned' : 'closed')
      }}
      onKeyDown={(event) => {
        if (dock && open && event.key === 'Escape') {
          event.stopPropagation()
          close()
        }
      }}
    >
      {dock?.autoHide && (
        <Button
          ref={handle}
          className={s.edgeHandle}
          aria-label={dock.openLabel}
          aria-controls={prefix}
          hidden={!hidden}
          onClick={() => {
            setMode('pinned')
            requestAnimationFrame(() => selected.current?.focus())
          }}
        >
          <ChevronRight size={16} aria-hidden />
        </Button>
      )}
      <div className={s.railTrack}>
        <div
          className={s.bookmarks}
          role="tablist"
          aria-label={label}
          aria-orientation="vertical"
          inert={hidden}
        >
          {tabs.map(({ id, label, icon }, i) => (
            <Button
              key={id}
              ref={id === active ? selected : undefined}
              id={tabId(id)}
              role="tab"
              aria-label={dock ? label : id}
              aria-selected={active === id}
              aria-controls={pageId(id)}
              tabIndex={active === id ? 0 : -1}
              onClick={() => select(id)}
              onKeyDown={(e) => {
                const next = { ArrowDown: i + 1, ArrowUp: i - 1, Home: 0, End: tabs.length - 1 }[e.key]
                if (next === undefined) return
                e.preventDefault()
                const target = tabs[(next + tabs.length) % tabs.length]?.id
                if (target === undefined) return
                select(target)
                document.getElementById(tabId(target))?.focus()
              }}
            >
              {icon}
              {!dock && <span>{label}</span>}
            </Button>
          ))}
        </div>
        <div id={prefix} className={s.rail} data-rail="" inert={!open}>
          {dock ? (
            <header>
              {heading}
              <Button size="sm" variant="ghost" aria-label={dock.closeLabel} onClick={close}>
                <X size={16} />
              </Button>
            </header>
          ) : (
            heading
          )}
          <div className={s.pages}>
            {tabs.map(({ id, content }) => (
              <section
                key={id}
                role="tabpanel"
                id={pageId(id)}
                aria-labelledby={tabId(id)}
                className={s.railPage}
                tabIndex={0}
                aria-hidden={active !== id}
                inert={active !== id}
              >
                {content}
              </section>
            ))}
          </div>
          {footer}
        </div>
      </div>
    </aside>
  )
}
