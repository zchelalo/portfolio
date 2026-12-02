const locale = document.documentElement.lang.toLowerCase().startsWith('es') ? 'es' : 'en'

try {
  localStorage.setItem('language', locale)
} catch {
  /* Language memory is optional. */
}

/**
 * Move focus to the section a same-page link points at, so keyboard and
 * screen-reader users continue from the destination instead of the top.
 */
function focusTarget(id: string) {
  if (!id) return
  const target = document.getElementById(id)
  if (!target) return
  target.setAttribute('tabindex', '-1')
  requestAnimationFrame(() => target.focus({ preventScroll: true }))
}

document.addEventListener('click', (event) => {
  const element = event.target as Element | null
  const link = element?.closest<HTMLAnchorElement>('a[href]')
  if (!link) return

  const url = new URL(link.href, window.location.href)
  if (url.pathname !== window.location.pathname || !url.hash) return

  focusTarget(decodeURIComponent(url.hash.slice(1)))
})

if (window.location.hash) {
  focusTarget(decodeURIComponent(window.location.hash.slice(1)))
}
