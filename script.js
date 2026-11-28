// giscus 방명록: GitHub 저장소를 만들고 https://giscus.app 에서 값을 받아 채우면 섹션이 켜진다.
const GISCUS = { repo: 'jiin-jung/portfolio', repoId: 'R_kgDOV_NjKg', category: 'Announcements', categoryId: 'DIC_kwDOV_NjKs4DMK7v' }
if (GISCUS.repoId && GISCUS.categoryId) {
  const s = document.createElement('script')
  Object.entries({ src: 'https://giscus.app/client.js', 'data-repo': GISCUS.repo, 'data-repo-id': GISCUS.repoId,
    'data-category': GISCUS.category, 'data-category-id': GISCUS.categoryId, 'data-mapping': 'specific', 'data-term': 'guestbook',
    'data-reactions-enabled': '1', 'data-input-position': 'top', 'data-theme': 'light', 'data-lang': 'ko',
    'data-loading': 'lazy', crossorigin: 'anonymous' }).forEach(([k, v]) => s.setAttribute(k, v))
  s.async = true
  document.querySelector('.giscus').append(s)
  document.querySelectorAll('#guestbook, a[href="#guestbook"]').forEach(el => { el.hidden = false })
}
const header = document.querySelector('.site-header')
const menuToggle = header.querySelector('.menu-toggle')
const siteNav = header.querySelector('#site-nav')
const closeMenu = () => menuToggle.setAttribute('aria-expanded', 'false')
menuToggle.addEventListener('click', () => {
  menuToggle.setAttribute('aria-expanded', String(menuToggle.getAttribute('aria-expanded') === 'false'))
})
header.addEventListener('click', event => {
  if (!event.target.closest('a')) return
  if (siteNav.contains(event.target) && menuToggle.offsetWidth) menuToggle.focus({ preventScroll: true })
  closeMenu()
})
header.addEventListener('keydown', event => {
  if (event.key !== 'Escape' || menuToggle.getAttribute('aria-expanded') !== 'true' || !menuToggle.offsetWidth) return
  closeMenu()
  menuToggle.focus()
})

const updateHeader = () => header.classList.toggle('scrolled', window.scrollY > 0)
window.addEventListener('scroll', updateHeader, { passive: true })
updateHeader()

if ('IntersectionObserver' in window) {
  const links = [...header.querySelectorAll('nav a')]
  const visible = new Set()
  const sections = new IntersectionObserver(entries => {
    for (const { target, isIntersecting } of entries) {
      if (isIntersecting) visible.add(target.id)
      else visible.delete(target.id)
    }
    const current = links.findLast(link => visible.has(link.hash.slice(1)))
    for (const link of links) {
      if (link === current) link.setAttribute('aria-current', 'location')
      else link.removeAttribute('aria-current')
    }
  }, { rootMargin: '-64px 0px -25% 0px' })
  links.forEach(link => sections.observe(document.querySelector(link.hash)))

  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer = new IntersectionObserver(entries => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue
        target.classList.add('revealed')
        observer.unobserve(target)
      }
    })
    document.querySelectorAll('[data-reveal]').forEach(element => observer.observe(element))
  }
}

let closedBeforePrint = []
window.addEventListener('beforeprint', () => {
  closedBeforePrint.push(...document.querySelectorAll('details:not([open])'))
  closedBeforePrint.forEach(details => { details.open = true })
})
window.addEventListener('afterprint', () => {
  closedBeforePrint.forEach(details => { details.open = false })
  closedBeforePrint = []
})
if (matchMedia('(prefers-reduced-motion: reduce)').matches) document.querySelectorAll('video[autoplay]').forEach(v => { v.removeAttribute('autoplay'); v.pause() })
