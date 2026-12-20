import type { ComponentProps } from 'react'
import s from './theme.module.css'
export function Theme({ className, reduced, ...props }: ComponentProps<'div'> & { reduced?: boolean }) {
  return (
    <div
      {...props}
      data-blue-mars=""
      data-reduced={reduced}
      className={[s.theme, className].filter(Boolean).join(' ')}
    />
  )
}
