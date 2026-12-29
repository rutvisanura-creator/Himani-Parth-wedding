'use client'

import Image from 'next/image'
import { motion, type Variants } from 'framer-motion'
import { COUPLE, INTRO_TEXT } from '@/lib/invitation-data'
import { BirdFlight } from './bird-flight'
import { GoldDivider } from './section-divider'

const stagger: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.3, delayChildren: 0.3 } },
}

const rise: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 1, ease: [0.22, 1, 0.36, 1] },
  },
}

const HERO_MASK =
  '[mask-image:linear-gradient(to_bottom,transparent,black_35%)] [-webkit-mask-image:linear-gradient(to_bottom,transparent,black_35%)]'

type IntroProps = {
  onSkip: () => void
  transitionMs: number
}

export function Intro({ onSkip, transitionMs }: IntroProps) {
  return (
    <motion.section
      onClick={onSkip}
      exit={{ opacity: 0, filter: 'blur(16px)', scale: 1.04 }}
      transition={{ duration: transitionMs / 1000, ease: 'easeInOut' }}
      style={{ willChange: 'filter, opacity', backfaceVisibility: 'hidden' }}
      className="fixed inset-0 flex h-dvh flex-col items-center overflow-hidden px-6 text-center text-navy"
    >
      <h1 className="sr-only">Wedding invitation for Himani Sanura and Parth Umra</h1>

      <div aria-hidden="true" className="pointer-events-none absolute bottom-0 left-1/2 h-[55dvh] w-screen -translate-x-1/2">
        <Image
          src="/images/hero-landscape.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className={`object-cover object-bottom ${HERO_MASK}`}
        />
      </div>

      <Image
        src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/f355fea5-7578-4bb9-b81f-83f17a9aea2f-sLrLsIJDch5xAJZ7QWYkpBhpzLdaIJ.png"
        alt=""
        width={2180}
        height={720}
        priority
        className="pointer-events-none absolute inset-x-0 top-0 mx-auto h-auto w-full max-w-xs"
      />
      <BirdFlight />

      <motion.div
        variants={stagger}
        initial="hidden"
        animate="visible"
        className="relative z-10 flex flex-1 flex-col items-center justify-center pt-28 pb-[36dvh]"
      >
        <motion.p variants={rise} className="font-serif text-sm tracking-[0.18em]">
          {INTRO_TEXT.blessing}
        </motion.p>
        <motion.p variants={rise} className="mt-3 font-serif text-lg italic">
          {INTRO_TEXT.togetherWith}
        </motion.p>

        <motion.p variants={rise} className="mt-8 font-script text-6xl leading-none">
          {COUPLE.bride.name}
        </motion.p>
        <motion.p variants={rise} className="mt-3 max-w-xs font-serif text-sm leading-relaxed tracking-wide">
          {COUPLE.bride.parents}
        </motion.p>

        <motion.div variants={rise} className="my-6 flex w-full max-w-xs justify-center">
          <GoldDivider />
        </motion.div>

        <motion.p variants={rise} className="font-script text-6xl leading-none">
          {COUPLE.groom.name}
        </motion.p>
        <motion.p variants={rise} className="mt-3 max-w-xs font-serif text-sm leading-relaxed tracking-wide">
          {COUPLE.groom.parents}
        </motion.p>

        <motion.p variants={rise} className="mt-10 font-serif text-lg italic">
          {INTRO_TEXT.closing}
        </motion.p>
      </motion.div>
    </motion.section>
  )
}
