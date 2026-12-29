'use client'

import { AnimatePresence, MotionConfig } from 'framer-motion'
import { useCallback, useEffect, useState } from 'react'
import { BackgroundAudio } from './background-audio'
import { DriftingLeaves } from './drifting-leaves'
import { EventsPage } from './events-page'
import { Intro } from './intro'
import { PaperBackground } from './paper-background'

const INTRO_DURATION_MS = 10000
const PAGE_TRANSITION_MS = 1800
const SKIP_KEYS = new Set(['ArrowDown', 'PageDown', ' ', 'Enter'])

export function Invitation() {
  const [isIntroVisible, setIsIntroVisible] = useState(true)
  const [isTransitioning, setIsTransitioning] = useState(false)
  const showEvents = useCallback(() => {
    if (!isIntroVisible) return
    window.scrollTo(0, 0)
    setIsTransitioning(true)
    setIsIntroVisible(false)
  }, [isIntroVisible])
  const finishTransition = useCallback(() => setIsTransitioning(false), [])

  useEffect(() => {
    if (!isIntroVisible) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (SKIP_KEYS.has(event.key)) showEvents()
    }

    const timer = window.setTimeout(showEvents, INTRO_DURATION_MS)
    window.addEventListener('wheel', showEvents, { passive: true, once: true })
    window.addEventListener('touchmove', showEvents, { passive: true, once: true })
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      window.clearTimeout(timer)
      window.removeEventListener('wheel', showEvents)
      window.removeEventListener('touchmove', showEvents)
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isIntroVisible, showEvents])

  return (
    <MotionConfig reducedMotion="user">
      <div
        className={`relative z-10 mx-auto w-full max-w-[480px] ${isTransitioning ? 'h-dvh overflow-hidden' : 'min-h-dvh'}`}
      >
        <PaperBackground />
        <DriftingLeaves />
        <BackgroundAudio />
        <AnimatePresence mode="sync">
          {isIntroVisible ? (
            <Intro key="intro" onSkip={showEvents} transitionMs={PAGE_TRANSITION_MS} />
          ) : (
            <EventsPage
              key="events"
              isTransitioning={isTransitioning}
              transitionMs={PAGE_TRANSITION_MS}
              onTransitionComplete={finishTransition}
            />
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  )
}
