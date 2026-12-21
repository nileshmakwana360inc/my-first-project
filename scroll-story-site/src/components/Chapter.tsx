import { useLayoutEffect, useRef } from 'react'
import { gsap, prefersReducedMotion } from '../lib/gsap'
import type { Chapter as ChapterData } from '../data/chapters'

type Props = {
  chapter: ChapterData
  index: number
  onProgress?: (index: number, progress: number) => void
}

export default function Chapter({ chapter, index, onProgress }: Props) {
  const rootRef = useRef<HTMLElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const mediaRef = useRef<HTMLDivElement>(null)
  const barRef = useRef<HTMLSpanElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const copyRef = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const root = rootRef.current
    const stage = stageRef.current
    const media = mediaRef.current
    const copy = copyRef.current
    if (!root || !stage || !media || !copy || prefersReducedMotion()) return

    const video = videoRef.current
    let target = 0
    let current = 0
    let maxTime = 0
    let seeking = false

    const readDuration = () => {
      const duration = video?.duration
      maxTime = duration && Number.isFinite(duration) && duration > 0 ? duration - 0.02 : 0
    }

    const markReady = () => video?.classList.add('is-ready')

    // Same follow as the reference walkthrough: the playhead eases toward the
    // scroll position, snaps when it is close, and stops dead when scrolling
    // stops. Seeks are never queued, so the picture stays clean.
    const seekTo = (time: number) => {
      if (!video || seeking || video.seeking || video.readyState < 2 || !maxTime) return
      const snap = time === 0 || time === maxTime
      if (Math.abs(time - video.currentTime) < (snap ? 0.001 : 0.06)) return
      seeking = true
      try {
        video.currentTime = Math.max(0, Math.min(maxTime, time))
      } catch {
        seeking = false
      }
    }

    const tick = () => {
      if (!video || !maxTime) return
      const diff = target - current
      current = Math.abs(diff) < 0.02 ? target : current + diff * 0.2
      seekTo(current)
    }

    const onSeeked = () => {
      seeking = false
      tick()
    }

    video?.addEventListener('loadeddata', markReady)
    video?.addEventListener('loadedmetadata', readDuration)
    video?.addEventListener('seeked', onSeeked)
    video?.pause()
    if (video && video.readyState >= 2) markReady()
    if (video && video.readyState >= 1) readDuration()

    gsap.ticker.add(tick)

    const ctx = gsap.context(() => {
      const timeline = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: root,
          start: 'top top',
          end: () =>
            `+=${Math.round(window.innerHeight * (window.innerWidth < 768 ? 2.6 : 3.6))}`,
          pin: stage,
          anticipatePin: 1,
          scrub: true,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            target = self.progress * maxTime
            onProgress?.(index, self.progress)
            if (barRef.current) gsap.set(barRef.current, { scaleX: self.progress })
          },
        },
      })

      // The copy never moves: it fades early as the walk begins and returns on
      // scroll-up. A gentle push-in lands on the final frame, like the reference
      // walkthrough; the dummy tween keeps the timeline one unit long.
      gsap.set(copy, { autoAlpha: 1 })
      const timelineLength = { value: 0 }
      timeline
        .fromTo(copy, { autoAlpha: 1 }, { autoAlpha: 0, duration: 0.18 }, 0)
        .fromTo(media, { scale: 1 }, { scale: 1.02, duration: 0.12 }, 0.88)
        .to(timelineLength, { value: 1, duration: 1 }, 0)
    }, root)

    return () => {
      ctx.revert()
      gsap.ticker.remove(tick)
      video?.removeEventListener('loadeddata', markReady)
      video?.removeEventListener('loadedmetadata', readDuration)
      video?.removeEventListener('seeked', onSeeked)
    }
  }, [index, onProgress])

  return (
    <section
      className="chapter"
      id={chapter.id}
      ref={rootRef}
      aria-labelledby={`${chapter.id}-title`}
    >
      <div className="chapter-stage" ref={stageRef}>
        <div
          className="chapter-media"
          ref={mediaRef}
          style={{ backgroundImage: `url(${chapter.backgroundImage})` }}
          role="img"
          aria-label={chapter.backgroundAlt}
        >
          {chapter.video && (
            <video
              ref={videoRef}
              className="chapter-video"
              poster={chapter.video.poster}
              muted
              playsInline
              preload="auto"
              tabIndex={-1}
              aria-hidden="true"
              disablePictureInPicture
            >
              <source src={chapter.video.src} type="video/mp4" />
            </video>
          )}
        </div>

        <div className="chapter-scrim" aria-hidden="true" />

        <div className="chapter-copy-wrap">
          <div className="chapter-copy" ref={copyRef}>
            <p className="chapter-kicker">{chapter.welcome}</p>
            <h2 id={`${chapter.id}-title`}>{chapter.title}</h2>
            <p className="chapter-description">{chapter.description}</p>
          </div>
        </div>

        <div className="chapter-progress" aria-hidden="true">
          <span ref={barRef} />
        </div>
      </div>
    </section>
  )
}
