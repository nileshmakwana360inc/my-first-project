import { useLayoutEffect, useRef, useState } from 'react'
import { gsap, prefersReducedMotion } from '../lib/gsap'

const contactEmail = 'hello@aurelia-estates.com'

const categories = ['All', 'Studio', 'Interiors', 'Process', 'Homes'] as const
type Category = (typeof categories)[number]

type Post = {
  id: string
  date: string
  tag: Exclude<Category, 'All'>
  title: string
  excerpt: string
  image: string
}

// Newest first.
const posts: Post[] = [
  {
    id: 'j6',
    date: '2026-05-18',
    tag: 'Studio',
    title: 'Notes from a slower kind of living',
    excerpt: 'Why the most memorable rooms are the ones that give you permission to pause.',
    image: '/media/new-home-2.jpg',
  },
  {
    id: 'j5',
    date: '2026-04-10',
    tag: 'Studio',
    title: 'The quiet power of natural materials',
    excerpt: 'Stone, wood, and linen bring a calm honesty that makes a home feel grounded.',
    image: '/media/about-space.jpg',
  },
  {
    id: 'j4',
    date: '2026-03-22',
    tag: 'Interiors',
    title: 'Layering light for everyday living',
    excerpt: 'A thoughtful lighting plan turns ordinary rooms into warm, lived-in spaces.',
    image: '/media/work-banner.jpg',
  },
  {
    id: 'j3',
    date: '2026-02-14',
    tag: 'Process',
    title: 'Designing rooms that breathe',
    excerpt: 'Space planning is less about filling a room and more about giving it rhythm.',
    image: '/media/about-space.jpg',
  },
  {
    id: 'j2',
    date: '2026-01-08',
    tag: 'Homes',
    title: 'A calm palette that lasts',
    excerpt: 'Soft neutrals and tactile finishes create interiors that feel timeless, not trendy.',
    image: '/media/work-banner.jpg',
  },
  {
    id: 'j1',
    date: '2025-12-16',
    tag: 'Homes',
    title: 'A house that opens to the garden',
    excerpt: 'How one home lets daylight, planting, and daily life move together easily.',
    image: '/media/new-home-1.jpg',
  },
]

function formatDate(value: string) {
  const date = new Date(`${value}T00:00:00`)
  return date.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })
}

export default function BlogPage() {
  const root = useRef<HTMLDivElement>(null)
  const gridRef = useRef<HTMLDivElement>(null)
  const firstFilterRender = useRef(true)
  const [category, setCategory] = useState<Category>('All')

  const visible = category === 'All' ? posts : posts.filter((post) => post.tag === category)

  useLayoutEffect(() => {
    if (!root.current || prefersReducedMotion()) return

    const ctx = gsap.context(() => {
      gsap.set('.journal-hero-copy > *', { autoAlpha: 0, y: 34 })
      gsap.to('.journal-hero-copy > *', {
        autoAlpha: 1,
        y: 0,
        duration: 1.05,
        ease: 'expo.out',
        stagger: 0.12,
        delay: 0.1,
        clearProps: 'transform,opacity,visibility',
      })

      gsap.from('.journal-head > *', {
        autoAlpha: 0,
        y: 34,
        duration: 0.9,
        ease: 'expo.out',
        stagger: 0.14,
        clearProps: 'transform,opacity,visibility',
        scrollTrigger: {
          trigger: '.journal-list',
          start: 'top 78%',
          once: true,
        },
      })

      gsap.from('.journal-card', {
        autoAlpha: 0,
        y: 46,
        duration: 0.9,
        ease: 'expo.out',
        stagger: 0.1,
        clearProps: 'transform,opacity,visibility',
        scrollTrigger: {
          trigger: '.journal-grid',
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
    const cards = gridRef.current.querySelectorAll('.journal-card')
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
  }, [category])

  return (
    <div className="blog-page" ref={root}>
      <section className="journal-hero" aria-labelledby="journal-hero-title">
        <div className="journal-hero-inner">
          <div className="journal-hero-copy">
            <p className="feature-label">Blog</p>
            <h1 id="journal-hero-title">Notes on homes, light, and living well.</h1>
            <p className="journal-hero-lead">
              Small observations from the studio—on materials, process, and the quiet details
              that make a house feel like home.
            </p>
          </div>
          <div className="journal-hero-media">
            <img src="/media/about-space.jpg" alt="A quiet, considered interior" />
          </div>
        </div>
      </section>

      <section className="journal-list" id="journal-list" aria-labelledby="journal-list-title">
        <div className="journal-list-inner">
          <div className="journal-head">
            <div>
              <p className="feature-label">From the studio</p>
              <h2 id="journal-list-title">Stories worth slowing down for.</h2>
            </div>
            <div className="journal-filters" role="group" aria-label="Filter stories">
              {categories.map((option) => (
                <button
                  className={`journal-filter${category === option ? ' is-active' : ''}`}
                  key={option}
                  type="button"
                  onClick={() => setCategory(option)}
                  aria-pressed={category === option}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>

          <div className="journal-grid" ref={gridRef}>
            {visible.map((post) => (
              <article className="journal-card" key={post.id}>
                <a
                  className="journal-card-media"
                  href={`#${post.id}`}
                  onClick={(event) => event.preventDefault()}
                  aria-label={post.title}
                >
                  <img src={post.image} alt="" loading="lazy" />
                </a>
                <div className="journal-card-body">
                  <div className="journal-meta">
                    <span className="journal-tag">{post.tag}</span>
                    <span className="journal-date">{formatDate(post.date)}</span>
                  </div>
                  <h3 className="journal-card-title">
                    <a href={`#${post.id}`} onClick={(event) => event.preventDefault()}>
                      {post.title}
                    </a>
                  </h3>
                  <p className="journal-excerpt">{post.excerpt}</p>
                  <span className="journal-read">Read story</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="journal-cta" aria-labelledby="journal-cta-title">
        <div className="journal-cta-inner">
          <p className="feature-label">Stay in touch</p>
          <h2 id="journal-cta-title">Have a story for us?</h2>
          <p>We would love to hear about the spaces and ideas inspiring you lately.</p>
          <a className="journal-cta-button" href={`mailto:${contactEmail}?subject=Studio%20Note`}>
            <span>Write to the studio</span>
          </a>
        </div>
      </section>
    </div>
  )
}
