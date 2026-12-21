import { useEffect, useRef, useState } from 'react'
import { getPath, navigate } from '../lib/router'
import { scrollToElement } from '../lib/smoothScroll'

const links = [
  { label: 'Home', target: 'arrival' },
  { label: 'About us', target: 'about' },
  { label: 'Project', target: 'project' },
  { label: 'Blog', target: 'blog' },
  { label: 'Contact us', target: 'contact' },
]

const pageRoutes: Record<string, string> = {
  about: '/about',
  project: '/project',
  blog: '/blog',
  contact: '/contact',
}

export default function SiteHeader() {
  const [open, setOpen] = useState(false)
  const headerRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    const onPointerDown = (event: MouseEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) setOpen(false)
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('mousedown', onPointerDown)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('mousedown', onPointerDown)
    }
  }, [])

  const go = (_label: string, target: string) => {
    setOpen(false)

    const path = getPath()

    const pageRoute = pageRoutes[target]
    if (pageRoute) {
      if (path !== pageRoute) navigate(pageRoute)
      else window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }

    const element = document.getElementById(target)
    if (element && path === '/') {
      scrollToElement(element)
      return
    }

    navigate('/', target)
  }

  const renderLink = (label: string, target: string, className: string) => (
    <button
      key={label}
      className={className}
      type="button"
      onClick={() => go(label, target)}
    >
      {label}
    </button>
  )

  return (
    <header className="site-header" ref={headerRef}>
      <button className="brand" type="button" onClick={() => go('Home', 'arrival')}>
        <img className="brand-mark" src="/logo.svg" alt="" aria-hidden="true" />
        <span className="brand-text">
          <span className="brand-name">AURELIA</span>
          <span className="brand-sub">ESTATES</span>
        </span>
      </button>

      <nav className="site-nav" aria-label="Main navigation">
        {links.map((link) => renderLink(link.label, link.target, 'nav-link'))}
      </nav>

      <button
        className="nav-toggle"
        type="button"
        aria-label={open ? 'Close menu' : 'Open menu'}
        aria-expanded={open}
        aria-controls="mobile-nav"
        onClick={() => setOpen((value) => !value)}
      >
        <span />
        <span />
        <span />
      </button>

      {open && (
        <nav className="nav-panel" id="mobile-nav" aria-label="Mobile navigation">
          {links.map((link) => renderLink(link.label, link.target, 'nav-link'))}
        </nav>
      )}

    </header>
  )
}
