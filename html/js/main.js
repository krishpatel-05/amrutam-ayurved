/* અમૃતમ આયુર્વેદ — interactions & extra animations */
const PHONE = '6355100870'
const WHATSAPP = `https://wa.me/91${PHONE}`

// Loader handled in features.js (premium loader)

// ─── Scroll progress bar ───
const scrollProgress = document.getElementById('scrollProgress')
function updateScrollProgress() {
  const h = document.documentElement.scrollHeight - window.innerHeight
  const p = h > 0 ? (window.scrollY / h) * 100 : 0
  if (scrollProgress) scrollProgress.style.width = `${p}%`
}
window.addEventListener('scroll', updateScrollProgress, { passive: true })

// ─── Sticky navbar + hide on scroll down ───
const nav = document.getElementById('nav')
let lastScroll = 0
window.addEventListener('scroll', () => {
  const y = window.scrollY
  nav?.classList.toggle('scrolled', y > 40)
  if (y > 120) {
    nav?.classList.toggle('nav-hidden', y > lastScroll && y > 200)
  } else {
    nav?.classList.remove('nav-hidden')
  }
  lastScroll = y
  updateScrollProgress()
  updateActiveNav()
}, { passive: true })

// Active nav link by section
const navSections = ['home', 'health-checker', 'doctor', 'treatments', 'benefits', 'suvarnaprashan', 'why-us', 'panchkarma-timeline', 'results', 'gallery', 'testimonials', 'contact']
function updateActiveNav() {
  const y = window.scrollY + 120
  let current = 'home'
  navSections.forEach((id) => {
    const el = document.getElementById(id)
    if (el && el.offsetTop <= y) current = id
  })
  document.querySelectorAll('.nav-links a[data-scroll], .mobile-menu a[data-scroll]').forEach((a) => {
    a.classList.toggle('active', a.getAttribute('data-scroll') === current)
  })
}

// ─── Mobile menu ───
const menuBtn = document.getElementById('menuBtn')
const menuClose = document.getElementById('menuClose')
const mobileMenu = document.getElementById('mobileMenu')
const mobileOverlay = document.getElementById('mobileOverlay')

function openMenu() {
  mobileMenu?.classList.add('open')
  mobileOverlay?.classList.add('open')
  document.body.style.overflow = 'hidden'
}
function closeMenu() {
  mobileMenu?.classList.remove('open')
  mobileOverlay?.classList.remove('open')
  document.body.style.overflow = ''
}
menuBtn?.addEventListener('click', openMenu)
menuClose?.addEventListener('click', closeMenu)
mobileOverlay?.addEventListener('click', closeMenu)
document.querySelectorAll('.mobile-menu a, .mobile-menu button[data-scroll]').forEach((el) => {
  el.addEventListener('click', closeMenu)
})

// Smooth scroll
document.querySelectorAll('[data-scroll]').forEach((btn) => {
  btn.addEventListener('click', (e) => {
    const id = btn.getAttribute('data-scroll')
    if (!id) return
    e.preventDefault()
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  })
})

// ─── Section transitions ───
const sectionObs = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add('in-view')
    })
  },
  { threshold: 0.08, rootMargin: '-30px' },
)
document.querySelectorAll('.section-block').forEach((s) => sectionObs.observe(s))

// ─── Scroll reveal (stagger + directions) ───
function observeReveals() {
  document.querySelectorAll('.reveal:not(.visible)').forEach((el, i) => {
    if (!el.style.getPropertyValue('--reveal-delay')) {
      const stagger = el.closest('.bento-grid, .treatments-grid, .features-grid, .gallery-masonry')
      if (stagger) {
        const siblings = [...stagger.querySelectorAll('.reveal')]
        const idx = siblings.indexOf(el)
        el.style.setProperty('--reveal-delay', `${(idx % 8) * 80}ms`)
      }
    }
  })
}

const revealObs = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible')
        revealObs.unobserve(entry.target)
      }
    })
  },
  { threshold: 0.1, rootMargin: '-50px' },
)

function initReveals() {
  observeReveals()
  document.querySelectorAll('.reveal').forEach((el) => revealObs.observe(el))
}

// ─── Animated counters (legacy; .num in premium.js) ───
const counters = document.querySelectorAll('.counter-num[data-count]')
const countObs = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return
      const el = entry.target
      const target = parseInt(el.dataset.count, 10)
      const suffix = el.dataset.suffix || ''
      const duration = 2200
      const start = performance.now()
      el.classList.add('counting')

      const tick = (now) => {
        const p = Math.min((now - start) / duration, 1)
        const eased = 1 - Math.pow(1 - p, 4)
        el.textContent = Math.round(eased * target).toLocaleString('en-IN') + suffix
        if (p < 1) requestAnimationFrame(tick)
        else {
          el.classList.remove('counting')
          el.classList.add('done')
        }
      }
      requestAnimationFrame(tick)
      countObs.unobserve(el)
    })
  },
  { threshold: 0.35 },
)
counters.forEach((el) => countObs.observe(el))

// ─── Testimonials ───
const testimonials = [
  { name: 'રમેશભાઈ પટેલ', loc: 'જામજોધપુર', rating: 5, text: 'મારા કમરના દુખાવામાંથી પંચકર્મ સારવાર પછી ઘણી રાહત મળી. ડૉક્ટર સાહેબ ખૂબ જ ધીરજથી સારવાર કરે છે.' },
  { name: 'પ્રિયા શાહ', loc: 'જામનગર', rating: 5, text: 'મારા બાળક માટે સુવર્ણપ્રાશન કરાવ્યું. પુષ્ય નક્ષત્રે ઉપલબ્ધ સેવા ખૂબ સારી છે.' },
  { name: 'કાંતિલાલ મેહતા', loc: 'ધ્રાગધર', rating: 5, text: 'ડાયાબિટીસ અને બીપી બંને નિયંત્રણમાં છે. આયુર્વેદથી ફાયદો થયો.' },
  { name: 'જ્યોત્સના દેસાઈ', loc: 'જામજોધપુર', rating: 5, text: 'ગર્ભ સંસ્કાર કાર્યક્રમ અદ્ભુત અનુભવ હતો.' },
  { name: 'હરેશભાઈ જોશી', loc: 'પોરબંદર', rating: 4, text: 'એસિડિટી અને ગેસની તકલીફ ખતમ. સારી સલાહ મળી.' },
]

let activeT = 0
const quoteEl = document.getElementById('testimonialQuote')
const authorEl = document.getElementById('testimonialAuthor')
const locEl = document.getElementById('testimonialLoc')
const starsEl = document.getElementById('testimonialStars')
const dotsEl = document.getElementById('testimonialDots')
const featuredCard = document.querySelector('.testimonial-slider')

function stars(n) {
  return '★'.repeat(n) + '☆'.repeat(5 - n)
}

function showTestimonial(i) {
  activeT = i
  const t = testimonials[i]
  featuredCard?.classList.remove('testimonial-fade')
  void featuredCard?.offsetWidth
  if (quoteEl) quoteEl.textContent = `" ${t.text} "`
  if (authorEl) authorEl.textContent = t.name
  if (locEl) locEl.textContent = t.loc
  if (starsEl) starsEl.textContent = stars(t.rating)
  dotsEl?.querySelectorAll('.dot').forEach((d, j) => d.classList.toggle('active', j === i))
  featuredCard?.classList.add('testimonial-fade')
}

initTestimonials()
setInterval(() => showTestimonial((activeT + 1) % testimonials.length), 4500)

// Form → WhatsApp
document.getElementById('contactForm')?.addEventListener('submit', (e) => {
  e.preventDefault()
  const fd = new FormData(e.target)
  const text = encodeURIComponent(
    `નમસ્કાર, મારું નામ ${fd.get('name')} છે.\nફોન: ${fd.get('phone')}\n${fd.get('message') || ''}`,
  )
  window.open(`${WHATSAPP}?text=${text}`, '_blank')
  e.target.reset()
  const msg = document.getElementById('formSuccess')
  if (msg) {
    msg.hidden = false
    setTimeout(() => { msg.hidden = true }, 4000)
  }
})

// Lucide + init reveals after dynamic content
function initIcons() {
  if (typeof lucide !== 'undefined') lucide.createIcons()
}
initIcons()
initReveals()
document.getElementById('home')?.classList.add('in-view')

// Re-init testimonials after dynamic dots
function initTestimonials() {
  const dotsEl = document.getElementById('testimonialDots')
  if (!dotsEl) return
  dotsEl.querySelectorAll('.dot').forEach((dot, i) => {
    dot.addEventListener('click', () => showTestimonial(i))
  })
  showTestimonial(activeT)
}

window.amrutamInit = () => {
  initIcons()
  initReveals()
  initTestimonials()
}
