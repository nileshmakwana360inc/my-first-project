import { useLayoutEffect, useRef, useState } from 'react'
import { gsap, prefersReducedMotion } from '../lib/gsap'

export function NewsletterSection() {
  const root = useRef<HTMLElement>(null)
  const [submitted, setSubmitted] = useState(false)
  const [frequency, setFrequency] = useState('Monthly')

  useLayoutEffect(() => {
    if (!root.current) return

    if (prefersReducedMotion()) {
      root.current.querySelectorAll<HTMLElement>('[data-reveal]').forEach((el) => {
        el.style.opacity = '1'
        el.style.transform = 'none'
      })
      return
    }

    const ctx = gsap.context(() => {
      gsap.set('[data-reveal]', { autoAlpha: 0, y: 36 })
      gsap.to('[data-reveal]', {
        autoAlpha: 1,
        y: 0,
        duration: 1.05,
        ease: 'expo.out',
        stagger: 0.14,
        clearProps: 'transform,opacity,visibility',
        scrollTrigger: {
          trigger: root.current,
          start: 'top 78%',
          once: true,
        },
      })
    }, root)

    return () => ctx.revert()
  }, [])

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSubmitted(true)
  }

  return (
    <section className="nl-section" id="newsletter" aria-labelledby="newsletter-title" ref={root}>
      <div className="nl-wrap">
        <div className="nl-media" data-reveal aria-hidden="true">
          <img src="/media/work-banner.jpg" alt="" loading="lazy" />
          <div className="nl-media-overlay" />
        </div>

        <div className="nl-content">
          <p className="feature-label" data-reveal>Newsletter</p>
          <h2 className="nl-title" id="newsletter-title" data-reveal>
            Quiet inspiration, delivered to your inbox.
          </h2>
          <p className="nl-lead" data-reveal>
            Notes on interiors, materials, and the art of living well—shared with care.
          </p>

          <ul className="nl-points" data-reveal>
            <li>Seasonal design notes</li>
            <li>New projects and studio stories</li>
            <li>Considered living, no noise</li>
          </ul>

          {!submitted ? (
            <form className="nl-form" onSubmit={onSubmit} data-reveal>
              <div className="nl-field">
                <span className="nl-field-label">Frequency</span>
                <div className="nl-radios" role="radiogroup" aria-label="Frequency">
                  {['Weekly', 'Bi-weekly', 'Monthly'].map((option) => (
                    <label className={`nl-radio${frequency === option ? ' is-active' : ''}`} key={option}>
                      <input
                        type="radio"
                        name="frequency"
                        value={option}
                        checked={frequency === option}
                        onChange={() => setFrequency(option)}
                      />
                      <span className="nl-radio-mark" aria-hidden="true" />
                      <span className="nl-radio-text">{option}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="nl-row">
                <label className="nl-field">
                  <span className="nl-field-label">Name</span>
                  <input className="nl-input" type="text" name="name" placeholder="Your name" autoComplete="name" />
                </label>
                <label className="nl-field">
                  <span className="nl-field-label">Email address</span>
                  <input className="nl-input" type="email" name="email" placeholder="Your email" autoComplete="email" required />
                </label>
              </div>

              <button className="nl-submit" type="submit">
                <span>Subscribe</span>
              </button>
            </form>
          ) : (
            <div className="nl-success" data-reveal aria-live="polite">
              <p className="nl-success-title">Thank you.</p>
              <p className="nl-success-text">You’re on the list. We’ll be in touch soon.</p>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
