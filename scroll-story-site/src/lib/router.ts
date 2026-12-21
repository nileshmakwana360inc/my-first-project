export function getPath(): string {
  const path = window.location.pathname.replace(/\/+$/, '')
  return path === '' ? '/' : path
}

/** Minimal history router for the two static pages (no dependency needed). */
export function navigate(path: string, hash?: string): void {
  const next = `${path}${hash ? `#${hash}` : ''}`
  const samePath = getPath() === path

  if (samePath && !hash) {
    window.scrollTo({ top: 0, behavior: 'smooth' })
    return
  }

  if (samePath && hash) {
    window.history.replaceState({}, '', next)
  } else {
    window.history.pushState({}, '', next)
  }

  window.dispatchEvent(new PopStateEvent('popstate'))
}
