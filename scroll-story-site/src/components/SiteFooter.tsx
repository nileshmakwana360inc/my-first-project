import { navigate } from '../lib/router'

const links = [
  { label: 'Home', path: '/' },
  { label: 'About us', path: '/about' },
  { label: 'Project', path: '/project' },
  { label: 'Blog', path: '/blog' },
  { label: 'Contact us', path: '/contact' },
]

export default function SiteFooter() {
  const go = (event: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    event.preventDefault()
    navigate(path)
  }

  return (
    <footer className="site-footer" aria-labelledby="footer-brand">
      <div className="footer-inner">
        <div className="footer-brand-block">
          <div className="footer-brand">
            <img className="brand-mark" src="/logo.svg" alt="" aria-hidden="true" />
            <span className="brand-text">
              <span className="brand-name" id="footer-brand">
                AURELIA
              </span>
              <span className="brand-sub">ESTATES</span>
            </span>
          </div>
          <p className="footer-tagline">A home is a story you step into.</p>
        </div>

        <nav className="footer-nav" aria-label="Footer navigation">
          {links.map((link) => (
            <a
              key={link.label}
              className="footer-link"
              href={link.path}
              onClick={(event) => go(event, link.path)}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="footer-contact">
          <p className="footer-label">Get in touch</p>
          <a className="footer-email" href="mailto:hello@aurelia-estates.com">
            hello@aurelia-estates.com
          </a>
        </div>
      </div>

      <div className="footer-bottom">
        <p className="footer-copy">© 2026 Aurelia Estates. All rights reserved.</p>
        <p className="footer-note">Crafted for considered living.</p>
      </div>
    </footer>
  )
}
