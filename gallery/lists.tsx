import { useState } from 'react'
import { Check, Compass, History, Settings, UserRound } from 'lucide-react'
import {
  Button,
  Choice,
  Disclosure,
  ExpandableCard,
  Hint,
  HintGroup,
  SelectionCard,
  ShortcutGrid,
  StatusIcon,
} from '../src'
const initial = { Map: 0, Settings: 1, History: 2 }
const items = (
  [
    { id: 'Map', icon: <Compass /> },
    { id: 'Settings', icon: <Settings /> },
    { id: 'History', icon: <History /> },
  ] as const
).map((item) => ({ ...item, label: item.id }))
export function InteractiveLists() {
  const [selected, choose] = useState(['Route'])
  const [open, set] = useState(false),
    [active, select] = useState('Map'),
    [layout, move] = useState(initial)
  return (
    <>
      <section className="box">
        <div className="boxHead">
          <h2>Expandable card</h2>
        </div>
        <div className="body">
          <ExpandableCard
            title={
              <>
                Operator{' '}
                <StatusIcon label="Available" tone="success">
                  <Check size={12} />
                </StatusIcon>
              </>
            }
            description="Local session"
            image={<UserRound size={44} />}
            extra={
              <HintGroup>
                <Hint label="Profile">Temporary data</Hint>
              </HintGroup>
            }
            expanded={open}
            onToggle={() => set(!open)}
          >
            <Disclosure summary="Show details">
              <p>This card accepts any content.</p>
            </Disclosure>
            <Choice onClick={() => set(false)}>
              <b>Return</b>
              <small>Collapse the record</small>
            </Choice>
          </ExpandableCard>
        </div>
      </section>
      <section className="box">
        <div className="boxHead">
          <h2>Multiple selection</h2>
        </div>
        <div className="body">
          {['Route', 'Signals', 'Landmarks'].map((label) => {
            const checked = selected.includes(label)
            return (
              <SelectionCard
                key={label}
                selected={checked}
                onClick={() =>
                  choose(checked ? selected.filter((x) => x !== label) : [...selected, label])
                }
              >
                {label}
              </SelectionCard>
            )
          })}
        </div>
      </section>
      <section className="box">
        <div className="boxHead">
          <h2>Shortcuts · {active}</h2>
          <Button size="sm" onClick={() => move(initial)}>
            Reset positions
          </Button>
        </div>
        <div className="stage">
          <ShortcutGrid
            className="gridDemo"
            cols={3}
            rows={2}
            layout={layout}
            items={items}
            onMove={move}
            onOpen={select}
          />
        </div>
      </section>
    </>
  )
}
