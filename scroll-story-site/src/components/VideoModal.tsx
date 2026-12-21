import { useCallback, useEffect, useLayoutEffect, useRef } from 'react'
import { gsap, prefersReducedMotion } from '../lib/gsap'
import { lockScroll, unlockScroll } from '../lib/smoothScroll'

type VideoModalProps = {
  src: string
  poster: string
  title: string
  onClose: () => void
}

export default function VideoModal({ src, poster, title, onClose }: VideoModalProps) {
  const overlayRef = useRef<HTMLDivElement>(null)
  const frameRef = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)

  useLayoutEffect(() => {
    const overlay = overlayRef.current
    const frame = frameRef.current
    if (!overlay || !frame) return

    if (prefersReducedMotion()) {
      closeRef.current?.focus()
      return
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        overlay,
        { autoAlpha: 0 },
        {
          autoAlpha: 1,
          duration: 0.3,
          ease: 'power2.out',
          onComplete: () => closeRef.current?.focus(),
        },
      )
      gsap.fromTo(
        frame,
        { autoAlpha: 0, y: 24, scale: 0.98 },
        { autoAlpha: 1, y: 0, scale: 1, duration: 0.6, ease: 'power3.out' },
      )
    }, overlay)

    return () => ctx.revert()
  }, [])

  useEffect(() => {
    const previousFocus = document.activeElement as HTMLElement | null
    const video = videoRef.current

    lockScroll()
    video?.play().catch(() => {
      // Autoplay can be blocked; the native controls remain available.
    })

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
        return
      }
      if ([' ', 'PageDown', 'PageUp', 'ArrowUp', 'ArrowDown'].includes(event.key)) {
        event.preventDefault()
      }
    }

    window.addEventListener('keydown', onKeyDown)

    return () => {
      window.removeEventListener('keydown', onKeyDown)
      video?.pause()
      unlockScroll()
      if (previousFocus && document.contains(previousFocus)) previousFocus.focus()
    }
  }, [onClose])

  const onBackdropClick = useCallback(
    (event: React.MouseEvent<HTMLDivElement>) => {
      if (event.target === event.currentTarget) onClose()
    },
    [onClose],
  )

  return (
    <div
      className="video-modal"
      ref={overlayRef}
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={onBackdropClick}
    >
      <div className="video-modal-inner">
        <div className="video-modal-bar">
          <p className="video-modal-title">{title}</p>
          <button
            className="video-modal-close"
            type="button"
            onClick={onClose}
            ref={closeRef}
            aria-label="Close video"
          >
            <span>Close</span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
          </button>
        </div>

        <div className="video-modal-frame" ref={frameRef}>
          <video
            className="video-modal-video"
            ref={videoRef}
            src={src}
            poster={poster}
            controls
            playsInline
            preload="auto"
          />
        </div>

        <p className="video-modal-hint">Press Esc or click outside to close</p>
      </div>
    </div>
  )
}
