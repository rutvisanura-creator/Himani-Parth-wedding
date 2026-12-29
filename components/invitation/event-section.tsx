import type { InvitationEvent, SectionConfig } from '@/lib/invitation-data'
import { EventFrame } from './event-frame'
import { LocationLink } from './location-link'

type EventSectionProps = {
  section: SectionConfig
  events: InvitationEvent[]
}

export function EventSection({ section, events }: EventSectionProps) {
  const headingId = `${section.id}-heading`

  return (
    <section aria-labelledby={headingId} className="relative flex flex-col">
      <header className="flex flex-col items-center gap-5 px-8 pt-16 pb-10 text-center">
        <h2 id={headingId} className="font-script text-5xl leading-tight text-balance">
          {section.heading}
        </h2>
        {section.subheading && <p className="font-serif text-lg italic">{section.subheading}</p>}
        {section.headerLocation && (
          <LocationLink
            location={section.headerLocation}
            label="Open Location"
            context={section.heading}
          />
        )}
      </header>

      {groupByDay(events).map((group) => (
        <DayGroup key={group.day} day={group.day} events={group.events} />
      ))}
    </section>
  )
}

type DayGroupProps = {
  day: string
  events: InvitationEvent[]
}

function DayGroup({ day, events }: DayGroupProps) {
  return (
    <div className="flex flex-col gap-8 pb-12">
      <p className="mx-auto w-fit rounded-full border border-gold bg-paper/80 px-5 py-1 font-serif text-sm font-semibold tracking-[0.22em] uppercase">
        {day}
      </p>
      <ol className="flex flex-col gap-10">
        {events.map((event) => (
          <li key={event.id}>
            <EventFrame event={event} />
          </li>
        ))}
      </ol>
    </div>
  )
}

function groupByDay(events: InvitationEvent[]) {
  return events.reduce<{ day: string; events: InvitationEvent[] }[]>((groups, event) => {
    const lastGroup = groups.at(-1)
    if (lastGroup?.day === event.day) {
      lastGroup.events.push(event)
    } else {
      groups.push({ day: event.day, events: [event] })
    }
    return groups
  }, [])
}
