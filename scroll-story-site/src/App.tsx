import { useEffect, useState } from 'react'
import Chapter from './components/Chapter'
import EditorialSections from './components/EditorialSections'
import FeatureSections from './components/FeatureSections'
import SiteFooter from './components/SiteFooter'
import SiteHeader from './components/SiteHeader'
import { TeamSection } from './components/TeamSection'
import { NewsletterSection } from './components/NewsletterSection'
import { BlogSection } from './components/BlogSection'
import AboutPage from './pages/AboutPage'
import ProjectPage from './pages/ProjectPage'
import ProjectDetailPage from './pages/ProjectDetailPage'
import BlogPage from './pages/BlogPage'
import ContactPage from './pages/ContactPage'
import { chapters } from './data/chapters'
import { ScrollTrigger } from './lib/gsap'
import { getPath } from './lib/router'
import { destroySmoothScroll, initSmoothScroll, scrollToElement } from './lib/smoothScroll'

export default function App() {
  const [path, setPath] = useState(getPath)
  const projectSlug = path.startsWith('/project/') ? path.slice('/project/'.length) : null

  useEffect(() => {
    initSmoothScroll()
    const refresh = () => ScrollTrigger.refresh()
    // Child layout effects have already created the triggers by now; refresh
    // immediately so pin spacing is correct even if `load` already fired.
    refresh()
    const frame = requestAnimationFrame(refresh)
    window.addEventListener('load', refresh)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('load', refresh)
      destroySmoothScroll()
    }
  }, [])

  useEffect(() => {
    const onPopState = () => setPath(getPath())
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  useEffect(() => {
    const hash = window.location.hash.slice(1)
    if (!hash) window.scrollTo(0, 0)

    const frame = requestAnimationFrame(() => {
      ScrollTrigger.refresh()
      if (hash) {
        const element = document.getElementById(hash)
        if (element) scrollToElement(element)
      }
    })

    return () => cancelAnimationFrame(frame)
  }, [path])

  return (
    <>
      <SiteHeader />
      <main>
        {path === '/about' ? (
          <AboutPage />
        ) : path === '/project' ? (
          <ProjectPage />
        ) : projectSlug ? (
          <ProjectDetailPage slug={projectSlug} />
        ) : path === '/blog' ? (
          <BlogPage />
        ) : path === '/contact' ? (
          <ContactPage />
        ) : (
          <>
            {chapters.map((chapter, index) => (
              <Chapter key={chapter.id} chapter={chapter} index={index} />
            ))}
            <EditorialSections />
            <FeatureSections />
            <TeamSection />
            <NewsletterSection />
            <BlogSection />
          </>
        )}
      </main>
      <SiteFooter />
    </>
  )
}
