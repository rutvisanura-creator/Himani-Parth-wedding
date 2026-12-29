'use client'

import Image from 'next/image'
import { motion, useReducedMotion } from 'framer-motion'

const BIRD_DURATION_MS = 5850

export function BirdFlight() {
  const reduceMotion = useReducedMotion()
  if (reduceMotion) return null

  return (
    <motion.div
      aria-hidden="true"
      initial={{ x: '-30vw', y: 0, opacity: 0 }}
      animate={{ x: '125vw', y: [0, -28, 6, -12], opacity: [0, 1, 1, 0] }}
      transition={{ duration: BIRD_DURATION_MS / 1000, ease: 'linear', delay: 0.2 }}
      className="pointer-events-none absolute top-[24%] left-0 z-0 w-28"
    >
      <Image
        src="/images/bird.png"
        alt=""
        width={1536}
        height={1024}
        className="h-auto w-full"
      />
    </motion.div>
  )
}
