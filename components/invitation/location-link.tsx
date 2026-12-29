import { MapPin } from 'lucide-react'
import { LOCATIONS, type LocationKey } from '@/lib/invitation-data'

type LocationLinkProps = {
  location: LocationKey
  label: string
  context: string
}

export function LocationLink({ location, label, context }: LocationLinkProps) {
  const href = LOCATIONS[location]
  const isExternal = href.startsWith('http')

  return (
    <a
      href={href}
      target={isExternal ? '_blank' : undefined}
      rel={isExternal ? 'noopener noreferrer' : undefined}
      className="inline-flex items-center gap-2 rounded-full border border-gold bg-navy px-5 py-2.5 font-serif text-sm font-semibold tracking-[0.14em] text-paper uppercase transition-colors hover:bg-navy/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
    >
      <MapPin aria-hidden="true" className="size-4" />
      {label}
      <span className="sr-only">{`, ${context}`}</span>
    </a>
  )
}
