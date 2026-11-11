import type { ReactNode } from 'react'

interface BadgeProps {
  children: ReactNode
  variant?: 'default' | 'brand' | 'emerald' | 'muted'
  className?: string
  icon?: ReactNode
}

const variants = {
  default: 'bg-canvas-subtle text-ink-soft border border-line',
  brand: 'bg-brand-50 text-brand-700 border border-brand-100',
  emerald: 'bg-emerald-50 text-emerald-700 border border-emerald-100',
  muted: 'bg-surface-translucent text-muted border border-line',
} as const

export function Badge({
  children,
  variant = 'default',
  className = '',
  icon,
}: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${variants[variant]} ${className}`}
    >
      {icon}
      {children}
    </span>
  )
}
