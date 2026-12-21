import { useEffect } from 'react'
import { prefersReducedMotion } from '../lib/gsap'

const contactEmail = 'hello@aurelia-estates.com'

const clients = ['Aster Group', 'Northline', 'Forma', 'Kestrel']

const services = [
  {
    title: 'Space Planning',
    text: 'Thoughtful circulation, light and proportion for the way you live.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
        <path d="M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z" />
      </svg>
    ),
  },
  {
    title: 'Custom Furniture',
    text: 'Honest materials and quiet detail, made for your home alone.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
        <path d="M4 11V7a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4" />
        <path d="M3 11h18v6H3zM5 17v3M19 17v3" />
      </svg>
    ),
  },
  {
    title: 'Furniture Layouts',
    text: 'A layered plan that balances conversation, focus, and rest.',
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

export default function EditorialSections() {
  useEffect(() => {
    const items = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'))

    if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
      items.forEach((item) => item.classList.add('is-visible'))
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        })
      },
      { rootMargin: '0px 0px -10% 0px', threshold: 0.12 },
    )

    items.forEach((item) => observer.observe(item))
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <section
        className="es-section es-clients"
        id="corporate-clients"
        aria-labelledby="clients-label"
      >
        <div className="es-wrapper">
          <div className="es-ribbon" data-reveal>
            <div className="es-credits">
              <div className="es-logos-headline">
                <p className="es-label es-label--muted" id="clients-label">
                  Corporate clients
                </p>
                <span className="es-line" aria-hidden="true" />
              </div>
              <div className="es-credit-marks">
                {clients.map((name) => (
                  <span className="es-credit-mark" key={name}>
                    {name}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="es-section es-services" id="services" aria-labelledby="services-title">
        <div className="es-wrapper">
          <div className="es-triple" data-reveal>
            <div className="es-intro">
              <p className="es-label">Services</p>
              <h2 className="es-heading" id="services-title">
                We do it best.
              </h2>
            </div>
            <a
              className="es-button es-button--solid"
              href={`mailto:${contactEmail}?subject=Services`}
            >
              <span>View all services</span>
            </a>
          </div>

          <div className="es-services-grid">
            {services.map((service, index) => (
              <article className="es-card" key={service.title} data-reveal>
                <span className="es-card-circle" aria-hidden="true" />
                <span className="es-card-icon" aria-hidden="true">
                  {service.icon}
                </span>
                <div className="es-card-info">
                  <h3>{service.title}</h3>
                  <p>{service.text}</p>
                  <a
                    className="es-button es-button--outline es-button--small"
                    href={`mailto:${contactEmail}?subject=${encodeURIComponent(service.title)}`}
                  >
                    <span>Schedule a call</span>
                  </a>
                </div>
                <span className="es-card-index" aria-hidden="true">
                  0{index + 1}
                </span>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
