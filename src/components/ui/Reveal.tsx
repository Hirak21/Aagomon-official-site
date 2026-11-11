import type { ElementType, ReactNode } from 'react'
import { useReveal } from '../../lib/useReveal'

interface RevealProps {
  children: ReactNode
  as?: ElementType
  delay?: number
  className?: string
  id?: string
}

export function Reveal({
  children,
  as: Tag = 'div',
  delay = 0,
  className = '',
  id,
}: RevealProps) {
  const { ref, visible } = useReveal<HTMLElement>()
  return (
    <Tag
      ref={ref as never}
      id={id}
      className={`reveal ${visible ? 'is-visible' : ''} ${className}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </Tag>
  )
}
