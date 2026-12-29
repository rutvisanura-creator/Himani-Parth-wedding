'use client'

import { Volume2, VolumeX } from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'

const AUDIO_SRC = '/audio/wedding-invite.mp3'
const UNLOCK_EVENTS = ['pointerdown', 'keydown', 'touchstart', 'wheel'] as const

export function BackgroundAudio() {
  const audioRef = useRef<HTMLAudioElement>(null)
  const wantsSoundRef = useRef(true)
  const [isPlaying, setIsPlaying] = useState(false)

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    let disposed = false
    let listenersRegistered = false

    function unlockOnGesture() {
      void startPlayback()
    }

    const removeListeners = () => {
      UNLOCK_EVENTS.forEach((eventName) => window.removeEventListener(eventName, unlockOnGesture))
      listenersRegistered = false
    }

    const registerListeners = () => {
      if (disposed || listenersRegistered) return
      listenersRegistered = true
      UNLOCK_EVENTS.forEach((eventName) =>
        window.addEventListener(eventName, unlockOnGesture, { once: true, passive: true }),
      )
    }

    const startPlayback = async () => {
      if (!wantsSoundRef.current) return false
      try {
        audio.muted = false
        await audio.play()
        if (!disposed) setIsPlaying(true)
        removeListeners()
        return true
      } catch {
        if (!disposed) setIsPlaying(false)
        return false
      }
    }

    void startPlayback().then((started) => {
      if (!started) registerListeners()
    })

    return () => {
      disposed = true
      removeListeners()
    }
  }, [])

  const toggleSound = useCallback(() => {
    const audio = audioRef.current
    if (!audio) return

    if (isPlaying) {
      wantsSoundRef.current = false
      audio.muted = true
      setIsPlaying(false)
      return
    }

    wantsSoundRef.current = true
    audio.muted = false
    void audio
      .play()
      .then(() => setIsPlaying(true))
      .catch(() => setIsPlaying(false))
  }, [isPlaying])

  return (
    <>
      <audio ref={audioRef} src={AUDIO_SRC} loop preload="auto" aria-hidden="true" />
      <div className="pointer-events-none fixed inset-x-0 top-0 z-50 mx-auto flex w-full max-w-[480px] justify-end px-4 pt-4">
        <button
          type="button"
          onClick={toggleSound}
          aria-label={isPlaying ? 'Mute background music' : 'Play background music'}
          aria-pressed={isPlaying}
          className="pointer-events-auto relative flex size-9 items-center justify-center rounded-full border border-gold bg-paper/85 text-navy shadow-[0_8px_18px_-12px_rgba(35,59,93,0.5)] backdrop-blur-sm transition-colors before:absolute before:-inset-1 before:content-[''] hover:bg-navy hover:text-paper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
        >
          {isPlaying ? (
            <Volume2 aria-hidden="true" strokeWidth={1.5} className="size-4" />
          ) : (
            <VolumeX aria-hidden="true" strokeWidth={1.5} className="size-4" />
          )}
        </button>
      </div>
    </>
  )
}
