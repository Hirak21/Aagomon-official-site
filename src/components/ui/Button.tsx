import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { Icon, type IconName } from './Icon'

type Variant = 'primary' | 'secondary' | 'ghost' | 'outline'
type Size = 'sm' | 'md' | 'lg'

const base =
  'inline-flex items-center justify-center gap-2 font-semibold rounded-full transition-[transform,box-shadow,background-color,border-color,color] duration-200 ease-smooth focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500 disabled:opacity-50 disabled:pointer-events-none active:scale-[0.98]'

const variants: Record<Variant, string> = {
  primary:
    'bg-brand-500 text-white shadow-brand hover:bg-brand-600 hover:-translate-y-0.5',
  secondary:
    'bg-ink text-canvas hover:translate-y-[-0.125rem] hover:opacity-90',
  outline:
    'border border-line-strong bg-surface-translucent text-ink hover:border-brand-400 hover:text-brand-600',
  ghost: 'text-ink-soft hover:bg-canvas-subtle hover:text-ink',
}

const sizes: Record<Size, string> = {
  sm: 'text-sm px-4 py-2',
  md: 'text-[0.95rem] px-5 py-2.5',
  lg: 'text-base px-6 py-3.5',
}

interface BaseProps {
  variant?: Variant
  size?: Size
  icon?: IconName
  iconRight?: IconName
  children: ReactNode
  className?: string
  onClick?: () => void
}

type ButtonAsButton = BaseProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof BaseProps> & {
    to?: undefined
  }

type ButtonAsLink = BaseProps & {
  to: string
  external?: boolean
}

function isLink(props: ButtonAsButton | ButtonAsLink): props is ButtonAsLink {
  return 'to' in props && props.to !== undefined
}

function omit<T extends object, K extends keyof T>(
  obj: T,
  keys: K[],
): Omit<T, K> {
  const next = { ...obj } as Record<string, unknown>
  for (const k of keys) delete next[k as string]
  return next as Omit<T, K>
}

export function Button(props: ButtonAsButton | ButtonAsLink) {
  const {
    variant = 'primary',
    size = 'md',
    icon,
    iconRight,
    children,
    className = '',
  } = props

  const cls = `${base} ${variants[variant]} ${sizes[size]} ${className}`

  const content = (
    <>
      {icon && <Icon name={icon} size={size === 'lg' ? 20 : 18} />}
      {children}
      {iconRight && <Icon name={iconRight} size={size === 'lg' ? 20 : 18} />}
    </>
  )

  if (isLink(props)) {
    const external = 'external' in props && props.external
    if (external) {
      return (
        <a
          href={props.to}
          className={cls}
          target="_blank"
          rel="noreferrer"
          onClick={props.onClick}
        >
          {content}
        </a>
      )
    }
    return (
      <Link to={props.to} className={cls} onClick={props.onClick}>
        {content}
      </Link>
    )
  }

  const rest = omit(
    props as unknown as Record<string, unknown>,
    ['variant', 'size', 'icon', 'iconRight', 'children', 'className', 'onClick', 'to', 'external'],
  ) as ButtonHTMLAttributes<HTMLButtonElement>

  return (
    <button className={cls} {...rest}>
      {content}
    </button>
  )
}
