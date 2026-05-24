/* Premium motion — particles, parallax, tilt, GSAP-like feel */
;(function () {
  const PHONE = '6355100870'
  const WHATSAPP = `https://wa.me/91${PHONE}`

  // Particles
  const particleBox = document.getElementById('heroParticles')
  if (particleBox) {
    for (let i = 0; i < 28; i++) {
      const p = document.createElement('span')
      p.className = 'hero-particle'
      const size = 2 + Math.random() * 5
      p.style.cssText = `
        width:${size}px;height:${size}px;
        left:${Math.random() * 100}%;top:${Math.random() * 100}%;
        --dur:${6 + Math.random() * 8}s;
        --delay:${Math.random() * 5}s;
        --op:${0.2 + Math.random() * 0.5};
      `
      particleBox.appendChild(p)
    }
  }

  // Floating leaves
  const leavesBox = document.getElementById('heroLeaves')
  const leafChars = ['🌿', '🍃', '🌱', '☘️']
  if (leavesBox) {
    for (let i = 0; i < 14; i++) {
      const leaf = document.createElement('span')
      leaf.className = 'hero-leaf'
      leaf.textContent = leafChars[i % leafChars.length]
      leaf.style.cssText = `
        left:${Math.random() * 95}%;
        top:${Math.random() * 90}%;
        --leaf-dur:${10 + Math.random() * 14}s;
        --leaf-delay:${-Math.random() * 10}s;
        font-size:${1.2 + Math.random() * 1.5}rem;
        opacity:${0.2 + Math.random() * 0.25};
      `
      leavesBox.appendChild(leaf)
    }
  }

  // Hero mouse parallax
  const hero = document.getElementById('home')
  const stage = document.getElementById('heroStageInner')
  const heroContent = document.querySelector('.hero-content')
  let mx = 0
  let my = 0
  let tx = 0
  let ty = 0

  function onHeroMove(e) {
    if (!hero) return
    const rect = hero.getBoundingClientRect()
    mx = (e.clientX - rect.left) / rect.width - 0.5
    my = (e.clientY - rect.top) / rect.height - 0.5
    tx = mx * 18
    ty = my * 14
  }

  function animateParallax() {
    if (stage) {
      stage.style.transform = `rotateY(${mx * 6}deg) rotateX(${-my * 5}deg) translate(${tx * 0.3}px, ${ty * 0.3}px)`
    }
    if (heroContent) {
      heroContent.style.transform = `translate(${mx * -8}px, ${my * -6}px)`
    }
    document.querySelectorAll('[data-parallax]').forEach((el) => {
      const speed = parseFloat(el.dataset.parallax) || 0.05
      const y = window.scrollY * speed
      el.style.transform = `translateY(${y}px)`
    })
    requestAnimationFrame(animateParallax)
  }

  hero?.addEventListener('mousemove', onHeroMove)
  hero?.addEventListener('mouseleave', () => { mx = my = 0 })
  requestAnimationFrame(animateParallax)

  // Bento glow position (tilt handled in features.js)
  document.querySelectorAll('.bento-card').forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const r = card.getBoundingClientRect()
      card.style.setProperty('--mx', `${((e.clientX - r.left) / r.width) * 100}%`)
      card.style.setProperty('--my', `${((e.clientY - r.top) / r.height) * 100}%`)
    })
  })

  // Stagger reveal for bento
  const bentoObs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return
        const cards = entry.target.querySelectorAll('.bento-card')
        cards.forEach((c, i) => {
          c.style.opacity = '0'
          c.style.transform = 'translateY(30px)'
          setTimeout(() => {
            c.style.transition = 'opacity 0.6s cubic-bezier(0.22,1,0.36,1), transform 0.6s cubic-bezier(0.22,1,0.36,1)'
            c.style.opacity = '1'
            c.style.transform = 'translateY(0)'
          }, i * 80)
        })
        bentoObs.unobserve(entry.target)
      })
    },
    { threshold: 0.15 },
  )
  document.querySelectorAll('.bento-grid').forEach((g) => bentoObs.observe(g))

  // Counters — Panchkarma sessions
  document.querySelectorAll('[data-count]').forEach((el) => {
    const obs = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return
        const target = +el.dataset.count
        const suffix = el.dataset.suffix || ''
        const start = performance.now()
        const dur = 2400
        const tick = (now) => {
          const p = Math.min((now - start) / dur, 1)
          const eased = 1 - Math.pow(1 - p, 4)
          el.textContent = Math.round(eased * target).toLocaleString('en-IN') + suffix
          if (p < 1) requestAnimationFrame(tick)
          else el.classList.add('done')
        }
        requestAnimationFrame(tick)
        obs.disconnect()
      },
      { threshold: 0.35 },
    )
    obs.observe(el)
  })

  // Gallery blur reveal
  document.querySelectorAll('.gallery-lux-item').forEach((item, i) => {
    item.style.opacity = '0'
    item.style.filter = 'blur(8px)'
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setTimeout(() => {
            item.style.transition = 'opacity 0.7s, filter 0.7s, transform 0.5s'
            item.style.opacity = '1'
            item.style.filter = 'blur(0)'
          }, i * 100)
          obs.disconnect()
        }
      },
      { threshold: 0.1 },
    )
    obs.observe(item)
  })

  window.WHATSAPP = WHATSAPP
})()
