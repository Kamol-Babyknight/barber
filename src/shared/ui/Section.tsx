import React from 'react'

// tiny cn helper
const cn = (...a: Array<string | false | null | undefined>) => a.filter(Boolean).join(' ')

type Size = 'sm' | 'md' | 'lg' | 'xl'
type Variant = 'plain' | 'muted' | 'elevated'

type Props<T extends React.ElementType = 'section'> = {
  as?: T
  size?: Size            // controls max-width
  padded?: boolean       // inner horizontal padding
  bleedX?: boolean       // full-width background, content stays centered
  variant?: Variant      // background style
  className?: string
  id?: string
  children: React.ReactNode
} & Omit<React.ComponentPropsWithoutRef<T>, 'as' | 'children' | 'className'>

const MAX: Record<Size, string> = {
  sm: 'max-w-[960px]',
  md: 'max-w-[1200px]',
  lg: 'max-w-[1440px]',
  xl: 'max-w-[1600px]',
}

const VARIANT: Record<Variant, string> = {
  plain: '',
  muted: 'bg-[var(--c-surface-ghost,#f5f6f7)]',
  elevated: 'bg-white shadow-sm rounded-2xl',
}

export function Section<T extends React.ElementType = 'section'>({
  as,
  size = 'lg',
  padded = true,  // inner padding enabled by default
  bleedX = false, // full-width background disabled by default
  variant = 'plain',
  className,
  children,
  ...rest
}: Props<T>) {
  const Comp = (as || 'section') as React.ElementType
  return (
    <Comp className={cn(VARIANT[variant], bleedX && 'px-0', !bleedX && 'px-0')} {...rest}>
      <div className={cn('mx-auto', MAX[size], padded && 'px-0', className)}>
        {children}
      </div>
    </Comp>
  )
}
