// References inherit the nearest Theme's palette, including host overrides.
export const tokens = {
  background: 'var(--bg)',
  panel: 'var(--card)',
  border: 'var(--line)',
  accent: 'var(--accent)',
  muted: 'var(--muted)',
  success: 'var(--green)',
  warning: 'var(--warning)',
  error: 'var(--danger)',
  info: 'var(--info)',
  progress: 'var(--progress)',
  ice: 'var(--ice)',
  fade: 'var(--fade)',
  entrance: 'var(--surface-in)',
} as const
export const tones = ['info', 'progress', 'success', 'warning', 'error'] as const
export type Tone = (typeof tones)[number]
