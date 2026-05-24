/* Advanced features — health checker, BA slider, theme, cursor, popup, etc. */
;(function () {
  const WHATSAPP = 'https://wa.me/916355100870'
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  // ─── Premium loader ───
  const loader = document.getElementById('loader')
  function hideLoader() {
    loader?.classList.add('hidden')
    document.body.classList.add('loaded')
  }
  setTimeout(hideLoader, reducedMotion ? 400 : 2000)
  window.addEventListener('load', () => setTimeout(hideLoader, reducedMotion ? 200 : 1800))

  // Loader particles
  const loaderParticles = document.getElementById('loaderParticles')
  if (loaderParticles && !reducedMotion) {
    for (let i = 0; i < 20; i++) {
      const p = document.createElement('span')
      p.className = 'hero-particle'
      p.style.cssText = `left:${Math.random()*100}%;top:${Math.random()*100}%;width:3px;height:3px;--dur:${4+Math.random()*4}s;--delay:${Math.random()*2}s`
      loaderParticles.appendChild(p)
    }
  }

  // ─── Global floating decor ───
  const globalLayer = document.getElementById('globalFloatLayer')
  if (globalLayer && !reducedMotion) {
    const herbs = ['🌿', '🍃', '☘️', '✦', '○']
    for (let i = 0; i < 12; i++) {
      const el = document.createElement('span')
      el.className = i % 3 === 0 ? 'float-glow-orb' : 'float-deco'
      if (el.classList.contains('float-glow-orb')) {
        const size = 80 + Math.random() * 120
        el.style.cssText = `width:${size}px;height:${size}px;left:${Math.random()*100}%;top:${Math.random()*100}%;--od:${6+Math.random()*6}s`
      } else {
        el.textContent = herbs[i % herbs.length]
        el.style.cssText = `left:${Math.random()*100}%;top:${Math.random()*100}%;--dd:${14+Math.random()*12}s;--ddelay:${-Math.random()*8}s;--dop:${0.08+Math.random()*0.12};font-size:${1+Math.random()}rem`
      }
      globalLayer.appendChild(el)
    }
  }

  // ─── Theme toggle ───
  const html = document.documentElement
  const themeBtn = document.getElementById('themeToggle')
  const savedTheme = localStorage.getItem('amrutam-theme')
  if (savedTheme) html.setAttribute('data-theme', savedTheme)
  themeBtn?.addEventListener('click', () => {
    const next = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark'
    if (next === 'light') html.removeAttribute('data-theme')
    else html.setAttribute('data-theme', 'dark')
    localStorage.setItem('amrutam-theme', next === 'light' ? 'light' : 'dark')
    if (typeof lucide !== 'undefined') lucide.createIcons()
  })

  // ─── Custom cursor (desktop) ───
  if (window.matchMedia('(min-width: 1024px) and (pointer: fine)').matches && !reducedMotion) {
    const dot = document.createElement('div')
    const ring = document.createElement('div')
    dot.className = 'cursor-dot'
    ring.className = 'cursor-ring'
    document.body.appendChild(dot)
    document.body.appendChild(ring)
    document.body.classList.add('has-custom-cursor')
    let cx = 0, cy = 0, rx = 0, ry = 0
    document.addEventListener('mousemove', (e) => {
      cx = e.clientX
      cy = e.clientY
      dot.style.left = cx + 'px'
      dot.style.top = cy + 'px'
    })
    function animCursor() {
      rx += (cx - rx) * 0.15
      ry += (cy - ry) * 0.15
      ring.style.left = rx + 'px'
      ring.style.top = ry + 'px'
      requestAnimationFrame(animCursor)
    }
    animCursor()
    document.querySelectorAll('a, button, .magnetic').forEach((el) => {
      el.addEventListener('mouseenter', () => ring.classList.add('magnetic'))
      el.addEventListener('mouseleave', () => ring.classList.remove('magnetic'))
    })
  }

  // ─── 3D cards (all tilt-card + card-3d) ───
  document.querySelectorAll('.tilt-card, .card-3d, .bento-card, .treatment-card, .feature-card, .ai-result-card, .wellness-card').forEach((card) => {
    card.classList.add('card-3d')
    if (reducedMotion || card.dataset.tiltInit) return
    card.dataset.tiltInit = '1'
    card.addEventListener('mousemove', (e) => {
      const r = card.getBoundingClientRect()
      const x = (e.clientX - r.left) / r.width - 0.5
      const y = (e.clientY - r.top) / r.height - 0.5
      card.style.transform = `perspective(900px) rotateX(${y * -12}deg) rotateY(${x * 12}deg) translateY(-4px) scale(1.02)`
    })
    card.addEventListener('mouseleave', () => { card.style.transform = '' })
  })

  // ─── AI Health Checker ───
  const HEALTH_DATA = {
    headache: {
      ayurveda: 'શિરોધારા અને નાસ્ય થેરાપી વાત-પિત્ત સંતુલન કરે છે.',
      treatment: 'પંચકર્મ + શિરોબસ્તિ / માથાના દુખાવા સારવાર',
      wellness: 'યોગ, પ્રાણાયામ, તલ લગાવવું, નિયમિત નિદ્રા.',
    },
    acidity: {
      ayurveda: 'પિત્ત દોષ સંતુલન — ઠંડા આહારથી બચો, અગ્નિ બળ વધારો.',
      treatment: 'એસિડિટી & પાચન સારવાર, વિરેચન (જરૂર પડે તો)',
      wellness: 'દહી, શાકભાજી, હલકું ભોજન, રાત્રે ભારે ભોજન નહીં.',
    },
    stress: {
      ayurveda: 'મન શાંત કરવા માટે મેડિટેશન, બ્રાહ્મી, શંકુપુષ્પી.',
      treatment: 'શિરોધારા, અભ્યંગ, સ્વસ્થ વિહાર સલાહ',
      wellness: 'પ્રાણાયામ, સૂર્ય નમસ્કાર, ડિજિટલ ડિટોક્સ.',
    },
    'joint-pain': {
      ayurveda: 'વાત દોષ — ગરમ તેલ માલિશ, સૂંઠ, અશ્વગંધા.',
      treatment: 'સાંધા દુખાવા + પંચકર્મ (બસ્તિ, સ્વેદન)',
      wellness: 'હલકી વોક, ઠંડાથી બચો, તલ અને ગાયનું ઘી.',
    },
    insomnia: {
      ayurveda: 'વાત સંતુલન, રાત્રે દૂધ + ખંડ, શંકુપુષ્પી.',
      treatment: 'અનિદ્રા થેરાપી, શિરોધારા',
      wellness: 'નિયમિત સમયે સૂવું, મોબાઇલ દૂર, શાંત વાતાવરણ.',
    },
    digestion: {
      ayurveda: 'અજીર્ણ દૂર — હિંગ, જીરું, લવંગ, ગરમ પાણી.',
      treatment: 'કબજિયાત / ગેસ / પાચન સારવાર',
      wellness: 'જીરાનું પાણી, ચવીને ખાવું, ભોજન પછી ટહુકો.',
    },
  }

  const symptomLabels = {
    headache: 'માથાનો દુખાવો',
    acidity: 'એસિડિટી',
    stress: 'તણાવ',
    'joint-pain': 'સાંધાનો દુખાવો',
    insomnia: 'અનિદ્રા',
    digestion: 'પાચન સમસ્યા',
  }

  let selectedSymptom = null
  const chips = document.querySelectorAll('.symptom-chip')
  const resultsEl = document.getElementById('aiResults')
  const analyzeBtn = document.getElementById('aiAnalyzeBtn')

  chips.forEach((chip) => {
    chip.addEventListener('click', () => {
      chips.forEach((c) => c.classList.remove('selected'))
      chip.classList.add('selected')
      selectedSymptom = chip.dataset.symptom
      analyzeBtn.disabled = false
    })
  })

  analyzeBtn?.addEventListener('click', () => {
    if (!selectedSymptom || !HEALTH_DATA[selectedSymptom]) return
    const d = HEALTH_DATA[selectedSymptom]
    analyzeBtn.classList.add('loading')
    analyzeBtn.innerHTML = '<span class="pulse-dot"></span> વિશ્લેષણ થઈ રહ્યું છે...'

    setTimeout(() => {
      resultsEl.innerHTML = `
        <div class="ai-result-card card-3d"><h4><i data-lucide="leaf"></i> આયુર્વેદ સૂચન</h4><p>${d.ayurveda}</p></div>
        <div class="ai-result-card card-3d"><h4><i data-lucide="stethoscope"></i> સુચવેલ સારવાર</h4><p>${d.treatment}</p></div>
        <div class="ai-result-card card-3d"><h4><i data-lucide="heart"></i> વેલનેસ સલાહ</h4><p>${d.wellness}</p></div>
      `
      resultsEl.classList.add('visible')
      analyzeBtn.classList.remove('loading')
      analyzeBtn.innerHTML = '<i data-lucide="sparkles"></i> પુનઃ વિશ્લેષણ કરો'
      if (typeof lucide !== 'undefined') lucide.createIcons()
      resultsEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
    }, reducedMotion ? 100 : 1200)
  })

  // ─── Before/After slider ───
  const baData = {
    hair: { before: 'પહેલાં — વાળ ખરવા', after: 'પછી — મજબૂત વાળ' },
    skin: { before: 'પહેલાં — ત્વચા રોગ', after: 'પછી — તેજસ્વી ત્વચા' },
    therapy: { before: 'પહેલાં — થેરાપી', after: 'પછી — પરિણામ' },
  }
  let activeBa = 'hair'
  const baBefore = document.getElementById('baBefore')
  const baAfterLabel = document.getElementById('baAfterLabel')
  const baBeforeInner = document.getElementById('baBeforeInner')
  const baHandle = document.getElementById('baHandle')
  const baContainer = document.getElementById('baContainer')

  function setBaTab(key) {
    activeBa = key
    document.querySelectorAll('.ba-tab').forEach((t) => t.classList.toggle('active', t.dataset.ba === key))
    if (baBeforeInner) baBeforeInner.textContent = baData[key].before
    if (baAfterLabel) baAfterLabel.textContent = baData[key].after
  }
  document.querySelectorAll('.ba-tab').forEach((tab) => {
    tab.addEventListener('click', () => setBaTab(tab.dataset.ba))
  })
  setBaTab('hair')

  if (baContainer && baHandle && baBefore) {
    let dragging = false
    const setPos = (clientX) => {
      const rect = baContainer.getBoundingClientRect()
      let pct = ((clientX - rect.left) / rect.width) * 100
      pct = Math.max(8, Math.min(92, pct))
      baBefore.style.width = pct + '%'
      baHandle.style.left = pct + '%'
    }
    const start = (x) => { dragging = true; setPos(x) }
    const move = (x) => { if (dragging) setPos(x) }
    baHandle.addEventListener('mousedown', (e) => { e.preventDefault(); start(e.clientX) })
    window.addEventListener('mousemove', (e) => move(e.clientX))
    window.addEventListener('mouseup', () => { dragging = false })
    baHandle.addEventListener('touchstart', (e) => start(e.touches[0].clientX), { passive: true })
    window.addEventListener('touchmove', (e) => { if (e.touches[0]) move(e.touches[0].clientX) }, { passive: true })
    window.addEventListener('touchend', () => { dragging = false })
  }

  // ─── Timeline reveal ───
  const timeline = document.getElementById('panchTimeline')
  if (timeline) {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) timeline.classList.add('in-view')
    }, { threshold: 0.2 })
    obs.observe(timeline)
  }

  // ─── Wellness carousel (duplicate in HTML) ───
  const wellnessData = [
    { tag: 'આયુર્વેદ', title: 'સવારે ગરમ પાણી', text: 'ઉઠતાં જ એક ગ્લાસ ગરમ પાણી પીવાથી અગ્નિ સક્રિય થાય.' },
    { tag: 'આહાર', title: 'મોસમી ખોરાક', text: 'ઉનાળામાં ઠંડા ખોરાક, શિયાળામાં ગરમ ખોરાક લો.' },
    { tag: 'રિતુ', title: 'વર્ષા ઋતુ', text: 'પાચન મજબૂત રાખો — હળવું ભોજન પસંદ કરો.' },
    { tag: 'પ્રતિરક્ષણ', title: 'ચ્યવનપ્રાશ', text: 'શિયાળામાં પ્રતિરક્ષણ વધારવા માટે પરંપરાગત રસાયણ.' },
    { tag: 'યોગ', title: 'પ્રાણાયામ', text: 'રોજ 10 મિનિટ અનુલોમ-વિલોમ મન શાંત કરે છે.' },
    { tag: 'નિદ્રા', title: 'રાત્રે 10 વાગ્યા પહેલાં', text: 'નિયમિત નિદ્રા વાત દોષ સંતુલિત કરે છે.' },
  ]
  const wTrack = document.getElementById('wellnessTrack')
  if (wTrack) {
    const cards = [...wellnessData, ...wellnessData].map((w) => `
      <div class="wellness-card card-3d">
        <span class="tag">${w.tag}</span>
        <h4 style="margin:0.5rem 0;font-size:1.1rem">${w.title}</h4>
        <p style="font-size:0.9rem;opacity:0.85">${w.text}</p>
      </div>`).join('')
    wTrack.innerHTML = cards
  }

  // ─── Floating testimonial bg ───
  const floatBg = document.getElementById('testimonialsFloatBg')
  if (floatBg && !reducedMotion) {
    const snippets = ['ખૂબ સારી સેવા!', 'પંચકર્મ અદ્ભુત', 'ડૉક્ટર સાહેબ ધીરજળુ', 'આયુર્વેદથી ફાયદો']
    snippets.forEach((t, i) => {
      const el = document.createElement('div')
      el.className = 'float-review'
      el.textContent = t
      el.style.cssText = `left:${10+i*22}%;top:${15+(i%3)*25}%;--fr:${18+i*3}s`
      floatBg.appendChild(el)
    })
  }

  // ─── Book popup at 40% scroll ───
  const popup = document.getElementById('bookPopup')
  const popupClose = document.getElementById('bookPopupClose')
  let popupShown = sessionStorage.getItem('popup-shown') === '1'
  window.addEventListener('scroll', () => {
    const pct = window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)
    if (pct > 0.4 && !popupShown && popup) {
      popup.classList.add('visible')
      popupShown = true
      sessionStorage.setItem('popup-shown', '1')
    }
  }, { passive: true })
  popupClose?.addEventListener('click', () => popup?.classList.remove('visible'))

  // ─── Newsletter ───
  document.getElementById('newsletterForm')?.addEventListener('submit', (e) => {
    e.preventDefault()
    const input = e.target.querySelector('input')
    alert('આભાર! ' + (input?.value || '') + ' — સબ્સ્ક્રાઇબ થયું.')
    e.target.reset()
  })

  // ─── Optional hover sound (very subtle — off by default) ───
  // Uncomment to enable: new Audio('data:audio/wav;base64,...') on chip click

  // ─── Magnetic buttons ───
  document.querySelectorAll('.btn-cinematic, .btn-glow, .pulse-btn, .magnetic').forEach((b) => b.classList.add('magnetic', 'pulse-btn'))

  // Re-init lucide after dynamic content
  window.featuresInit = () => {
    if (typeof lucide !== 'undefined') lucide.createIcons()
    document.querySelectorAll('.tilt-card, .card-3d, .bento-card').forEach((card) => {
      if (!card.dataset.tiltBound) {
        card.dataset.tiltBound = '1'
      }
    })
  }
})()
