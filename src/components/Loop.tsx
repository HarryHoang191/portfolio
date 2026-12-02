import { useEffect, useRef, useState } from 'react'
import { prefersReducedMotion, useNearView } from './hooks'

const AV1 = 'video/mp4; codecs="av01.0.05M.08"'

/**
 * A product loop. Nothing but the poster is fetched until the card is about a screen away;
 * it plays only while on screen, and stays paused for people who ask for less motion.
 * `src` is the path without extension: .av1.mp4, .mp4 and .webp sit next to each other.
 */
export function Loop({ src, label, eager = false }: { src: string; label: string; eager?: boolean }) {
  const [ref, near] = useNearView<HTMLDivElement>('100% 0px')
  const [visibleRef, visible] = useNearView<HTMLVideoElement>('0px', 0.35)
  const [load, setLoad] = useState(eager)
  const [wanted, setWanted] = useState(() => !prefersReducedMotion())
  const [playing, setPlaying] = useState(false)
  const video = useRef<HTMLVideoElement | null>(null)

  useEffect(() => {
    if (near) setLoad(true)
  }, [near])

  useEffect(() => {
    const v = video.current
    if (!v || !load) return
    if (visible && wanted) v.play().catch(() => setPlaying(false))
    else v.pause()
  }, [visible, wanted, load])

  return (
    <div ref={ref} style={{ position: 'absolute', inset: 0 }}>
      <video
        ref={(el) => {
          video.current = el
          visibleRef.current = el
        }}
        muted
        loop
        playsInline
        preload="none"
        poster={load ? `${src}.webp` : undefined}
        aria-label={label}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      >
        {load && (
          <>
            <source src={`${src}.av1.mp4`} type={AV1} />
            <source src={`${src}.mp4`} type="video/mp4" />
          </>
        )}
      </video>
      <button
        type="button"
        className="demo-toggle"
        aria-label={playing ? `Pause the ${label} loop` : `Play the ${label} loop`}
        onClick={(e) => {
          e.preventDefault()
          e.stopPropagation()
          setLoad(true)
          setWanted(!playing)
        }}
      >
        {playing ? (
          <svg viewBox="0 0 12 12" aria-hidden>
            <rect x="1.5" y="1" width="3.2" height="10" rx="0.8" />
            <rect x="7.3" y="1" width="3.2" height="10" rx="0.8" />
          </svg>
        ) : (
          <svg viewBox="0 0 12 12" aria-hidden>
            <path d="M2.5 1.2v9.6a.6.6 0 0 0 .92.5l7.3-4.8a.6.6 0 0 0 0-1L3.42.7a.6.6 0 0 0-.92.5z" />
          </svg>
        )}
      </button>
    </div>
  )
}
