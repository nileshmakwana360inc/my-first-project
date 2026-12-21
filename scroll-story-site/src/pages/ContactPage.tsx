import { useLayoutEffect, useRef, useState } from 'react'
import { gsap, prefersReducedMotion } from '../lib/gsap'
import {
  buildContactMailto,
  CONTACT_EMAIL,
  sendContact,
  type ContactPayload,
  type ContactSendResult,
} from '../lib/contact'

const interests = ['A new home', 'Interior design', 'A conversation', 'Something else']

type SendStatus = 'idle' | 'sending' | ContactSendResult | 'error'

export default function ContactPage() {
  const root = useRef<HTMLDivElement>(null)
  const [status, setStatus] = useState<SendStatus>('idle')
  const [interest, setInterest] = useState(interests[0])
  const [mailtoLink, setMailtoLink] = useState('')

  useLayoutEffect(() => {
    if (!root.current || prefersReducedMotion()) return

    const ctx = gsap.context(() => {
      gsap.set('.contact-hero-copy > *', { autoAlpha: 0, y: 34 })
      gsap.to('.contact-hero-copy > *', {
        autoAlpha: 1,
        y: 0,
        duration: 1.05,
        ease: 'expo.out',
        stagger: 0.12,
        delay: 0.1,
        clearProps: 'transform,opacity,visibility',
      })

      gsap.from('.contact-details > *', {
        autoAlpha: 0,
        y: 32,
        duration: 0.9,
        ease: 'expo.out',
        stagger: 0.12,
        clearProps: 'transform,opacity,visibility',
        scrollTrigger: {
          trigger: '.contact-main',
          start: 'top 78%',
          once: true,
        },
      })

      gsap.from('.contact-form-panel', {
        autoAlpha: 0,
        y: 46,
        duration: 1,
        ease: 'expo.out',
        clearProps: 'transform,opacity,visibility',
        scrollTrigger: {
          trigger: '.contact-form-panel',
          start: 'top 82%',
          once: true,
        },
      })
    }, root)

    return () => ctx.revert()
  }, [])

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const data = new FormData(event.currentTarget)
    const payload: ContactPayload = {
      name: String(data.get('name') ?? '').trim(),
      email: String(data.get('email') ?? '').trim(),
      interest: String(data.get('interest') ?? interest),
      message: String(data.get('message') ?? '').trim(),
    }

    const mailto = buildContactMailto(payload)
    setMailtoLink(mailto)
    setStatus('sending')

    try {
      const result = await sendContact(payload, mailto)
      setStatus(result)
    } catch {
      setStatus('error')
    }
  }

  return (
    <div className="contact-page" ref={root}>
      <section className="contact-hero" aria-labelledby="contact-hero-title">
        <div className="contact-hero-inner">
          <div className="contact-hero-copy">
            <p className="feature-label">Contact us</p>
            <h1 id="contact-hero-title">Let’s begin with a conversation.</h1>
            <p className="contact-hero-lead">
              Tell us about your home, your ideas, or simply where you are in the process.
              We would love to hear from you.
            </p>
          </div>
          <div className="contact-hero-media">
            <img src="/media/new-home-3.jpg" alt="A calm interior with soft natural light" />
          </div>
        </div>
      </section>

      <section className="contact-main" id="contact-form-section" aria-labelledby="contact-form-title">
        <div className="contact-main-inner">
          <div className="contact-details">
            <p className="feature-label">Get in touch</p>
            <h2 id="contact-form-title">Tell us what you are imagining.</h2>
            <p className="contact-details-lead">
              A few lines are enough to start. We usually reply within two working days.
            </p>

            <div className="contact-detail-list">
              <div className="contact-detail">
                <span className="contact-detail-label">Email</span>
                <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
              </div>
              <div className="contact-detail">
                <span className="contact-detail-label">Studio</span>
                <span>Aurelia Estates, Ahmedabad</span>
              </div>
              <div className="contact-detail">
                <span className="contact-detail-label">Hours</span>
                <span>Monday – Friday, 10:00 – 18:00</span>
              </div>
            </div>
          </div>

          <div className="contact-form-panel">
            {status === 'idle' || status === 'sending' ? (
              <form className="contact-form" onSubmit={onSubmit}>
                <div className="contact-field-row">
                  <label className="contact-field">
                    <span className="contact-field-label">Your name</span>
                    <input
                      className="contact-input"
                      type="text"
                      name="name"
                      placeholder="Your name"
                      autoComplete="name"
                      required
                    />
                  </label>
                  <label className="contact-field">
                    <span className="contact-field-label">Email address</span>
                    <input
                      className="contact-input"
                      type="email"
                      name="email"
                      placeholder="you@example.com"
                      autoComplete="email"
                      required
                    />
                  </label>
                </div>

                <label className="contact-field">
                  <span className="contact-field-label">I am interested in</span>
                  <select
                    className="contact-input contact-select"
                    name="interest"
                    value={interest}
                    onChange={(event) => setInterest(event.target.value)}
                  >
                    {interests.map((option) => (
                      <option value={option} key={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="contact-field">
                  <span className="contact-field-label">Your message</span>
                  <textarea
                    className="contact-input contact-textarea"
                    name="message"
                    placeholder="Tell us a little about your project..."
                    rows={5}
                    required
                  />
                </label>

                <button className="contact-submit" type="submit" disabled={status === 'sending'}>
                  <span>{status === 'sending' ? 'Sending…' : 'Send message'}</span>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true">
                    <path d="M5 12h14m-6-6 6 6-6 6" />
                  </svg>
                </button>
              </form>
            ) : (
              <div
                className={`contact-success${status === 'error' ? ' is-error' : ''}`}
                aria-live="polite"
              >
                <span className="contact-success-mark" aria-hidden="true">✦</span>
                <p className="contact-success-title">
                  {status === 'sent'
                    ? 'Thank you.'
                    : status === 'mailto'
                      ? 'Your email app is ready.'
                      : 'Could not send.'}
                </p>
                <p className="contact-success-text">
                  {status === 'sent'
                    ? 'Your message has been sent. We will get back to you soon.'
                    : status === 'mailto'
                      ? 'We opened your email app with the message filled in. Please press Send there.'
                      : 'Please try again, or write to us directly using the link below.'}
                </p>
                {status !== 'sent' && mailtoLink && (
                  <a className="contact-reset contact-open-mail" href={mailtoLink}>
                    Open email again
                  </a>
                )}
                <button
                  className="contact-reset"
                  type="button"
                  onClick={() => {
                    setStatus('idle')
                    setMailtoLink('')
                  }}
                >
                  Send another note
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="contact-cta" aria-labelledby="contact-cta-title">
        <div className="contact-cta-inner">
          <p className="feature-label">Prefer email?</p>
          <h2 id="contact-cta-title">Write to us directly.</h2>
          <a className="contact-cta-email" href={`mailto:${CONTACT_EMAIL}`}>
            {CONTACT_EMAIL}
          </a>
        </div>
      </section>
    </div>
  )
}
