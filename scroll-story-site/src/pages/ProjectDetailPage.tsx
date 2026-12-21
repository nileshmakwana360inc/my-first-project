import { useLayoutEffect, useRef } from 'react'
import { gsap, prefersReducedMotion } from '../lib/gsap'
import { navigate } from '../lib/router'
import { projects } from '../data/projects'

const contactEmail = 'hello@aurelia-estates.com'

function go(event: React.MouseEvent<HTMLAnchorElement>, path: string) {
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
  navigate(path)
}

export default function ProjectDetailPage({ slug }: { slug: string }) {
  const root = useRef<HTMLDivElement>(null)
  const index = projects.findIndex((item) => item.slug === slug)
  const project = projects[index]
  const next = projects[(index + 1) % projects.length]

  useLayoutEffect(() => {
    if (!root.current || prefersReducedMotion()) return

    const ctx = gsap.context(() => {
      gsap.set('.pdp-hero-copy > *', { autoAlpha: 0, y: 34 })
      gsap.to('.pdp-hero-copy > *', {
        autoAlpha: 1,
        y: 0,
        duration: 1.05,
        ease: 'expo.out',
        stagger: 0.12,
        delay: 0.1,
        clearProps: 'transform,opacity,visibility',
      })

      gsap.from('.pdp-hero-media img', {
        scale: 1.08,
        autoAlpha: 0,
        duration: 1.3,
        ease: 'expo.out',
        clearProps: 'transform,opacity,visibility',
      })

      gsap.from('.pdp-overview-story > *, .pdp-facts', {
        autoAlpha: 0,
        y: 34,
        duration: 0.9,
        ease: 'expo.out',
        stagger: 0.1,
        clearProps: 'transform,opacity,visibility',
        scrollTrigger: {
          trigger: '.pdp-overview',
          start: 'top 78%',
          once: true,
        },
      })

      gsap.from('.pdp-gallery-item', {
        autoAlpha: 0,
        y: 46,
        duration: 0.9,
        ease: 'expo.out',
        stagger: 0.14,
        clearProps: 'transform,opacity,visibility',
        scrollTrigger: {
          trigger: '.pdp-gallery-grid',
          start: 'top 80%',
          once: true,
        },
      })
    }, root)

    return () => ctx.revert()
  }, [slug])

  if (!project) {
    return (
      <div className="project-detail-page" ref={root}>
        <section className="pdp-missing">
          <p className="feature-label">Project</p>
          <h1>Project not found.</h1>
          <p>That project is no longer here. The rest of our work is still worth a look.</p>
          <a className="pdp-missing-link" href="/project" onClick={(event) => go(event, '/project')}>
            Back to all projects
          </a>
        </section>
      </div>
    )
  }

  return (
    <div className="project-detail-page" ref={root}>
      <section className="pdp-hero" aria-labelledby="pdp-title">
        <div className="pdp-hero-inner">
          <div className="pdp-hero-copy">
            <a className="pdp-back" href="/project" onClick={(event) => go(event, '/project')}>
              <span aria-hidden="true">←</span> All projects
            </a>
            <p className="feature-label">
              {project.category} / {project.year}
            </p>
            <h1 id="pdp-title">{project.title}</h1>
            <p className="pdp-summary">{project.summary}</p>
            <div className="pdp-hero-meta">
              <span>{project.place}</span>
              <span>{project.year}</span>
            </div>
          </div>
          <div className="pdp-hero-media">
            <img src={project.image} alt={project.title} />
          </div>
        </div>
      </section>

      <section className="pdp-overview" aria-labelledby="pdp-overview-title">
        <div className="pdp-overview-inner">
          <div className="pdp-overview-story">
            <p className="feature-label">The story</p>
            <h2 id="pdp-overview-title">Designed for the way you live.</h2>
            {project.story.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <aside className="pdp-facts" aria-label="Project details">
            <h3>Project details</h3>
            <dl>
              <div>
                <dt>Location</dt>
                <dd>{project.place}</dd>
              </div>
              <div>
                <dt>Year</dt>
                <dd>{project.year}</dd>
              </div>
              <div>
                <dt>Category</dt>
                <dd>{project.category}</dd>
              </div>
              <div>
                <dt>Area</dt>
                <dd>{project.area}</dd>
              </div>
              <div>
                <dt>Scope</dt>
                <dd>{project.scope}</dd>
              </div>
            </dl>
            <a
              className="pdp-facts-link"
              href={`mailto:${contactEmail}?subject=${encodeURIComponent(`Project enquiry — ${project.title}`)}`}
            >
              Ask us about this project
            </a>
          </aside>
        </div>
      </section>

      <section className="pdp-gallery" aria-labelledby="pdp-gallery-title">
        <div className="pdp-gallery-inner">
          <div className="pdp-gallery-head">
            <p className="feature-label">Gallery</p>
            <h2 id="pdp-gallery-title">Quiet details, close up.</h2>
          </div>
          <div className="pdp-gallery-grid">
            {project.gallery.map((item, itemIndex) => (
              <figure
                className={`pdp-gallery-item${itemIndex === 0 ? ' is-wide' : ''}`}
                key={`${item.image}-${itemIndex}`}
              >
                <img src={item.image} alt={item.caption} loading="lazy" />
                <figcaption>{item.caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="pdp-next" aria-labelledby="pdp-next-title">
        <div className="pdp-next-inner">
          <p className="feature-label">Next project</p>
          <h2 id="pdp-next-title">{next.title}</h2>
          <a
            className="pdp-next-link"
            href={`/project/${next.slug}`}
            onClick={(event) => go(event, `/project/${next.slug}`)}
          >
            <span>View next project</span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true">
              <path d="M5 12h14m-6-6 6 6-6 6" />
            </svg>
          </a>
        </div>
      </section>
    </div>
  )
}
