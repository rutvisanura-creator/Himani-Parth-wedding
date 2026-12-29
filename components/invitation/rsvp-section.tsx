'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { ChevronDown, Flower2, Loader2 } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import {
  RSVP_DAYS,
  RSVP_DAY_PHRASES,
  RSVP_TEXT,
  type RsvpDay,
} from '@/lib/invitation-data'
import { GoldDivider } from './section-divider'

type SubmitStatus = 'idle' | 'submitting' | 'success'

const PETAL_CELEBRATION = [
  { src: '/images/petal-2.png', left: '8%', size: 28, rise: 210, drift: -22, spin: 140, duration: 5.2, delay: 0 },
  { src: '/images/petal-5.png', left: '22%', size: 20, rise: 260, drift: 18, spin: -160, duration: 6, delay: 0.5 },
  { src: '/images/petal-8.png', left: '36%', size: 24, rise: 190, drift: -14, spin: 120, duration: 5.4, delay: 0.2 },
  { src: '/images/petal-3.png', left: '52%', size: 30, rise: 270, drift: 20, spin: -130, duration: 6.4, delay: 0.8 },
  { src: '/images/petal-6.png', left: '66%', size: 20, rise: 220, drift: -18, spin: 170, duration: 5.6, delay: 0.35 },
  { src: '/images/petal-9.png', left: '80%', size: 26, rise: 250, drift: 16, spin: -150, duration: 6.1, delay: 0.65 },
  { src: '/images/petal-1.png', left: '90%', size: 22, rise: 200, drift: -12, spin: 130, duration: 5, delay: 1.1 },
]

export function RsvpSection() {
  const reduceMotion = useReducedMotion()
  const [name, setName] = useState('')
  const [days, setDays] = useState<RsvpDay | ''>('')
  const [honeypot, setHoneypot] = useState('')
  const [status, setStatus] = useState<SubmitStatus>('idle')
  const [error, setError] = useState<string | null>(null)
  const [confirmation, setConfirmation] = useState<string | null>(null)

  const isComplete = name.trim().length > 0 && days !== ''
  const isSubmitting = status === 'submitting'

  const handleNameChange = (value: string) => {
    setName(value)
    if (error === RSVP_TEXT.incompleteError) setError(null)
  }

  const handleDaysChange = (value: string) => {
    setDays(RSVP_DAYS.find((day) => day === value) ?? '')
    if (error === RSVP_TEXT.incompleteError) setError(null)
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (isSubmitting) return

    const trimmedName = name.trim()
    if (!trimmedName || !days) {
      setError(RSVP_TEXT.incompleteError)
      return
    }

    setStatus('submitting')
    setError(null)

    try {
      const response = await fetch('/api/rsvp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: trimmedName, days, website: honeypot }),
      })
      if (!response.ok) {
        throw new Error(`RSVP request failed with status ${response.status}`)
      }
      setConfirmation(RSVP_TEXT.thankYou(trimmedName, RSVP_DAY_PHRASES[days]))
      setStatus('success')
    } catch {
      setStatus('idle')
      setError(RSVP_TEXT.failureError)
    }
  }

  const buttonTone = isSubmitting
    ? 'cursor-progress opacity-80'
    : isComplete
      ? 'hover:bg-navy hover:text-paper'
      : 'cursor-not-allowed opacity-45'

  return (
    <section aria-labelledby="rsvp-heading" className="relative px-5 pt-12 sm:px-6">
      <div className="relative flex flex-col items-center overflow-hidden rounded-t-[11rem] rounded-b-3xl border border-gold px-5 pt-20 pb-10 text-center sm:px-7">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-2.5 rounded-t-[10rem] rounded-b-[1.25rem] border border-gold/50"
        />
        {status === 'success' && !reduceMotion && <PetalCelebration />}

        <header className="relative flex flex-col items-center gap-4">
          <div className="flex w-full max-w-xs justify-center">
            <GoldDivider>
              <Flower2 aria-hidden="true" className="size-4" />
            </GoldDivider>
          </div>
          <h2
            id="rsvp-heading"
            className="font-script text-5xl leading-tight text-balance text-navy"
          >
            {RSVP_TEXT.heading}
          </h2>
          <p className="max-w-xs font-serif text-lg leading-relaxed italic text-balance text-navy">
            {RSVP_TEXT.intro}
          </p>
        </header>

        <div className="relative mt-7 flex min-h-56 w-full flex-col items-center justify-center">
          {status === 'success' && confirmation ? (
            <motion.p
              role="status"
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-xs font-serif text-xl leading-relaxed text-navy italic text-balance"
            >
              {confirmation}
            </motion.p>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="flex w-full flex-col gap-4">
              <div className="pointer-events-none absolute top-0 -left-[9999px] h-0 w-0 overflow-hidden">
                <label htmlFor="rsvp-website" aria-hidden="true">
                  Website
                </label>
                <input
                  id="rsvp-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  value={honeypot}
                  onChange={(event) => setHoneypot(event.target.value)}
                />
              </div>

              <label htmlFor="rsvp-name" className="sr-only">
                {RSVP_TEXT.nameLabel}
              </label>
              <input
                id="rsvp-name"
                name="name"
                type="text"
                value={name}
                onChange={(event) => handleNameChange(event.target.value)}
                maxLength={RSVP_TEXT.maxNameLength}
                autoComplete="name"
                placeholder={RSVP_TEXT.namePlaceholder}
                aria-invalid={error === RSVP_TEXT.incompleteError || undefined}
                aria-describedby={error ? 'rsvp-error' : undefined}
                className="min-h-12 w-full rounded-2xl border border-gold/70 bg-paper/35 px-4 py-3 text-center font-serif text-base text-navy transition-colors placeholder:text-navy/45 placeholder:italic focus:border-gold focus:bg-paper/55 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold/30"
              />

              <div className="relative w-full">
                <label htmlFor="rsvp-days" className="sr-only">
                  {RSVP_TEXT.daysLabel}
                </label>
                <select
                  id="rsvp-days"
                  name="days"
                  value={days}
                  onChange={(event) => handleDaysChange(event.target.value)}
                  aria-invalid={error === RSVP_TEXT.incompleteError || undefined}
                  aria-describedby={error ? 'rsvp-error' : undefined}
                  className={`min-h-12 w-full truncate rounded-2xl border border-gold/70 bg-paper/35 py-3 pr-11 pl-4 font-serif text-base transition-colors focus:border-gold focus:bg-paper/55 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold/30 appearance-none ${days ? 'text-navy' : 'text-navy/45 italic'}`}
                >
                  <option value="" disabled>
                    {RSVP_TEXT.daysPlaceholder}
                  </option>
                  {RSVP_DAYS.map((day) => (
                    <option key={day} value={day} className="bg-paper text-navy not-italic">
                      {day}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  aria-hidden="true"
                  strokeWidth={1.75}
                  className="pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2 text-gold"
                />
              </div>

              <button
                type="submit"
                aria-disabled={!isComplete || isSubmitting}
                aria-busy={isSubmitting || undefined}
                className={`mt-1 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-gold px-6 py-3 font-serif text-sm font-semibold tracking-[0.22em] uppercase text-paper shadow-[0_10px_22px_-14px_rgba(35,59,93,0.7)] transition-all duration-300 focus-visible:ring-2 focus-visible:ring-navy/40 focus-visible:ring-offset-2 focus-visible:ring-offset-paper focus-visible:outline-none ${buttonTone}`}
              >
                {isSubmitting ? (
                  <>
                    <Loader2 aria-hidden="true" className="size-4 animate-spin" />
                    <span>{RSVP_TEXT.submittingLabel}</span>
                  </>
                ) : (
                  RSVP_TEXT.submitLabel
                )}
              </button>

              {error && (
                <p
                  id="rsvp-error"
                  role="alert"
                  className="max-w-xs font-serif text-base leading-relaxed text-navy italic text-balance"
                >
                  {error}
                </p>
              )}
            </form>
          )}
        </div>
      </div>
    </section>
  )
}

function PetalCelebration() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden rounded-t-[11rem] rounded-b-3xl"
    >
      {PETAL_CELEBRATION.map((petal, index) => (
        <motion.img
          // eslint-disable-next-line @next/next/no-img-element -- each cut-out has its own aspect ratio, so height must follow the file
          key={`${petal.src}-${index}`}
          src={petal.src}
          alt=""
          className="absolute bottom-0 h-auto"
          style={{ left: petal.left, width: petal.size }}
          initial={{ y: 0, x: 0, opacity: 0, rotate: 0 }}
          animate={{
            y: [0, -petal.rise],
            x: [0, petal.drift, -petal.drift * 0.5],
            opacity: [0, 0.6, 0],
            rotate: [0, petal.spin],
          }}
          transition={{
            duration: petal.duration,
            delay: petal.delay,
            repeat: Infinity,
            repeatDelay: 0.6,
            ease: 'easeOut',
          }}
        />
      ))}
    </div>
  )
}
