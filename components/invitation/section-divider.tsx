import type { ReactNode } from 'react'

type GoldDividerProps = {
  children?: ReactNode
}

export function GoldDivider({ children = '&' }: GoldDividerProps) {
  return (
    <div aria-hidden="true" className="flex w-full items-center gap-4 text-gold">
      <span className="h-px flex-1 bg-gold/70" />
      <span className="flex items-center font-script text-3xl leading-none">{children}</span>
      <span className="h-px flex-1 bg-gold/70" />
    </div>
  )
}
