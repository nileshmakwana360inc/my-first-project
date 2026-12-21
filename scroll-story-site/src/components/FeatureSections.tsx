import { useCallback, useLayoutEffect, useRef, useState } from 'react'
import { gsap, prefersReducedMotion } from '../lib/gsap'
import { scrollToElement } from '../lib/smoothScroll'
import VideoModal from './VideoModal'

const contactEmail = 'hello@aurelia-estates.com'

const categories = [
  {
    title: 'Space Planning',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
        <path d="M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z" />
      </svg>
    ),
  },
  {
    title: 'Custom Furniture',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
        <path d="M4 11V7a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4" />
        <path d="M3 11h18v6H3zM5 17v3M19 17v3" />
      </svg>
    ),
  },
  {
    title: 'Furniture Layouts',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
        <circle cx="7" cy="7" r="3" />
        <rect x="13" y="4" width="7" height="6" />
        <rect x="4" y="14" width="7" height="6" />
        <circle cx="17.5" cy="17" r="3" />
      </svg>
    ),
  },
]

export default function FeatureSections() {
  const rootRef = useRef<HTMLDivElement>(null)
  const [videoOpen, setVideoOpen] = useState(false)
  const closeVideo = useCallback(() => setVideoOpen(false), [])

  useLayoutEffect(() => {
    const root = rootRef.current
    if (!root || prefersReducedMotion()) return

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.feature').forEach((section) => {
        const stage = section.querySelector<HTMLElement>('.feature-stage')
        const media = section.querySelector<HTMLElement>('.feature-media')
        const copy = section.querySelector<HTMLElement>('.feature-copy')
        if (!stage || !media || !copy) return

        // The copy is fixed and fully visible the whole time — it never moves
        // and never fades. Only the backdrop scrolls, for exactly one image
        // height, instead of the banner's extended 3.6-viewport pin.
        gsap.set(copy, { autoAlpha: 1 })

        gsap
          .timeline({
            defaults: { ease: 'none' },
            scrollTrigger: {
              trigger: section,
              start: 'top top',
              end: () => `+=${Math.round(stage.offsetHeight)}`,
              pin: stage,
              anticipatePin: 1,
              scrub: true,
              invalidateOnRefresh: true,
            },
          })
          .fromTo(media, { yPercent: 12 }, { yPercent: -12, duration: 1 })

        // The three category boxes reveal one by one as the section arrives.
        // clearProps hands transform back to CSS so the hover slide still works.
        const boxes = section.querySelectorAll<HTMLElement>('.chapter-category')
        if (boxes.length) {
          gsap.from(boxes, {
            x: 40,
            autoAlpha: 0,
            duration: 0.55,
            stagger: 0.4,
            ease: 'power2.out',
            clearProps: 'transform,opacity,visibility',
            scrollTrigger: {
              trigger: section,
              start: 'top 85%',
              toggleActions: 'play none none none',
            },
          })
        }
      })
    }, root)

    return () => ctx.revert()
  }, [])

  const goTo = (event: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    event.preventDefault()
    const element = document.getElementById(id)
    if (element) scrollToElement(element)
  }

  return (
    <div ref={rootRef}>
      <section className="feature feature--about" id="about" aria-labelledby="about-title">
        <div className="feature-stage">
          <div
            className="feature-media"
            style={{ backgroundImage: 'url(/media/about-space.jpg)' }}
            role="img"
            aria-label="Warm contemporary interior with sculptural furniture"
          />
          <div className="feature-scrim" aria-hidden="true" />
          <div className="feature-inner">
            <div className="feature-copy feature-copy--split">
              <div className="feature-text">
                <p className="feature-label">About Aurelia</p>
                <h2 id="about-title">
                  We’re reimagining the way people live, one considered space at a time.
                </h2>
                <p className="feature-credit">Elena Martin, Founder</p>
              </div>
              <button
                className="chapter-play"
                type="button"
                onClick={() => setVideoOpen(true)}
                aria-label="Play the Aurelia film"
              >
                <span className="chapter-play-icon" aria-hidden="true" />
                <span className="sr-only">Play video</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="feature feature--work" id="project" aria-labelledby="work-title">
        <div className="feature-stage">
          <div
            className="feature-media"
            style={{ backgroundImage: 'url(/media/work-banner.jpg)' }}
            role="img"
            aria-label="Layered contemporary interior with warm finishes"
          />
          <div className="feature-scrim" aria-hidden="true" />
          <div className="feature-inner feature-inner--stack">
            <div className="feature-copy">
              <div className="feature-text">
                <p className="feature-label">Explore our work</p>
                <h2 id="work-title">See what we can do together.</h2>
                <a className="chapter-action" href={`mailto:${contactEmail}?subject=Projects`}>
                  <span>View all projects</span>
                </a>
              </div>
            </div>
            <nav className="chapter-categories feature-categories" aria-label="Project categories">
              {categories.map((category) => (
                <a
                  className="chapter-category"
                  href="#services"
                  key={category.title}
                  onClick={(event) => goTo(event, 'services')}
                >
                  <span className="chapter-category-icon" aria-hidden="true">
                    {category.icon}
                  </span>
                  <span className="chapter-category-label">{category.title}</span>
                </a>
              ))}
            </nav>
          </div>
        </div>
      </section>

      {videoOpen && (
        <VideoModal
          src="/media/video3.mp4"
          poster="/media/video3-poster.jpg"
          title="Aurelia Estates — inside the work"
          onClose={closeVideo}
        />
      )}
    </div>
  )
}
