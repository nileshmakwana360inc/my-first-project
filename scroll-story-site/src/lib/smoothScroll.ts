import Lenis from 'lenis'
import { gsap, ScrollTrigger, prefersReducedMotion } from './gsap'

type ScrollTarget = HTMLElement | number
type ScrollOptions = { offset?: number; duration?: number }

let lenis: Lenis | null = null
let dispose: (() => void) | null = null

/**
 * Lenis drives the wheel, GSAP's ticker drives Lenis, and every Lenis scroll
 * updates ScrollTrigger. One clock keeps the pinned chapters and the film in
 * sync with each other.
 */
export function initSmoothScroll(): Lenis | null {
  if (lenis) return lenis

  if (prefersReducedMotion()) return null

  lenis = new Lenis({
    autoRaf: false,
    duration: 1.15,
    easing: (t: number) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    syncTouch: false,
    touchMultiplier: 1.4,
    wheelMultiplier: 1,
  })

  const onScroll = () => ScrollTrigger.update()
  const raf = (time: number) => lenis?.raf(time * 1000)

  lenis.on('scroll', onScroll)
  gsap.ticker.add(raf)
  gsap.ticker.lagSmoothing(0)

  dispose = () => {
    lenis?.off('scroll', onScroll)
    gsap.ticker.remove(raf)
    lenis?.destroy()
    lenis = null
    dispose = null
  }

  return lenis
}

export function destroySmoothScroll(): void {
  dispose?.()
}

/** Used by modal overlays so Lenis and native scrolling both stop. */
export function lockScroll(): void {
  lenis?.stop()
  document.body.classList.add('is-video-modal-open')
}

export function unlockScroll(): void {
  lenis?.start()
  document.body.classList.remove('is-video-modal-open')
}

export function scrollToElement(target: ScrollTarget, options: ScrollOptions = {}): void {
  const { offset = 0, duration = 1.15 } = options

  // A pinned element reports a fixed rect, so use its trigger start instead.
  if (typeof target !== 'number') {
    const pinned = ScrollTrigger.getAll().find((trigger) => trigger.trigger === target && trigger.pin)
    if (pinned) {
      scrollToElement(pinned.start + 1, { offset: 0, duration })
      return
    }
  }

  if (lenis) {
    lenis.scrollTo(target, { offset, duration })
    return
  }

  if (typeof target === 'number') {
    window.scrollTo({ top: target + offset, behavior: 'smooth' })
    return
  }

  target.scrollIntoView({ behavior: 'smooth', block: 'start' })
}
