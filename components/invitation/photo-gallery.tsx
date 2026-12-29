'use client'

import Image from 'next/image'
import { motion, useReducedMotion } from 'framer-motion'
import { Camera, ChevronLeft, ChevronRight, Flower2 } from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { GoldDivider } from './section-divider'

// Photos appear left to right in the order listed here. Leave src empty to show a placeholder.
const PHOTOS = [
  { src: '/photos/photo-1.jpg', alt: 'Himani and Parth smiling together on an outdoor trail' },
  { src: '/photos/photo-2.jpg', alt: 'Himani and Parth at a night music festival' },
  { src: '/photos/photo-3.jpg', alt: 'Himani and Parth at a mountain campsite' },
  { src: '/photos/photo-4.jpg', alt: 'Himani and Parth in traditional outfits at a festive dance night' },
  { src: '/photos/photo-5.webp', alt: 'Parth kneeling on a snowy mountain lake to propose to Himani' },
]

const FRAME_ROTATIONS = [-2, 2, -1.5, 1.5, -1]

type GalleryPhoto = (typeof PHOTOS)[number]

export function PhotoGallery() {
  const reduceMotion = useReducedMotion()
  const trackRef = useRef<HTMLUListElement>(null)
  const currentIndexRef = useRef(0)
  const [atStart, setAtStart] = useState(true)
  const [atEnd, setAtEnd] = useState(false)

  const updateNav = useCallback(() => {
    const track = trackRef.current
    if (!track) return
    const center = track.scrollLeft + track.clientWidth / 2
    let nearest = 0
    let smallestDistance = Number.POSITIVE_INFINITY
    Array.from(track.children).forEach((child, index) => {
      const card = child as HTMLElement
      const distance = Math.abs(card.offsetLeft + card.offsetWidth / 2 - center)
      if (distance < smallestDistance) {
        smallestDistance = distance
        nearest = index
      }
    })
    currentIndexRef.current = nearest
    setAtStart(track.scrollLeft <= 4)
    setAtEnd(track.scrollLeft >= track.scrollWidth - track.clientWidth - 4)
  }, [])

  useEffect(() => {
    const track = trackRef.current
    if (!track) return
    updateNav()
    track.addEventListener('scroll', updateNav, { passive: true })
    window.addEventListener('resize', updateNav)
    return () => {
      track.removeEventListener('scroll', updateNav)
      window.removeEventListener('resize', updateNav)
    }
  }, [updateNav])

  const goToPhoto = (index: number) => {
    const track = trackRef.current
    if (!track) return
    const target = track.children[Math.max(0, Math.min(PHOTOS.length - 1, index))] as
      | HTMLElement
      | undefined
    if (!target) return
    track.scrollTo({
      left: target.offsetLeft - (track.clientWidth - target.offsetWidth) / 2,
      behavior: reduceMotion ? 'auto' : 'smooth',
    })
  }

  return (
    <section aria-labelledby="moments-heading" className="relative flex flex-col">
      <header className="flex flex-col items-center gap-5 px-8 pt-12 pb-6 text-center">
        <div className="flex w-full max-w-xs justify-center">
          <GoldDivider>
            <Flower2 aria-hidden="true" className="size-4" />
          </GoldDivider>
        </div>
        <h2
          id="moments-heading"
          className="font-script text-5xl leading-tight text-balance text-navy"
        >
          Our Moments
        </h2>
      </header>

      <ul
        ref={trackRef}
        aria-label="Photo gallery"
        className="gallery-track flex snap-x snap-mandatory items-start gap-4 overflow-x-auto px-[10%] py-6"
      >
        {PHOTOS.map((photo, index) => (
          <GalleryFrame
            key={photo.src || photo.alt}
            photo={photo}
            index={index}
            reduceMotion={reduceMotion}
          />
        ))}
      </ul>

      <div className="mt-3 flex items-center justify-center gap-5">
        <button
          type="button"
          onClick={() => goToPhoto(currentIndexRef.current - 1)}
          disabled={atStart}
          aria-label="Previous photo"
          className="relative flex size-9 items-center justify-center rounded-full border border-gold-soft/70 text-navy transition-colors before:absolute before:-inset-1 before:content-[''] hover:bg-navy hover:text-paper disabled:pointer-events-none disabled:opacity-35"
        >
          <ChevronLeft aria-hidden="true" strokeWidth={1.5} className="size-4" />
        </button>
        <button
          type="button"
          onClick={() => goToPhoto(currentIndexRef.current + 1)}
          disabled={atEnd}
          aria-label="Next photo"
          className="relative flex size-9 items-center justify-center rounded-full border border-gold-soft/70 text-navy transition-colors before:absolute before:-inset-1 before:content-[''] hover:bg-navy hover:text-paper disabled:pointer-events-none disabled:opacity-35"
        >
          <ChevronRight aria-hidden="true" strokeWidth={1.5} className="size-4" />
        </button>
      </div>
    </section>
  )
}

type GalleryFrameProps = {
  photo: GalleryPhoto
  index: number
  reduceMotion: boolean | null
}

function GalleryFrame({ photo, index, reduceMotion }: GalleryFrameProps) {
  const rotation = FRAME_ROTATIONS[index % FRAME_ROTATIONS.length]
  const hasPhoto = photo.src.trim().length > 0

  return (
    <motion.li
      initial={
        reduceMotion
          ? false
          : {
              opacity: 0,
              y: 28,
              rotate: rotation + (index % 2 === 0 ? 2.5 : -2.5),
            }
      }
      whileInView={{ opacity: 1, y: 0, rotate: rotation }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.9, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      whileHover={
        reduceMotion
          ? undefined
          : {
              y: -6,
              boxShadow: '0 22px 38px -20px rgba(35, 59, 93, 0.55)',
              transition: { duration: 0.3, ease: 'easeOut' },
            }
      }
      className="w-[80%] max-w-[24rem] shrink-0 snap-center rounded-[6px] shadow-[0_14px_28px_-18px_rgba(35,59,93,0.45)]"
    >
      <figure className="relative rounded-[6px] bg-gradient-to-b from-blush-soft to-blush-deep p-2.5">
        <span
          aria-hidden="true"
          className="linen-grain pointer-events-none absolute inset-0 overflow-hidden rounded-[6px]"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-[5px] rounded-[4px] border border-gold-soft"
        />

        <div className="relative aspect-4/5 w-full overflow-hidden rounded-[3px]">
          {hasPhoto ? (
            <Image
              src={photo.src}
              alt={photo.alt}
              width={800}
              height={1000}
              loading="lazy"
              sizes="(min-width: 480px) 384px, 80vw"
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="photo-placeholder flex h-full w-full flex-col items-center justify-center gap-2 text-navy/45">
              <Camera aria-hidden="true" strokeWidth={1.5} className="size-7" />
              <span className="font-serif text-sm italic tracking-wide">Add photo</span>
            </div>
          )}
        </div>
      </figure>
    </motion.li>
  )
}
