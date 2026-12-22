import { useRef, useState, type ReactNode } from 'react'
import {
  ArrowUpRight,
  Bell,
  Check,
  CircleDot,
  Clipboard,
  Copy,
  Grid2x2,
  Heart,
  Hexagon,
  Layers,
  Monitor,
  MousePointer2,
  Palette,
  PanelsTopLeft,
  PanelRight,
  RotateCcw,
  Scan,
  Settings2,
  SlidersHorizontal,
  SquareStack,
  Tags,
  TextCursorInput,
  Upload,
  Zap,
  type LucideIcon,
} from 'lucide-react'
import {
  ActionRow,
  Toolbar,
  Legend,
  InfoCard,
  Alert,
  Badge,
  Button,
  CellGrid,
  CopyField,
  Drawer,
  Dropdown,
  Timeline,
  FallbackImage,
  Facts,
  Field,
  FileButton,
  Hint,
  HintGroup,
  Kbd,
  IconMeter,
  InlineEdit,
  Input,
  LoadingBar,
  LogList,
  Modal,
  Panel,
  Progress,
  SectionLabel,
  Select,
  SlideUp,
  Slider,
  Switch,
  TabRail,
  Toast,
  Tour,
  TourHint,
  ToolButton,
  WindowFrame,
  variants,
  tones,
  tokens,
  type ButtonVariant,
} from '../src'
import { InteractiveLists } from './lists'
import type * as Kit from '../src'

type Demo = {
  id: string
  group: string
  title: string
  icon: LucideIcon
  note: string
  components: (keyof typeof Kit)[]
  render: () => ReactNode
}
export const catalog: Demo[] = [
  {
    id: 'buttons',
    group: 'Controls',
    title: 'Buttons',
    icon: MousePointer2,
    note: 'Choose an action style, change its state and copy the JSX.',
    components: ['Button', 'ToolButton', 'Tooltip'],
    render: Buttons,
  },
  {
    id: 'fields',
    group: 'Controls',
    title: 'Text & selection',
    icon: TextCursorInput,
    note: 'Edit a value, choose an option or copy a reference. Files stay on this device.',
    components: ['Input', 'Select', 'Field', 'Dropdown', 'InlineEdit', 'CopyField', 'FileButton'],
    render: Fields,
  },
  {
    id: 'switches',
    group: 'Controls',
    title: 'Switches & sliders',
    icon: SlidersHorizontal,
    note: 'Controlled settings with labels, keyboard controls and live values.',
    components: ['Switch', 'Slider'],
    render: Switches,
  },
  {
    id: 'windows',
    group: 'Surfaces',
    title: 'Windows & dialogs',
    icon: PanelsTopLeft,
    note: 'Drag a title bar or use Escape to close the front window. A modal blocks the layer below it.',
    components: ['WindowFrame', 'Modal', 'Panel'],
    render: Windows,
  },
  {
    id: 'tour',
    group: 'Surfaces',
    title: 'Guided tour',
    icon: Scan,
    note: 'Spotlight live controls. Use the arrow keys to step through the tour or Escape to skip.',
    components: ['Tour', 'TourHint'],
    render: TourPreview,
  },
  {
    id: 'drawers',
    group: 'Surfaces',
    title: 'Drawers',
    icon: PanelRight,
    note: 'Open a contextual side panel or pull the activity feed up from its lower edge.',
    components: ['Drawer', 'SlideUp'],
    render: Drawers,
  },
  {
    id: 'tabs',
    group: 'Surfaces',
    title: 'Tab rail',
    icon: Layers,
    note: 'Use ↑ and ↓ to move between tabs. Inactive pages retain their drafts.',
    components: ['TabRail', 'SectionLabel'],
    render: Tabs,
  },
  {
    id: 'lists',
    group: 'Surfaces',
    title: 'Cards & shortcuts',
    icon: SquareStack,
    note: 'Expand a record or drag a shortcut into an empty cell.',
    components: [
      'ExpandableCard',
      'SelectionCard',
      'ShortcutGrid',
      'StatusIcon',
      'Choice',
      'Disclosure',
    ],
    render: InteractiveLists,
  },
  {
    id: 'readouts',
    group: 'Data display',
    title: 'Meters & progress',
    icon: CircleDot,
    note: 'Adjust the value to compare continuous, segmented and fractional readouts.',
    components: ['IconMeter', 'Progress', 'Timeline', 'LoadingBar', 'Facts'],
    render: Readouts,
  },
  {
    id: 'feedback',
    group: 'Data display',
    title: 'Feedback & hints',
    icon: Tags,
    note: 'Inspect semantic colors, keyboard hints, status messages and a chronological log.',
    components: ['Badge', 'Kbd', 'Hint', 'HintGroup', 'LogList', 'Toast', 'Alert'],
    render: Feedback,
  },
  {
    id: 'grid',
    group: 'Data display',
    title: 'Cell grid',
    icon: Grid2x2,
    note: 'Select a tile with the mouse or keyboard. The fallback is rendered locally.',
    components: ['CellGrid', 'FallbackImage'],
    render: Grid,
  },
  {
    id: 'layout',
    group: 'Surfaces',
    title: 'Toolbars & legends',
    icon: Scan,
    note: 'Inspect an icon with the keyboard or pointer. Actions share the available width.',
    components: ['Toolbar', 'ActionRow', 'Legend', 'InfoCard'],
    render: LayoutDemo,
  },
  {
    id: 'theme',
    group: 'Foundations',
    title: 'Design tokens',
    icon: Palette,
    note: 'Shared color and motion variables are scoped to the nearest Theme.',
    components: ['Theme', 'tokens', 'tones'],
    render: PalettePage,
  },
]
export function Box({
  title,
  children,
  aside,
}: {
  title: string
  children: ReactNode
  aside?: ReactNode
}) {
  return (
    <section className="box">
      <div className="boxHead">
        <h2>{title}</h2>
        {aside}
      </div>
      {children}
    </section>
  )
}
export function Snippet({ text, label = 'Copy JSX' }: { text: string; label?: string }) {
  const [result, report] = useState('Copy')
  return (
    <div className="snippet">
      <code>{text}</code>
      <Button
        size="sm"
        aria-label={label}
        onClick={async (e) => {
          const code = e.currentTarget.previousElementSibling!
          try {
            await navigator.clipboard.writeText(text)
            report('Copied')
          } catch {
            window.getSelection()?.selectAllChildren(code)
            report('Select & copy')
          }
        }}
      >
        {result === 'Copied' ? <Check size={14} /> : <Copy size={14} />}
        {result}
      </Button>
    </div>
  )
}
function Buttons() {
  const [variant, choose] = useState<ButtonVariant>('secondary')
  const [size, resize] = useState<'sm' | 'md' | 'lg'>('md')
  const [disabled, disable] = useState(false),
    [loading, load] = useState(false),
    [icon, addIcon] = useState(true)
  const [pressed, press] = useState(false),
    [clicks, count] = useState(0)
  const [confirm, ask] = useState(false)
  const jsx =
    '<Button variant="' +
    variant +
    '" size="' +
    size +
    '"' +
    (disabled ? ' disabled' : '') +
    (loading ? ' loading' : '') +
    '>Hire' +
    (icon ? ' <ArrowUpRight size={16} />' : '') +
    '</Button>'
  return (
    <>
      <Box
        title="Playground"
        aside={
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              choose('secondary')
              resize('md')
              disable(false)
              load(false)
              addIcon(true)
              count(0)
            }}
          >
            <RotateCcw size={13} /> Reset
          </Button>
        }
      >
        <div className="lab">
          <div className="stage">
            <span className="counter">Clicks / {clicks}</span>
            <Button
              variant={variant}
              size={size}
              loading={loading}
              disabled={disabled}
              onClick={() => count((c) => c + 1)}
            >
              Hire{icon && <ArrowUpRight size={16} />}
            </Button>
          </div>
          <div className="knobs">
            <Field label="Variant">
              <Select
                aria-label="Variant"
                value={variant}
                onChange={(e) => choose(e.target.value as ButtonVariant)}
              >
                {variants.map((v) => (
                  <option key={v}>{v}</option>
                ))}
              </Select>
            </Field>
            <Field label="Size">
              <div className="sizes">
                {(['sm', 'md', 'lg'] as const).map((v) => (
                  <Button key={v} size="sm" aria-pressed={v === size} onClick={() => resize(v)}>
                    {v}
                  </Button>
                ))}
              </div>
            </Field>
            <Switch label="Show icon" on={icon} set={addIcon} />
            <Switch label="Disabled" on={disabled} set={disable} />
            <Switch label="Loading" on={loading} set={load} />
          </div>
        </div>
        <Snippet key={jsx} text={jsx} />
      </Box>
      <Box title="Variants" aside={<small>Click to preview</small>}>
        <div className="flow">
          {variants.map((v) => (
            <Button key={v} variant={v} onClick={() => choose(v)}>
              {v[0].toUpperCase() + v.slice(1)}
            </Button>
          ))}
        </div>
      </Box>
      <Box title="Icon tools & confirmation">
        <div className="flow">
          <ToolButton label="Scan" pressed={pressed} onClick={() => press(!pressed)}>
            <Scan size={18} />
          </ToolButton>
          <Button variant="success" confirming={confirm} onClick={() => ask(!confirm)}>
            {confirm ? 'Confirm' : 'Extract'}
          </Button>
          <span>Hover or focus the scan icon to see its tooltip.</span>
        </div>
      </Box>
    </>
  )
}
function Fields() {
  const [name, save] = useState('Operator'),
    [value, select] = useState('Local'),
    [file, setFile] = useState('None selected')
  return (
    <>
      <Box title="Inline editing">
        <div className="body">
          <Field label="Profile">
            <InlineEdit compact label="Profile" value={name} save={save} />
          </Field>
          <Field label="Callsign">
            <InlineEdit label="Callsign" value={name} save={save} maxLength={24} />
          </Field>
          <Field label="Reference">
            <CopyField label="Reference" value="BMO-01" />
          </Field>
          <CopyField plain label="Plain reference" value="BMO-02" copyLabel="Copy plain reference" />
        </div>
      </Box>
      <Box title="Selection">
        <div className="body">
          <Field label="Filter">
            <Input aria-label="Filter" placeholder="Type to edit" style={{ width: '60%' }} />
          </Field>
          <Field label="Network">
            <Select aria-label="Network" value={value} onChange={(e) => select(e.target.value)}>
              <option>Local</option>
              <option>Public</option>
            </Select>
          </Field>
          <Field label="Dropdown">
            <Dropdown
              label="Server"
              value={value}
              items={['Local', 'Public', 'Private'].map((label) => ({
                label,
                selected: label === value,
                action: label === 'Private' ? undefined : () => select(label),
              }))}
            />
          </Field>
          <Field label={file}>
            <FileButton onChange={(e) => setFile(e.target.files?.[0]?.name ?? 'None selected')}>
              <Upload size={16} />
              Select file
            </FileButton>
          </Field>
        </div>
      </Box>
    </>
  )
}
function Switches() {
  const [on, set] = useState(true),
    [mode, change] = useState(false),
    [value, slide] = useState(60)
  return (
    <Box title="Settings">
      <div className="body">
        <Switch label="Enabled" on={on} set={set} />
        <Switch label="View" labels={['2D', '3D']} on={mode} set={change} disabled={!on} />
        <Slider label="Volume" value={value} set={slide} disabled={!on} />
        <Slider label="Fine control" value={value} step={1} set={slide} disabled={!on} />
      </div>
    </Box>
  )
}
function TourPreview() {
  const [guide, setGuide] = useState(false)
  const [open, show] = useState(false)
  const [status, setStatus] = useState('Ready')
  const signal = useRef<HTMLDivElement>(null)
  const power = useRef<HTMLButtonElement>(null)
  return (
    <Box
      title="Relay station"
      aside={
        <Button variant="primary" onClick={() => show(true)}>
          Start tour
        </Button>
      }
    >
      <div className="flow">
        <div ref={signal}>
          <Badge tone="success">Connected</Badge>
        </div>
        <Button onClick={() => setGuide(!guide)}>{guide ? 'Stop hint' : 'Guide action'}</Button>
        <Button
          ref={power}
          onClick={() => {
            setGuide(false)
            setStatus('Signal sent')
          }}
        >
          Send signal
        </Button>
        <span role="status">{status}</span>
      </div>
      {guide && (
        <TourHint
          label="Relay guide"
          step={{
            title: 'Transmit a signal',
            description: 'Select Send signal to test the connection.',
            target: () => power.current,
          }}
        />
      )}
      {open && (
        <Tour
          label="Station tour"
          steps={[
            {
              target: () => signal.current,
              title: 'Link status',
              description: 'A green indicator means the station is ready to transmit.',
            },
            {
              target: () => power.current,
              title: 'Send a signal',
              description: 'Use this control to transmit a test signal after the tour.',
              placement: 'top',
            },
            { title: 'Ready to transmit', description: 'You can restart the tour at any time.' },
          ]}
          onClose={(reason) => {
            show(false)
            setStatus(reason === 'finish' ? 'Tour complete' : 'Tour skipped')
          }}
        />
      )}
    </Box>
  )
}
function Windows() {
  const [open, toggle] = useState(false),
    [second, next] = useState(false),
    [modal, ask] = useState(false)
  return (
    <Box title="Window manager">
      <div className="flow">
        <Button variant="secondary" onClick={() => toggle(true)}>
          Open window
        </Button>
        <Button onClick={() => ask(true)}>Open modal</Button>
        {open && (
          <WindowFrame
            title="Workspace"
            close={() => {
              toggle(false)
              next(false)
            }}
          >
            <Panel>
              <Button onClick={() => next(true)}>Open second window</Button>
            </Panel>
          </WindowFrame>
        )}
        {second && (
          <WindowFrame title="Details" close={() => next(false)}>
            <Panel>
              <Button onClick={() => ask(true)}>Open modal</Button>
            </Panel>
          </WindowFrame>
        )}
        {modal && (
          <Modal title="Confirm changes" close={() => ask(false)}>
            <p>This preview uses temporary data.</p>
            <footer>
              <Button onClick={() => ask(false)}>Cancel</Button>
              <Button variant="primary" onClick={() => ask(false)}>
                Confirm
              </Button>
            </footer>
          </Modal>
        )}
      </div>
    </Box>
  )
}
function Drawers() {
  const [open, toggle] = useState(false)
  return (
    <Box title="Panel placement">
      <div className="stage drawerStage">
        <Button inert={open} onClick={() => toggle(true)}>
          Open drawer
        </Button>
        <SlideUp label="Notifications" region="Activity" icon={<Bell size={16} />} className="bottom">
          <p>Preview started</p>
          <p>Controls ready</p>
        </SlideUp>
        {open && (
          <Drawer
            title="Options"
            close={() => toggle(false)}
            footer={
              <Button variant="primary" onClick={() => toggle(false)}>
                Done
              </Button>
            }
          >
            <p>Choose a connection.</p>
            <Select aria-label="Connection">
              <option>Local</option>
              <option>Public</option>
            </Select>
          </Drawer>
        )}
      </div>
    </Box>
  )
}
function Tabs() {
  const [active, change] = useState('Status')
  const [right, setRight] = useState(false)
  const [docked, setDocked] = useState(false)
  const [dockLeft, setDockLeft] = useState(false)
  const [decorated, setDecorated] = useState(true)
  const [autoHide, setAutoHide] = useState(false)
  return (
    <Box title="Vertical navigation">
      <Switch label="Tabs on right" on={right} set={setRight} />
      <Switch label="Docked" on={docked} set={setDocked} />
      <Switch label="Keep dock on left" on={dockLeft} set={setDockLeft} disabled={!docked} />
      <Switch label="Rail decorations" on={decorated} set={setDecorated} disabled={!docked} />
      <Switch label="Auto-hide tabs" on={autoHide} set={setAutoHide} disabled={!docked} />
      <div className="railDemo">
        <TabRail
          label="Preview"
          side={right ? 'right' : 'left'}
          dock={
            docked
              ? {
                  edge: dockLeft ? 'left' : undefined,
                  decorated,
                  autoHide,
                  openLabel: 'Open preview',
                  closeLabel: 'Close preview',
                }
              : undefined
          }
          active={active}
          onChange={change}
          heading={<small>Local session</small>}
          tabs={[
            {
              id: 'Status',
              label: 'Status',
              icon: <Monitor />,
              content: (
                <>
                  <SectionLabel>Channel</SectionLabel>
                  <Input aria-label="Draft" placeholder="Type a draft, then switch tabs" />
                </>
              ),
            },
            {
              id: 'Log',
              label: 'Log',
              icon: <Clipboard />,
              content: <LogList entries={[{ id: 1, text: 'Connected', stamp: '00:01' }]} />,
            },
            { id: 'Settings', label: 'Config', icon: <Settings2 />, content: <Switches /> },
          ]}
        />
      </div>
    </Box>
  )
}
const entries = tones.map((tone, i) => ({
  id: i,
  stamp: 'T0' + i + ' · 00:0' + i,
  tone,
  text: ['Signal detected', 'Route updated', 'Access granted', 'Limited visibility', 'Connection lost'][
    i
  ],
}))
function Feedback() {
  const [tone, set] = useState<(typeof tones)[number]>('success'),
    [alert, show] = useState(true)
  return (
    <>
      <Box title="Semantic states">
        <div className="flow">
          {tones.map((t) => (
            <Button key={t} variant="ghost" onClick={() => set(t)}>
              <Badge tone={t}>{t}</Badge>
            </Button>
          ))}
          <Toast tone={tone}>Selected · {tone}</Toast>
        </div>
        {alert ? (
          <Alert>
            Connection lost<Button onClick={() => show(false)}>Dismiss</Button>
          </Alert>
        ) : (
          <Button onClick={() => show(true)}>Show alert</Button>
        )}
      </Box>
      <Box title="Keyboard shortcuts">
        <div className="flow">
          <span>
            <Kbd>/</Kbd> Search
          </span>
          <span>
            <Kbd>Enter</Kbd> Open
          </span>
          <span>
            <Kbd>Esc</Kbd> Cancel
          </span>
        </div>
      </Box>
      <Box title="Details on focus">
        <div className="body">
          <HintGroup>
            <Hint label="Signal">
              <b>Signal</b>Link quality is stable.
            </Hint>
            <Hint label="Relay">Local routing enabled.</Hint>
          </HintGroup>
        </div>
      </Box>
      <Box title="Log list">
        <div className="body">
          <LogList entries={entries} reveal="running" />
        </div>
      </Box>
    </>
  )
}
function Grid() {
  const [slot, select] = useState(0)
  return (
    <Box title="Inventory">
      <div className="stage">
        <CellGrid columns={4} rows={4}>
          {Array.from({ length: 16 }, (_, i) => (
            <Button
              key={i}
              aria-pressed={slot === i}
              onClick={() => select(i)}
              aria-label={'Slot ' + (i + 1)}
            >
              {i % 5 === 0 ? (
                <FallbackImage>
                  <Hexagon size={20} />
                </FallbackImage>
              ) : (
                i + 1
              )}
            </Button>
          ))}
        </CellGrid>
      </div>
    </Box>
  )
}
function PalettePage() {
  return (
    <Box title="Theme variables">
      <div className="palette">
        {Object.entries(tokens).map(([key, value]) => (
          <div key={key}>
            {key === 'fade' || key === 'entrance' ? (
              <i className="motionToken">{key === 'fade' ? '160 ms · ease-out' : '180 ms · ease-out'}</i>
            ) : (
              <i style={{ backgroundColor: value }} />
            )}
            <strong>{key}</strong>
            <code>{value}</code>
          </div>
        ))}
      </div>
    </Box>
  )
}
function Readouts() {
  const [value, set] = useState(65),
    [epoch, restart] = useState(0)
  return (
    <>
      <Box title="Segmented progress">
        <Timeline
          start={<b>Link</b>}
          value={value / 5}
          segments={Array.from({ length: 20 }, (_, i) =>
            i === 3 ? { title: 'Checkpoint', color: '#f6b564' } : {},
          )}
          end={<b>{value}%</b>}
        />
        <div className="body">
          <Slider label="Value" value={value} step={5} set={set} />
          <Progress max={100} value={value} aria-label="Progress" />
          <Field label="Health">
            <IconMeter label="Health" icon={Heart} max={5} value={value / 20} />
          </Field>
          <Field label="Energy">
            <IconMeter label="Energy" icon={Zap} max={5} value={value / 20} />
          </Field>
        </div>
      </Box>
      <Box
        title="Loading animation"
        aside={
          <Button size="sm" onClick={() => restart(epoch + 1)}>
            Replay
          </Button>
        }
      >
        <div className="body">
          <LoadingBar key={epoch} />
        </div>
      </Box>
      <Box title="Key / value">
        <div className="body">
          <Facts>
            <dt>Channel</dt>
            <dd>Local</dd>
            <dt>Transfer</dt>
            <dd>{value}%</dd>
          </Facts>
        </div>
      </Box>
    </>
  )
}

function LayoutDemo() {
  const [channel, pick] = useState('Local')
  return (
    <>
      <Box title="Toolbar">
        <Toolbar aria-label="Demo toolbar" className="sampleBar">
          <div>
            <Dropdown
              label="Channel"
              value={channel}
              items={['Local', 'Public'].map((label) => ({ label, action: () => pick(label) }))}
            />
          </div>
          <div>
            <span data-tone="success">Connected</span>
          </div>
        </Toolbar>
      </Box>
      <Box title="Map details">
        <div className="legendDemo">
          <InfoCard label="Current tile">
            <div>
              <Hexagon size={16} />
              Visible · Plain
            </div>
            <div>1 AP</div>
          </InfoCard>
          <Legend
            label="Legend"
            columns={3}
            items={[
              { name: 'Plain', text: 'Open terrain', icon: <Hexagon /> },
              { name: 'Supply', text: 'Collect supplies', icon: <SquareStack /> },
              { name: 'Exit', text: 'Return to the workspace', icon: <ArrowUpRight /> },
            ]}
          />
        </div>
      </Box>
      <Box title="Action row">
        <div className="actionsDemo">
          <ActionRow label="Actions">
            <SectionLabel>Channel · {channel}</SectionLabel>
            <Button variant="primary" onClick={() => pick('Public')}>
              Public
            </Button>
            <Button onClick={() => pick('Local')}>Local</Button>
          </ActionRow>
        </div>
      </Box>
    </>
  )
}
