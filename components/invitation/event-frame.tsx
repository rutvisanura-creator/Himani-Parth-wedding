'use client'

import Image from 'next/image'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { Leaf } from 'lucide-react'
import { useRef } from 'react'
import type { FrameStyle, InvitationEvent } from '@/lib/invitation-data'

const FRAME_BORDER: Record<FrameStyle, string> = {
  pooja: 'border border-gold',
  haldi: 'border-2 border-dotted border-marigold',
  garba: 'border-4 border-double border-teal',
  wedding: 'border-2 border-blush',
}

type EventFrameProps = {
  event: InvitationEvent
}

export function EventFrame({ event }: EventFrameProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const reduceMotion = useReducedMotion()
  const titleId = `${event.id}-title`

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })
  const artworkY = useTransform(
    scrollYProgress,
    [0, 1],
    reduceMotion ? ['0%', '0%'] : ['-5%', '5%'],
  )

  return (
    <motion.article
      ref={sectionRef}
      aria-labelledby={titleId}
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
      className="relative h-[85svh] min-h-[600px] overflow-hidden"
    >
      <motion.div style={{ y: artworkY }} className="absolute inset-x-0 -top-[5%] -bottom-[5%]">
        <Image
          src={event.artwork}
          alt=""
          fill
          sizes="(min-width: 480px) 480px, 100vw"
          className="object-cover"
        />
      </motion.div>

      <div
        className={`absolute inset-x-5 inset-y-8 flex flex-col items-center justify-center rounded-t-[11rem] rounded-b-3xl bg-paper/60 px-7 pt-16 pb-12 text-center ${FRAME_BORDER[event.frame]}`}
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-3 rounded-t-[10rem] rounded-b-[1.25rem] border border-gold/50"
        />
        <h3 id={titleId} className="relative font-script text-4xl leading-tight text-balance text-navy">
          {event.title}
        </h3>
        <p className="relative mt-5 font-serif text-sm font-semibold tracking-[0.22em] uppercase text-navy">
          {event.dateLine}
        </p>
        <p className="relative mt-1 font-serif text-sm font-semibold tracking-[0.22em] uppercase text-navy">
          {event.time}
        </p>
        {event.subEvents && (
          <ol
            aria-label={`${event.title} ceremony timings`}
            className="relative mt-4 w-full max-w-xs font-serif text-navy"
          >
            {event.subEvents.map((subEvent) => (
              <li
                key={`${subEvent.time}-${subEvent.name}`}
                className="flex items-center justify-center gap-3 border-b border-dotted border-gold/60 py-2 last:border-b-0"
              >
                <Leaf aria-hidden="true" className="size-3 shrink-0 text-gold" />
                <span className="w-20 text-right text-xs font-semibold tracking-[0.12em] uppercase">
                  {subEvent.time}
                </span>
                <span className="min-w-24 text-left text-sm">{subEvent.name}</span>
              </li>
            ))}
          </ol>
        )}
        {event.note && (
          <p className="relative mt-3 font-serif text-base italic text-navy">{event.note}</p>
        )}
        <p className="relative mt-4 max-w-xs font-serif text-sm leading-relaxed text-navy/80 italic">
          {event.description}
        </p>
      </div>
    </motion.article>
  )
}
