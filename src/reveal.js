import { useEffect } from 'react'

const TARGETS = ['.section-head', '.grid > *', '.news-card', '.spotlight li', '.deadlines > li', '.panel', '.objectives li', '.process li', '.results > li', '.consult', '.contact-card', '.commitment', '.cta-strip', '.about-intro > *', '.newsletter', '.footer-main > *'].join(',')

// Eases blocks in the first time they scroll into view. Nothing is hidden beforehand,
// so the content is always there for search, printing and jump links.
export function useReveal(pathname) {
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const running = []
    const observer = new IntersectionObserver((entries) => {
      entries.filter((e) => e.isIntersecting).forEach(({ target }, i) => {
        observer.unobserve(target)
        running.push(target.animate([{ opacity: 0, translate: '0 28px' }, { opacity: 1, translate: '0 0' }],
          { duration: 600, delay: Math.min(i, 5) * 80, easing: 'cubic-bezier(.2, .7, .3, 1)', fill: 'backwards' }))
      })
    })
    document.querySelectorAll(TARGETS).forEach((el) => { if (!el.parentElement.closest(TARGETS)) observer.observe(el) })
    return () => { observer.disconnect(); running.forEach((a) => a.cancel()) }
  }, [pathname])
}
