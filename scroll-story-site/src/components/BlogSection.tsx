import { useLayoutEffect, useRef } from 'react'
import { gsap, prefersReducedMotion } from '../lib/gsap'

type BlogPost = {
  id: string
  date: string
  title: string
  excerpt: string
  image: string
  tag: string
}

// New blogs add here at the top (newest first).
const blogs: BlogPost[] = [
  {
    id: 'b4',
    date: '2026-04-10',
    tag: 'Studio',
    title: 'The quiet power of natural materials',
    excerpt: 'Stone, wood, and linen bring a calm honesty that makes a home feel grounded.',
    image: '/media/about-space.jpg',
  },
  {
    id: 'b3',
    date: '2026-03-22',
    tag: 'Interiors',
    title: 'Layering light for everyday living',
    excerpt: 'A thoughtful lighting plan turns ordinary rooms into warm, lived-in spaces.',
    image: '/media/work-banner.jpg',
  },
  {
    id: 'b2',
    date: '2026-02-14',
    tag: 'Process',
    title: 'Designing rooms that breathe',
    excerpt: 'Space planning is less about filling a room and more about giving it rhythm.',
    image: '/media/about-space.jpg',
  },
  {
    id: 'b1',
    date: '2026-01-08',
    tag: 'Homes',
    title: 'A calm palette that lasts',
    excerpt: 'Soft neutrals and tactile finishes create interiors that feel timeless, not trendy.',
    image: '/media/work-banner.jpg',
  },
]

function formatDate(value: string) {
  const date = new Date(value + 'T00:00:00')
  return date.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })
}

export function BlogSection() {
  const root = useRef<HTMLElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)

  const posts = [...blogs].sort((a, b) => +new Date(b.date) - +new Date(a.date))
  const canScroll = posts.length > 3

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

  function scrollByCards(direction: 1 | -1) {
    const track = trackRef.current
    if (!track) return
    const card = track.querySelector<HTMLElement>('.blog-card')
    const gap = parseFloat(getComputedStyle(track).columnGap || getComputedStyle(track).gap || '24') || 24
    const amount = card ? card.offsetWidth + gap : track.clientWidth * 0.8
    track.scrollBy({ left: direction * amount, behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
  }

  return (
    <section className="blog-section" id="blog" aria-labelledby="blog-title" ref={root}>
      <div className="blog-wrap">
        <div className="blog-head" data-reveal>
          <div className="blog-head-copy">
            <p className="feature-label">Our blog</p>
            <h2 className="blog-title" id="blog-title">
              Stories from the studio.
            </h2>
          </div>

          {canScroll && (
            <div className="blog-nav" aria-label="Blog navigation">
              <button className="blog-nav-btn" type="button" aria-label="Previous blogs" onClick={() => scrollByCards(-1)}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true">
                  <path d="M15 5 8 12l7 7" />
                </svg>
              </button>
              <button className="blog-nav-btn" type="button" aria-label="Next blogs" onClick={() => scrollByCards(1)}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true">
                  <path d="m9 5 7 7-7 7" />
                </svg>
              </button>
            </div>
          )}
        </div>

        <div className="blog-carousel" data-reveal>
          <div className={`blog-track${canScroll ? ' is-scrollable' : ''}`} ref={trackRef}>
            {posts.map((post) => (
              <article className="blog-card" key={post.id}>
                <a className="blog-card-media" href={`#${post.id}`} onClick={(e) => e.preventDefault()} aria-label={post.title}>
                  <img src={post.image} alt="" loading="lazy" />
                </a>
                <div className="blog-card-body">
                  <div className="blog-meta">
                    <span className="blog-tag">{post.tag}</span>
                    <span className="blog-date">{formatDate(post.date)}</span>
                  </div>
                  <h3 className="blog-card-title">
                    <a href={`#${post.id}`} onClick={(e) => e.preventDefault()}>{post.title}</a>
                  </h3>
                  <p className="blog-excerpt">{post.excerpt}</p>
                  <span className="blog-read">Read story</span>
                </div>
              </article>
            ))}
          </div>

          {canScroll && (
            <>
              <button className="blog-side-arrow blog-side-arrow--prev" type="button" aria-label="Previous blogs" onClick={() => scrollByCards(-1)}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true">
                  <path d="M15 5 8 12l7 7" />
                </svg>
              </button>
              <button className="blog-side-arrow blog-side-arrow--next" type="button" aria-label="Next blogs" onClick={() => scrollByCards(1)}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true">
                  <path d="m9 5 7 7-7 7" />
                </svg>
              </button>
            </>
          )}
        </div>
      </div>
    </section>
  )
}
