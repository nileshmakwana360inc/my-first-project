import { useLayoutEffect, useRef } from 'react'
import { gsap, prefersReducedMotion } from '../lib/gsap'
import { navigate } from '../lib/router'

const homes = [
  {
    name: 'The Sunlit House',
    place: 'South Tangerang',
    detail: 'Warm stone, open light, and a garden that lives with the home.',
    image: '/media/new-home-1.jpg',
  },
  {
    name: 'Quiet Courtyard Home',
    place: 'Ahmedabad',
    detail: 'A calm inner court that brings daylight deep into the plan.',
    image: '/media/new-home-2.jpg',
  },
  {
    name: 'The Linen Room',
    place: 'Udaipur',
    detail: 'Soft textures and a palette borrowed from the landscape.',
    image: '/media/new-home-3.jpg',
  },
]

export function NewHomesSection() {
  const root = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    if (!root.current || prefersReducedMotion()) return

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root.current,
          start: 'top 74%',
          once: true,
        },
      })

      tl.from('.homes-kicker', { autoAlpha: 0, y: 24, duration: 0.7, ease: 'expo.out' })
        .from('.homes-title', { autoAlpha: 0, y: 44, duration: 1, ease: 'expo.out' }, '-=0.35')
        .from('.homes-copy > *', { autoAlpha: 0, y: 26, duration: 0.85, ease: 'expo.out', stagger: 0.12 }, '-=0.65')
        .from('.home-card', { autoAlpha: 0, y: 56, duration: 1, ease: 'expo.out', stagger: 0.16 }, '-=0.6')
    }, root)

    return () => ctx.revert()
  }, [])

  function goToProjects(event: React.MouseEvent<HTMLAnchorElement>) {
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
    navigate('/project')
  }

  return (
    <section className="homes-section" id="new-homes" aria-labelledby="homes-title" ref={root}>
      <div className="homes-wrap">
        <div className="homes-head">
          <div>
            <p className="feature-label homes-kicker">New homes</p>
            <h2 className="homes-title" id="homes-title">
              Places to begin again.
            </h2>
          </div>
          <div className="homes-copy">
            <p>
              Every home we finish is a new conversation between a place and the people who
              live in it. Here are a few we are especially proud of.
            </p>
            <a className="homes-link" href="/project" onClick={goToProjects}>
              <span>View all projects</span>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true">
                <path d="M5 12h14m-6-6 6 6-6 6" />
              </svg>
            </a>
          </div>
        </div>

        <div className="homes-grid">
          {homes.map((home, index) => (
            <article className={`home-card${index === 0 ? ' home-card--feature' : ''}`} key={home.name}>
              <div className="home-card-media">
                <img src={home.image} alt={home.name} loading="lazy" />
              </div>
              <div className="home-card-body">
                <span className="home-card-place">{home.place}</span>
                <h3>{home.name}</h3>
                <p>{home.detail}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
