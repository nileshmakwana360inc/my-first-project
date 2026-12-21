import { useLayoutEffect, useRef } from 'react'
import { gsap, prefersReducedMotion } from '../lib/gsap'

const steps = [
  {
    number: '01',
    title: 'Discover',
    text: 'We begin with conversation—how you live, what you love, and what you want the room to feel like.',
  },
  {
    number: '02',
    title: 'Draw',
    text: 'Plans, materials, and light come together slowly, until the idea has a shape you can walk through.',
  },
  {
    number: '03',
    title: 'Deliver',
    text: 'We stay close to every detail, from the first sketch to the moment the home finally feels like yours.',
  },
]

export function ProjectApproachSection() {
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

      tl.from('.approach-kicker', { autoAlpha: 0, y: 24, duration: 0.7, ease: 'expo.out' })
        .from(
          '.approach-line > span',
          {
            yPercent: 115,
            duration: 1.05,
            ease: 'expo.out',
            stagger: 0.12,
          },
          '-=0.35',
        )
        .from(
          '.approach-photo-main img',
          { scale: 1.12, autoAlpha: 0, duration: 1.3, ease: 'expo.out' },
          '-=0.8',
        )
        .from(
          '.approach-photo-small',
          { x: 60, autoAlpha: 0, duration: 1, ease: 'expo.out' },
          '-=0.9',
        )
        .from(
          '.approach-step',
          { x: 36, autoAlpha: 0, duration: 0.8, ease: 'expo.out', stagger: 0.16 },
          '-=0.7',
        )
        .fromTo(
          '.approach-rule',
          { scaleX: 0, transformOrigin: 'left center' },
          { scaleX: 1, duration: 1.1, ease: 'expo.out' },
          '-=1.1',
        )

      gsap.to('.approach-seal', {
        rotation: -120,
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
    <section className="approach-section" id="approach" aria-labelledby="approach-title" ref={root}>
      <div className="approach-wrap">
        <div className="approach-kicker">
          <span className="feature-label">Our approach</span>
          <span className="approach-index">01 / 03</span>
        </div>

        <h2 className="approach-title" id="approach-title">
          <span className="approach-line"><span>From first thought</span></span>
          <span className="approach-line"><span>to a felt home.</span></span>
        </h2>

        <div className="approach-grid">
          <div className="approach-media">
            <div className="approach-photo-main">
              <img src="/media/about-space.jpg" alt="A calm interior in progress" loading="lazy" />
            </div>
            <div className="approach-photo-small">
              <img src="/media/new-home-2.jpg" alt="A quiet courtyard home" loading="lazy" />
            </div>
            <div className="approach-seal" aria-hidden="true">
              <svg viewBox="0 0 120 120" fill="none">
                <defs>
                  <path id="approachSealPath" d="M60,60 m-42,0 a42,42 0 1,1 84,0 a42,42 0 1,1 -84,0" />
                </defs>
                <circle cx="60" cy="60" r="42" stroke="currentColor" strokeWidth="0.6" opacity="0.35" />
                <text fill="currentColor" fontSize="8.5" letterSpacing="2.4">
                  <textPath href="#approachSealPath">AURELIA ESTATES · PROJECTS · CONSIDERED LIVING · </textPath>
                </text>
              </svg>
            </div>
          </div>

          <div className="approach-content">
            <p className="approach-intro">
              A project is not a straight line. It is a series of small, careful decisions that
              slowly make a place feel inevitable.
            </p>

            <div className="approach-rule" />

            <div className="approach-steps">
              {steps.map((step) => (
                <article className="approach-step" key={step.number}>
                  <span className="approach-step-number">{step.number}</span>
                  <div>
                    <h3>{step.title}</h3>
                    <p>{step.text}</p>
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
