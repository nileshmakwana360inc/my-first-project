import { useLayoutEffect, useRef } from 'react'
import { gsap, prefersReducedMotion } from '../lib/gsap'
import { scrollToElement } from '../lib/smoothScroll'

const contactEmail = 'hello@aurelia-estates.com'

const members = [
  {
    name: 'Elena Moreau',
    role: 'Creative Director',
    image: '/media/team-1.jpg',
    objectPosition: 'center 18%',
  },
  {
    name: 'Julian Hart',
    role: 'Lead Architect',
    image: '/media/team-2.jpg',
    objectPosition: 'center 22%',
  },
  {
    name: 'Camille Ross',
    role: 'Interior Designer',
    image: '/media/team-3.jpg',
    objectPosition: 'center 16%',
  },
]

export function TeamSection() {
  const root = useRef<HTMLElement>(null)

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
      gsap.set('[data-reveal]', { autoAlpha: 0, y: 40 })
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

  function goToAbout(event: React.MouseEvent<HTMLAnchorElement>) {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return
    }
    event.preventDefault()
    const element = document.getElementById('about')
    if (element) scrollToElement(element)
  }

  return (
    <section className="team-section" id="team" aria-labelledby="team-title" ref={root}>
      <div className="team-wrap">
        <div className="team-head" data-reveal>
          <div className="team-head-copy">
            <p className="feature-label">Our team</p>
            <h2 className="team-title" id="team-title">
              Behind the design.
            </h2>
          </div>
          <a className="team-button" href="#about" onClick={goToAbout}>
            <span>About the studio</span>
          </a>
        </div>

        <div className="team-grid">
          {members.map((member, index) => (
            <article
              className={`team-card${index === 1 ? ' is-offset' : ''}`}
              key={member.name}
              data-reveal
            >
              <div className="team-media">
                <img
                  src={member.image}
                  alt={`${member.name}, ${member.role}`}
                  loading="lazy"
                  style={{ objectPosition: member.objectPosition }}
                />
              </div>
              <div className="team-overlay">
                <div className="team-info">
                  <p className="team-role">{member.role}</p>
                  <h3 className="team-name">{member.name}</h3>
                </div>
                <div className="team-actions">
                  <a className="team-about-link" href="#about" onClick={goToAbout}>
                    <span>About</span>
                  </a>
                  <a className="team-mail" href={`mailto:${contactEmail}?subject=${encodeURIComponent(member.name)}`} aria-label={`Email about ${member.name}`}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true">
                      <path d="M4 6h16v12H4z" />
                      <path d="m4 7 8 6 8-6" />
                    </svg>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
