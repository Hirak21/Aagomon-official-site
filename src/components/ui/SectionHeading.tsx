import type { ReactNode } from 'react'
import { Badge } from './Badge'
import { Reveal } from './Reveal'

interface SectionHeadingProps {
  eyebrow?: string
  eyebrowVariant?: 'brand' | 'emerald' | 'default' | 'muted'
  title: ReactNode
  description?: ReactNode
  align?: 'center' | 'left'
  className?: string
}

export function SectionHeading({
  eyebrow,
  eyebrowVariant = 'brand',
  title,
  description,
  align = 'center',
  className = '',
}: SectionHeadingProps) {
  const alignment =
    align === 'center' ? 'text-center mx-auto items-center' : 'text-left items-start'
  return (
    <Reveal
      className={`flex max-w-2xl flex-col gap-4 ${alignment} ${className}`}
    >
      {eyebrow && <Badge variant={eyebrowVariant}>{eyebrow}</Badge>}
      <h2 className="text-3xl font-extrabold leading-tight text-ink sm:text-4xl md:text-[2.75rem]">
        {title}
      </h2>
      {description && (
        <p className="text-lg leading-relaxed text-muted">{description}</p>
      )}
    </Reveal>
  )
}
