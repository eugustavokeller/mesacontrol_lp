import type { ReactNode } from 'react'

type SectionContainerProps = {
  children: ReactNode
  className?: string
  as?: 'div' | 'section'
  id?: string
}

export function SectionContainer({
  children,
  className = '',
  as: Tag = 'div',
  id,
}: SectionContainerProps) {
  return (
    <Tag id={id} className={`mx-auto w-full max-w-7xl px-6 ${className}`.trim()}>
      {children}
    </Tag>
  )
}
