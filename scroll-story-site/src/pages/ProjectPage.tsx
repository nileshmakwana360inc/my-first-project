import { useLayoutEffect, useRef, useState } from 'react'
import { gsap, prefersReducedMotion } from '../lib/gsap'
import { navigate } from '../lib/router'
import { projects } from '../data/projects'
import { ProjectApproachSection } from '../components/ProjectApproachSection'

const contactEmail = 'hello@aurelia-estates.com'

const filters = ['All', 'Residential', 'Interiors'] as const
type Filter = (typeof filters)[number]

function goToProject(event: React.MouseEvent<HTMLAnchorElement>, slug: string) {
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
  navigate(`/project/${slug}`)
}

export default function ProjectPage() {
  const root = useRef<HTMLDivElement>(null)
  const gridRef = useRef<HTMLDivElement>(null)
  const firstFilterRender = useRef(true)
  const [filter, setFilter] = useState<Filter>('All')

  const visible = filter === 'All' ? projects : projects.filter((p) => p.category === filter)

  useLayoutEffect(() => {
    if (!root.current || prefersReducedMotion()) return

    const ctx = gsap.context(() => {
      gsap.set('.project-hero-copy > *', { autoAlpha: 0, y: 34 })
      gsap.to('.project-hero-copy > *', {
        autoAlpha: 1,
        y: 0,
        duration: 1.05,
        ease: 'expo.out',
        stagger: 0.12,
        delay: 0.1,
        clearProps: 'transform,opacity,visibility',
      })

      gsap.from('.project-card', {
        autoAlpha: 0,
        y: 46,
        duration: 0.9,
        ease: 'expo.out',
        stagger: 0.1,
        clearProps: 'transform,opacity,visibility',
        scrollTrigger: {
          trigger: '.project-grid',
          start: 'top 80%',
          once: true,
        },
      })
    }, root)

    return () => ctx.revert()
  }, [])

  useLayoutEffect(() => {
    if (firstFilterRender.current) {
      firstFilterRender.current = false
      return
    }
    if (!gridRef.current || prefersReducedMotion()) return
    const cards = gridRef.current.querySelectorAll('.project-card')
    gsap.fromTo(
      cards,
      { autoAlpha: 0, y: 24 },
      {
        autoAlpha: 1,
        y: 0,
        duration: 0.7,
        ease: 'expo.out',
        stagger: 0.07,
        clearProps: 'transform,opacity,visibility',
      },
    )
  }, [filter])

  return (
    <div className="project-page" ref={root}>
      <section className="project-hero" aria-labelledby="project-hero-title">
        <div className="project-hero-inner">
          <div className="project-hero-copy">
            <p className="feature-label">Project</p>
            <h1 id="project-hero-title">Spaces with a sense of belonging.</h1>
            <p className="project-hero-lead">
              Homes, interiors, and quiet places shaped around the people who live in them.
            </p>
          </div>
          <div className="project-hero-media">
            <img src="/media/work-banner.jpg" alt="A considered interior" />
          </div>
        </div>
      </section>

      <ProjectApproachSection />

      <section className="project-work" id="project-list" aria-labelledby="project-work-title">
        <div className="project-work-inner">
          <div className="project-work-head">
            <div>
              <p className="feature-label">Selected work</p>
              <h2 id="project-work-title">A few places we call our own.</h2>
            </div>
            <div className="project-filters" role="group" aria-label="Filter projects">
              {filters.map((option) => (
                <button
                  className={`project-filter${filter === option ? ' is-active' : ''}`}
                  key={option}
                  type="button"
                  onClick={() => setFilter(option)}
                  aria-pressed={filter === option}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>

          <div className="project-grid" ref={gridRef}>
            {visible.map((project) => (
              <article className="project-card" key={project.slug}>
                <a
                  className="project-card-media"
                  href={`/project/${project.slug}`}
                  onClick={(event) => goToProject(event, project.slug)}
                  aria-label={`View ${project.title}`}
                >
                  <img src={project.image} alt={project.title} loading="lazy" />
                </a>
                <div className="project-card-body">
                  <div className="project-card-meta">
                    <span>{project.category}</span>
                    <span>{project.year}</span>
                  </div>
                  <h3>
                    <a
                      href={`/project/${project.slug}`}
                      onClick={(event) => goToProject(event, project.slug)}
                    >
                      {project.title}
                    </a>
                  </h3>
                  <p>{project.place}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="project-cta" aria-labelledby="project-cta-title">
        <div className="project-cta-inner">
          <p className="feature-label">Start a project</p>
          <h2 id="project-cta-title">Have a home in mind?</h2>
          <p>Tell us what you are imagining. We would love to hear it.</p>
          <a className="project-cta-button" href={`mailto:${contactEmail}?subject=New%20Project`}>
            <span>Talk to the studio</span>
          </a>
        </div>
      </section>
    </div>
  )
}
