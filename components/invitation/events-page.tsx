import { motion } from 'framer-motion'
import { COUPLE, EVENTS, SECTIONS } from '@/lib/invitation-data'
import { EventSection } from './event-section'
import { PhotoGallery } from './photo-gallery'
import { RsvpSection } from './rsvp-section'
import { GoldDivider } from './section-divider'

type EventsPageProps = {
  isTransitioning: boolean
  transitionMs: number
  onTransitionComplete: () => void
}

export function EventsPage({ isTransitioning, transitionMs, onTransitionComplete }: EventsPageProps) {
  return (
    <motion.main
      initial={{ opacity: 0, filter: 'blur(16px)' }}
      animate={{ opacity: 1, filter: 'blur(0px)' }}
      transition={{ duration: transitionMs / 1000, ease: 'easeInOut' }}
      onAnimationComplete={onTransitionComplete}
      style={{ willChange: 'filter, opacity' }}
      className={`${isTransitioning ? 'absolute inset-0 h-dvh overflow-hidden' : 'relative min-h-dvh'} flex flex-col text-navy`}
    >
      <div className="relative z-10 flex flex-col pb-12">
        {SECTIONS.map((section) => (
          <EventSection
            key={section.id}
            section={section}
            events={EVENTS.filter((event) => event.section === section.id)}
          />
        ))}
        <PhotoGallery />
        <RsvpSection />
        <Footer />
      </div>
    </motion.main>
  )
}

function Footer() {
  return (
    <footer className="mt-16 flex flex-col items-center gap-5 px-8 text-center">
      <div className="flex w-full max-w-xs justify-center">
        <GoldDivider />
      </div>
      <p className="max-w-xs font-serif text-xl italic text-balance">
        {"We can't wait to celebrate with you"}
      </p>
      <p className="font-script text-5xl leading-tight">{COUPLE.shortName}</p>
    </footer>
  )
}
