import { useId, type ComponentProps, type ReactNode } from 'react'
import { LoaderCircle } from 'lucide-react'
import s from './button.module.css'

export const variants = [
  'default',
  'primary',
  'secondary',
  'danger',
  'ghost',
  'outline',
  'success',
] as const
export type ButtonVariant = (typeof variants)[number]
export type ButtonProps = ComponentProps<'button'> & {
  variant?: ButtonVariant
  size?: 'sm' | 'md' | 'lg'
  loading?: boolean
  block?: boolean
  confirming?: boolean
}
export function Button({
  variant = 'default',
  size,
  loading,
  block,
  confirming,
  className,
  disabled,
  children,
  type = 'button',
  ...rest
}: ButtonProps) {
  return (
    <button
      {...rest}
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || rest['aria-busy']}
      data-size={size}
      data-variant={variant}
      data-block={block || undefined}
      data-confirming={confirming}
      className={
        [variant === 'default' ? undefined : s[variant], className].filter(Boolean).join(' ') ||
        undefined
      }
    >
      {loading && <LoaderCircle className={s.spinner} size={16} aria-hidden />}
      {children}
    </button>
  )
}

export function Tooltip({ id, children }: { id: string; children: ReactNode }) {
  return (
    <span role="tooltip" id={id} className={s.tip}>
      {children}
    </span>
  )
}

export function ToolButton({
  label,
  tip = label,
  pressed,
  onClick,
  children,
  disabled,
}: {
  disabled?: boolean
  label: string
  tip?: string
  pressed?: boolean
  onClick: () => void
  children: ReactNode
}) {
  const id = useId()
  return (
    <Button
      disabled={disabled}
      className={s.tool}
      aria-label={label}
      aria-pressed={pressed}
      aria-describedby={id}
      onClick={onClick}
    >
      {children}
      <Tooltip id={id}>{tip}</Tooltip>
    </Button>
  )
}
