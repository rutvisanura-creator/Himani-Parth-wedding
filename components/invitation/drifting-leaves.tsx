'use client'

import { useState, type CSSProperties } from 'react'

const PETAL_SOURCES = [
  '/images/petal-1.png',
  '/images/petal-2.png',
  '/images/petal-3.png',
  '/images/petal-4.png',
  '/images/petal-5.png',
  '/images/petal-6.png',
  '/images/petal-7.png',
  '/images/petal-8.png',
  '/images/petal-9.png',
  '/images/petal-10.png',
]
const LEAF_SOURCES = ['/images/leaf-1.png', '/images/leaf-2.png', '/images/leaf-3.png']

const TOTAL_DRIFTERS = 42
const MOBILE_DRIFTERS = 24
const PETAL_SHARE = 0.6
const CURVE_SHARE = 0.5

type Random = () => number

type Drifter = {
  generation: number
  src: string
  motion: 'curve' | 'straight'
  width: number
  left: number
  duration: number
  delay: number
  sway: number
  spin: number
  tilt: number
  opacity: number
}

function mulberry32(seed: number): Random {
  let state = seed
  return () => {
    state |= 0
    state = (state + 0x6d2b79f5) | 0
    let value = Math.imul(state ^ (state >>> 15), 1 | state)
    value = (value + Math.imul(value ^ (value >>> 7), 61 | value)) ^ value
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296
  }
}

function between(min: number, max: number, random: Random) {
  return min + (max - min) * random()
}

function pick<T>(items: readonly T[], random: Random): T {
  return items[Math.floor(random() * items.length)]
}

function createDrifter(
  random: Random,
  generation: number,
  startMidScreen: boolean,
  petalsOnly = false,
): Drifter {
  const sources = petalsOnly || random() < PETAL_SHARE ? PETAL_SOURCES : LEAF_SOURCES
  const motion = random() < CURVE_SHARE ? 'curve' : 'straight'
  const duration = motion === 'curve' ? between(14, 22, random) : between(8, 13, random)
  const swayDirection = random() < 0.5 ? -1 : 1
  const spinDirection = random() < 0.5 ? -1 : 1
  const tiltDirection = random() < 0.5 ? -1 : 1

  return {
    generation,
    src: pick(sources, random),
    motion,
    width: between(16, 48, random),
    left: between(0, 96, random),
    duration,
    delay: startMidScreen ? -duration * random() : 0,
    sway: swayDirection * between(20, 70, random),
    spin: spinDirection * between(120, 420, random),
    tilt: tiltDirection * between(15, 60, random),
    opacity: between(0.18, 0.38, random),
  }
}

function createInitialDrifters(): Drifter[] {
  return Array.from({ length: TOTAL_DRIFTERS }, (_, slot) =>
    createDrifter(mulberry32(slot + 1), 0, true, slot < MOBILE_DRIFTERS),
  )
}

export function DriftingLeaves() {
  const [drifters, setDrifters] = useState(createInitialDrifters)

  const respawnDrifter = (slot: number) => {
    setDrifters((current) =>
      current.map((drifter, index) =>
        index === slot
          ? createDrifter(Math.random, drifter.generation + 1, false, slot < MOBILE_DRIFTERS)
          : drifter,
      ),
    )
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden motion-reduce:hidden"
      style={{ perspective: '900px' }}
    >
      {drifters.map((drifter, slot) => (
        <span
          key={`${slot}-${drifter.generation}`}
          onAnimationIteration={() => respawnDrifter(slot)}
          className={`leaf-drift absolute -top-24 ${drifter.motion === 'curve' ? 'leaf-drift-curve' : 'leaf-drift-straight'} ${slot >= MOBILE_DRIFTERS ? 'mobile-drifter-hidden' : ''}`}
          style={
            {
              left: `${drifter.left}%`,
              width: `${drifter.width}px`,
              animationDuration: `${drifter.duration}s`,
              animationDelay: `${drifter.delay}s`,
              '--sway': `${drifter.sway}px`,
              '--spin': `${drifter.spin}deg`,
              '--tilt': `${drifter.tilt}deg`,
              '--max-opacity': drifter.opacity,
            } as CSSProperties
          }
        >
          {/* eslint-disable-next-line @next/next/no-img-element -- each cut-out has its own aspect ratio, so height must follow the file */}
          <img src={drifter.src} alt="" className="block h-auto w-full" />
        </span>
      ))}
    </div>
  )
}
