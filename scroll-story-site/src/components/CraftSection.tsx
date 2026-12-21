import { useLayoutEffect, useRef } from 'react'
import { gsap, prefersReducedMotion } from '../lib/gsap'

const materials = [
  {
    name: 'Stone',
    detail: 'Cool, quiet, and honest underfoot.',
    className: 'swatch--stone',
  },
  {
    name: 'Timber',
    detail: 'Warm grain that grows better with time.',
    className: 'swatch--timber',
  },
  {
    name: 'Linen',
    detail: 'Soft texture that lets a room breathe.',
    className: 'swatch--linen',
  },
  {
    name: 'Light',
    detail: 'The most considered material of all.',
    className: 'swatch--light',
  },
]

const stats = [
  { value: 18, suffix: '', label: 'Years of practice' },
  { value: 120, suffix: '+', label: 'Homes shaped' },
  { value: 14, suffix: '', label: 'Cities lived in' },
]

export function CraftSection() {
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

      tl.from('.craft-label', { autoAlpha: 0, y: 22, duration: 0.7, ease: 'expo.out' })
        .from('.craft-title', { autoAlpha: 0, y: 42, duration: 1, ease: 'expo.out' }, '-=0.35')
        .from('.craft-intro', { autoAlpha: 0, y: 26, duration: 0.9, ease: 'expo.out' }, '-=0.65')
        .from(
          '.craft-card',
          { autoAlpha: 0, y: 50, duration: 0.9, ease: 'expo.out', stagger: 0.13 },
          '-=0.6',
        )
        .fromTo(
          '.craft-rule',
          { scaleX: 0, transformOrigin: 'left center' },
          { scaleX: 1, duration: 1, ease: 'expo.out' },
          '-=0.8',
        )

      stats.forEach((stat, index) => {
        const node = root.current!.querySelector<HTMLElement>(`.craft-stat-value[data-index="${index}"]`)
        if (!node) return
        const counter = { value: 0 }
        tl.to(
          counter,
          {
            value: stat.value,
            duration: 1.5,
            ease: 'power2.out',
            onUpdate: () => {
              node.textContent = `${Math.round(counter.value)}${stat.suffix}`
            },
          },
          '-=1.2',
        )
      })
    }, root)

    return () => ctx.revert()
  }, [])

  return (
    <section className="craft-section" id="craft" aria-labelledby="craft-title" ref={root}>
      <div className="craft-wrap">
        <p className="feature-label craft-label">Materials &amp; craft</p>
        <h2 className="craft-title" id="craft-title">
          Made of the<br />
          right things.
        </h2>
        <p className="craft-intro">
          We choose materials the way we choose words—carefully, and with a preference for
          those that tell the truth about where they come from.
        </p>

        <div className="craft-grid">
          {materials.map((material, index) => (
            <article className="craft-card" key={material.name}>
              <div className={`craft-swatch ${material.className}`}>
                <span className="craft-swatch-index">0{index + 1}</span>
              </div>
              <h3>{material.name}</h3>
              <p>{material.detail}</p>
            </article>
          ))}
        </div>

        <div className="craft-rule" />

        <div className="craft-stats">
          {stats.map((stat, index) => (
            <div className="craft-stat" key={stat.label}>
              <span className="craft-stat-label">{stat.label}</span>
              <span className="craft-stat-value" data-index={index}>0{stat.suffix}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
