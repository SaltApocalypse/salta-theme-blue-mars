import { useEffect, useState, useRef } from 'react'
import { createRoot } from 'react-dom/client'
import { Search, Menu, X, Orbit, ChevronRight, Activity } from 'lucide-react'
import { Theme, Button, Input, Kbd, Switch } from '../src'
import { version } from '../package.json'
import { catalog, Box, Snippet } from './catalog'
import './style.css'

const sections = Array.from(new Set(catalog.map((d) => d.group)))
function Gallery() {
  const [filter, search] = useState('')
  const [page, open] = useState(location.hash.slice(1))
  const [menu, show] = useState(false)
  const [reduced, reduce] = useState(false)
  const input = useRef<HTMLInputElement>(null)
  const demo = catalog.find((d) => d.id === page) ?? catalog[0]
  const matches = catalog.filter((d) =>
    [d.title, d.group, ...d.components].join(' ').toLowerCase().includes(filter.trim().toLowerCase()),
  )
  useEffect(() => {
    const navigate = () => {
      open(location.hash.slice(1))
      show(false)
      window.scrollTo(0, 0)
    }
    const key = (e: KeyboardEvent) => {
      if (
        e.key === '/' &&
        !e.metaKey &&
        !e.ctrlKey &&
        !e.altKey &&
        !(e.target as HTMLElement).closest('input,textarea,select,[contenteditable],dialog')
      ) {
        e.preventDefault()
        show(true)
        requestAnimationFrame(() => input.current?.focus())
      }
      if (e.key === 'Escape') {
        show(false)
        search('')
      }
    }
    window.addEventListener('hashchange', navigate)
    window.addEventListener('keydown', key)
    return () => {
      window.removeEventListener('hashchange', navigate)
      window.removeEventListener('keydown', key)
    }
  }, [])
  const Demo = demo.render
  return (
    <Theme className="gallery" reduced={reduced}>
      <header className="mast" data-window-boundary="">
        <div className="brand">
          <Orbit size={26} strokeWidth={1.6} />
          <b>Blue Mars</b>
          <span>UI Gallery</span>
          <code>v{version}</code>
        </div>
        <div className="preferences">
          <Switch label="Reduce motion" on={reduced} set={reduce} />
          <Button
            className="menu"
            aria-label="Browse components"
            aria-expanded={menu}
            onClick={() => show(!menu)}
          >
            {menu ? <X /> : <Menu />}
          </Button>
        </div>
      </header>
      <div className="workspace">
        <nav className="index" aria-label="Components" data-open={menu}>
          <div className="search">
            <Search size={15} />
            <Input
              ref={input}
              type="search"
              placeholder="Find component"
              aria-label="Find component"
              value={filter}
              onChange={(e) => search(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && matches.length) {
                  location.hash = matches[0].id
                  show(false)
                  e.currentTarget.blur()
                }
              }}
            />
            {!filter && <Kbd>/</Kbd>}
          </div>
          {sections.map((group) => {
            const items = matches.filter((d) => d.group === group)
            return items.length ? (
              <div className="group" key={group}>
                <h2>{group}</h2>
                {items.map(({ id, title, icon: Icon }) => (
                  <a
                    href={'#' + id}
                    key={id}
                    aria-current={id === demo.id ? 'page' : undefined}
                    onClick={() => show(false)}
                  >
                    <Icon size={16} />
                    {title}
                    {id === demo.id && <ChevronRight size={14} />}
                  </a>
                ))}
              </div>
            ) : null
          })}
          {!matches.length && (
            <p>
              No matches.{' '}
              <Button size="sm" onClick={() => search('')}>
                Clear search
              </Button>
            </p>
          )}
          <div className="signature">
            <Activity size={14} /> @salta/theme-blue-mars
          </div>
        </nav>
        <main className="canvas" key={demo.id}>
          <div className="category">
            <span />
            {demo.group} <i /> {String(catalog.indexOf(demo) + 1).padStart(2, '0')}
          </div>
          <h1>{demo.title}</h1>
          <p className="intro">{demo.note}</p>
          <div className="exports">
            {demo.components.map((name) => (
              <code key={name}>{name}</code>
            ))}
          </div>
          <Demo />
          <Box title="Import">
            <Snippet
              label="Copy import"
              text={'import { ' + demo.components.join(', ') + " } from '@salta/theme-blue-mars'"}
            />
          </Box>
        </main>
      </div>
    </Theme>
  )
}
createRoot(document.getElementById('root')!).render(<Gallery />)
