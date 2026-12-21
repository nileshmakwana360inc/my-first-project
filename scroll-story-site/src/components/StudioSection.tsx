import { useLayoutEffect, useRef } from 'react'
import { gsap, prefersReducedMotion } from '../lib/gsap'

const principles = [
  {
    number: '01',
    title: 'Listen first',
    text: 'Every home begins with the people who live in it—their habits, light, and quiet rituals.',
  },
  {
    number: '02',
    title: 'Edit with care',
    text: 'We keep what matters and let the rest fall away, so a room can breathe.',
  },
  {
    number: '03',
    title: 'Make it last',
    text: 'Honest materials and patient craft give a space a life well beyond a trend.',
  },
]

export function StudioSection() {
  const root = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    if (!root.current || prefersReducedMotion()) return

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root.current,
          start: 'top 72%',
          once: true,
        },
      })

      tl.from('.studio-kicker', { autoAlpha: 0, y: 24, duration: 0.7, ease: 'expo.out' })
        .from(
          '.studio-line > span',
          {
            yPercent: 115,
            duration: 1.05,
            ease: 'expo.out',
            stagger: 0.12,
          },
          '-=0.35',
        )
        .from(
          '.studio-photo-main img',
          { scale: 1.12, autoAlpha: 0, duration: 1.3, ease: 'expo.out' },
          '-=0.8',
        )
        .from(
          '.studio-photo-small',
          { x: 60, autoAlpha: 0, duration: 1, ease: 'expo.out' },
          '-=0.9',
        )
        .from(
          '.studio-principle',
          { x: 36, autoAlpha: 0, duration: 0.8, ease: 'expo.out', stagger: 0.16 },
          '-=0.7',
        )
        .fromTo(
          '.studio-rule',
          { scaleX: 0, transformOrigin: 'left center' },
          { scaleX: 1, duration: 1.1, ease: 'expo.out' },
          '-=1.1',
        )

      gsap.to('.studio-seal', {
        rotation: 120,
        ease: 'none',
        scrollTrigger: {
          trigger: root.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1,
        },
      })
    }, root)

    return () => ctx.revert()
  }, [])

  return (
    <section className="studio-section" id="studio" aria-labelledby="studio-title" ref={root}>
      <div className="studio-wrap">
        <div className="studio-kicker">
          <span className="feature-label">The studio</span>
          <span className="studio-index">01 / 03</span>
        </div>

        <h2 className="studio-title" id="studio-title">
          <span className="studio-line"><span>We design for</span></span>
          <span className="studio-line"><span>the life inside.</span></span>
        </h2>

        <div className="studio-grid">
          <div className="studio-media">
            <div className="studio-photo-main">
              <img src="/media/about-space.jpg" alt="A quiet, considered interior" loading="lazy" />
            </div>
            <div className="studio-photo-small">
              <img src="/media/team-3.jpg" alt="A detail from the studio" loading="lazy" />
            </div>
            <div className="studio-seal" aria-hidden="true">
              <svg viewBox="0 0 120 120" fill="none">
                <defs>
                  <path id="sealPath" d="M60,60 m-42,0 a42,42 0 1,1 84,0 a42,42 0 1,1 -84,0" />
                </defs>
                <circle cx="60" cy="60" r="42" stroke="currentColor" strokeWidth="0.6" opacity="0.35" />
                <text fill="currentColor" fontSize="8.5" letterSpacing="2.4">
                  <textPath href="#sealPath">AURELIA ESTATES · CONSIDERED INTERIORS · </textPath>
                </text>
              </svg>
            </div>
          </div>

          <div className="studio-content">
            <p className="studio-intro">
              Good interiors are not about filling space. They are about making room—for
              light, for routine, for the small moments that make a house yours.
            </p>

            <div className="studio-rule" />

            <div className="studio-principles">
              {principles.map((principle) => (
                <article className="studio-principle" key={principle.number}>
                  <span className="studio-principle-number">{principle.number}</span>
                  <div>
                    <h3>{principle.title}</h3>
                    <p>{principle.text}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
