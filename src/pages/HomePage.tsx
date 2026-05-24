import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import type { FormEvent, MouseEventHandler, ReactNode } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import * as THREE from 'three'
import {
  Activity,
  ArrowRight,
  Bot,
  Brain,
  CalendarClock,
  Check,
  ChevronRight,
  CircleDot,
  Flame,
  Flower2,
  HeartPulse,
  Image,
  Leaf,
  MapPin,
  Menu,
  MessageCircle,
  Moon,
  Navigation,
  Phone,
  Play,
  Send,
  ShieldCheck,
  Sparkles,
  Star,
  Sun,
  Volume2,
  VolumeX,
  Waves,
  X,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

const CLINIC_NAME = 'અમૃતમ આયુર્વેદ & પંચકર્મ ચિકિત્સાલય'
const PHONE = '6355100870'
const PHONE_DISPLAY = '+91 63551 00870'
const WHATSAPP_URL = `https://wa.me/91${PHONE}`
const ADDRESS = 'Court Road, beside Punjabi Store, Jamjodhpur'

type ThemeMode = 'day' | 'night'

type SoundApi = {
  soundOn: boolean
  setSoundOn: (enabled: boolean) => void
  playSound: (tone?: number) => void
}

type ButtonVariant = 'primary' | 'secondary' | 'ghost'

type BodyZone = {
  id: string
  label: string
  position: { x: number; y: number }
  problem: string
  solution: string
  therapy: string
}

type Dosha = 'Vata' | 'Pitta' | 'Kapha'

const navItems = [
  { id: 'experience', label: 'Experience' },
  { id: 'body-map', label: 'Body Map' },
  { id: 'journey', label: 'Panchkarma' },
  { id: 'dosha', label: 'Dosha' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'contact', label: 'Book' },
]

const heroCounters = [
  { value: '01', label: 'Root-cause protocol' },
  { value: '05', label: 'Panchkarma phases' },
  { value: '24h', label: 'AI-style wellness intake' },
]

const bodyZones: BodyZone[] = [
  {
    id: 'head',
    label: 'Head',
    position: { x: 50, y: 15 },
    problem: 'Migraine, stress, insomnia',
    solution: 'Nasya, Shirodhara, calming herbs',
    therapy: 'Recommended: Shirodhara + Nasya protocol',
  },
  {
    id: 'chest',
    label: 'Chest',
    position: { x: 50, y: 34 },
    problem: 'Low immunity, breath imbalance',
    solution: 'Rasayana support, steam, Pranayama rhythm',
    therapy: 'Recommended: Swedana + respiratory care',
  },
  {
    id: 'stomach',
    label: 'Stomach',
    position: { x: 50, y: 49 },
    problem: 'Acidity, gas, constipation',
    solution: 'Agni correction, Virechana, diet reset',
    therapy: 'Recommended: Virechana + digestive plan',
  },
  {
    id: 'skin',
    label: 'Skin',
    position: { x: 31, y: 44 },
    problem: 'Rashes, dull skin, heat imbalance',
    solution: 'Rakta shodhan, lepam, Pitta cooling',
    therapy: 'Recommended: Detox + external lepa therapy',
  },
  {
    id: 'joints',
    label: 'Joints',
    position: { x: 69, y: 66 },
    problem: 'Joint pain, stiffness, Vata dryness',
    solution: 'Abhyanga, Basti, medicated steam',
    therapy: 'Recommended: Basti + Kati/Pichu care',
  },
]

const journeySteps = [
  {
    title: 'Diagnosis',
    gu: 'નાડી, દોષ અને જીવનશૈલીનું ડીપ સ્કેન',
    copy: 'A refined intake experience maps symptoms to prakriti, agni, sleep and stress patterns.',
    icon: Brain,
  },
  {
    title: 'Detox',
    gu: 'ટોક્સિન રિલીઝ અને અગ્નિ સુધારણા',
    copy: 'Preparatory therapies open channels before deeper Panchkarma cleansing begins.',
    icon: Waves,
  },
  {
    title: 'Healing',
    gu: 'શરીર અને મનને શાંત કરતું સંકલિત ઉપચાર',
    copy: 'Oil, steam, herbs and rhythm bring the nervous system into a restorative state.',
    icon: HeartPulse,
  },
  {
    title: 'Therapy',
    gu: 'વ્યક્તિગત પંચકર્મ પ્રોટોકોલ',
    copy: 'Nasya, Basti, Virechana or Shirodhara are matched to each person, not a template.',
    icon: Flower2,
  },
  {
    title: 'Recovery',
    gu: 'આહાર, નિંદ્રા અને ઊર્જા પુનઃસ્થાપન',
    copy: 'A guided reset rebuilds digestion, immunity and resilience after treatment.',
    icon: ShieldCheck,
  },
  {
    title: 'Transformation',
    gu: 'નવી હળવાશ, નવી ઊર્જા, નવી રૂટિન',
    copy: 'The outcome is not only relief; it is a more intelligent way to live in the body.',
    icon: Sparkles,
  },
]

const timelineItems = [
  ['5000 BCE', 'Ayurveda emerges as a living science of body, mind and rhythm.'],
  ['Classical Era', 'Dosha, agni, dhatu and Panchkarma become structured healing systems.'],
  ['Today', 'Digital intake, elegant UX and precise lifestyle mapping modernize the journey.'],
  ['Future', 'Personalized Ayurveda becomes a premium wellness operating system.'],
]

const symptoms = [
  'Migraine',
  'Acidity',
  'Stress',
  'Joint pain',
  'Insomnia',
  'Skin flare-up',
  'Low energy',
  'Hair fall',
]

const treatmentRecommendations: Record<string, string> = {
  Migraine: 'Nasya with Shirodhara and cooling lifestyle rhythm.',
  Acidity: 'Agni balancing, Virechana consideration and Pitta-friendly diet.',
  Stress: 'Abhyanga, Shirodhara and breath-led nervous system reset.',
  'Joint pain': 'Basti, local oil therapy and Vata-reducing routine.',
  Insomnia: 'Shirodhara, Brahmi-based support and evening sleep ritual.',
  'Skin flare-up': 'Rakta shodhan, Pitta cooling and herbal lepa care.',
  'Low energy': 'Rasayana, digestion rebuild and seasonal immunity plan.',
  'Hair fall': 'Nasya, scalp oil therapy and stress-digestion correction.',
}

const doshaQuestions = [
  {
    id: 'sleep',
    label: 'Sleep pattern',
    options: [
      { label: 'Light / interrupted', dosha: 'Vata' as Dosha },
      { label: 'Short but intense', dosha: 'Pitta' as Dosha },
      { label: 'Deep and heavy', dosha: 'Kapha' as Dosha },
    ],
  },
  {
    id: 'digestion',
    label: 'Digestion',
    options: [
      { label: 'Irregular', dosha: 'Vata' as Dosha },
      { label: 'Strong / acidic', dosha: 'Pitta' as Dosha },
      { label: 'Slow / heavy', dosha: 'Kapha' as Dosha },
    ],
  },
  {
    id: 'stress',
    label: 'Stress response',
    options: [
      { label: 'Anxious / restless', dosha: 'Vata' as Dosha },
      { label: 'Irritable / heated', dosha: 'Pitta' as Dosha },
      { label: 'Withdrawn / low', dosha: 'Kapha' as Dosha },
    ],
  },
  {
    id: 'appetite',
    label: 'Appetite',
    options: [
      { label: 'Comes and goes', dosha: 'Vata' as Dosha },
      { label: 'Sharp hunger', dosha: 'Pitta' as Dosha },
      { label: 'Mild hunger', dosha: 'Kapha' as Dosha },
    ],
  },
]

const testimonials = [
  {
    name: 'Priya S.',
    text: 'It felt less like a clinic visit and more like a wellness intelligence session.',
    depth: 'translate-z-24',
  },
  {
    name: 'Ramesh P.',
    text: 'The Panchkarma plan was calm, premium and deeply personal.',
    depth: 'translate-z-10',
  },
  {
    name: 'Jignesh M.',
    text: 'My acidity protocol finally explained what was happening inside my body.',
    depth: 'translate-z-32',
  },
  {
    name: 'Aarti D.',
    text: 'The experience made Ayurveda feel modern without losing its soul.',
    depth: 'translate-z-16',
  },
]

const galleryItems = [
  { title: 'Ritual Therapy Suite', tag: 'Panchkarma', accent: 'emerald' },
  { title: 'Herbal Intelligence Bar', tag: 'Rasayana', accent: 'gold' },
  { title: 'Shirodhara Chamber', tag: 'Mind reset', accent: 'saffron' },
  { title: 'Diagnosis Console', tag: 'Dosha scan', accent: 'bronze' },
]

const journalItems = [
  {
    title: 'Monsoon Immunity Protocol',
    copy: 'Seasonal herbs, warm digestion and breath-led routines for damp-weather resilience.',
    icon: Leaf,
  },
  {
    title: 'Pitta Cooling Diet',
    copy: 'Simple food intelligence for acidity, heat, inflammation and late-night screen fatigue.',
    icon: Flame,
  },
  {
    title: 'Sleep Like A Ritual',
    copy: 'A 40-minute night routine using oil, breath and sensory quiet to restore deep rest.',
    icon: Moon,
  },
]

function useInteractionSound(): SoundApi {
  const [soundOn, setSoundOn] = useState(false)
  const contextRef = useRef<AudioContext | null>(null)

  const playSound = useCallback(
    (tone = 432) => {
      if (!soundOn || typeof window === 'undefined') return

      const fallbackWindow = window as unknown as { webkitAudioContext?: typeof AudioContext }
      const AudioContextCtor = window.AudioContext || fallbackWindow.webkitAudioContext
      if (!AudioContextCtor) return

      if (!contextRef.current) {
        contextRef.current = new AudioContextCtor()
      }

      const context = contextRef.current
      const oscillator = context.createOscillator()
      const gain = context.createGain()

      oscillator.frequency.value = tone
      oscillator.type = 'sine'
      gain.gain.setValueAtTime(0.0001, context.currentTime)
      gain.gain.exponentialRampToValueAtTime(0.045, context.currentTime + 0.015)
      gain.gain.exponentialRampToValueAtTime(0.0001, context.currentTime + 0.18)

      oscillator.connect(gain)
      gain.connect(context.destination)
      oscillator.start()
      oscillator.stop(context.currentTime + 0.2)
    },
    [soundOn],
  )

  return { soundOn, setSoundOn, playSound }
}

function getInitialTheme(): ThemeMode {
  const hour = new Date().getHours()
  return hour >= 6 && hour < 18 ? 'day' : 'night'
}

function MagneticButton({
  children,
  href,
  variant = 'primary',
  className = '',
  onClick,
  playSound,
}: {
  children: ReactNode
  href?: string
  variant?: ButtonVariant
  className?: string
  onClick?: () => void
  playSound?: (tone?: number) => void
}) {
  const handleMove: MouseEventHandler<HTMLElement> = (event) => {
    const rect = event.currentTarget.getBoundingClientRect()
    const x = event.clientX - rect.left - rect.width / 2
    const y = event.clientY - rect.top - rect.height / 2
    event.currentTarget.style.setProperty('--mx', `${x * 0.18}px`)
    event.currentTarget.style.setProperty('--my', `${y * 0.18}px`)
  }

  const handleLeave: MouseEventHandler<HTMLElement> = (event) => {
    event.currentTarget.style.setProperty('--mx', '0px')
    event.currentTarget.style.setProperty('--my', '0px')
  }

  const classes = `magnetic-button magnetic-button-${variant} ${className}`

  if (href) {
    return (
      <motion.a
        href={href}
        className={classes}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        onMouseEnter={() => playSound?.(528)}
        whileTap={{ scale: 0.98 }}
      >
        <span>{children}</span>
      </motion.a>
    )
  }

  return (
    <motion.button
      type="button"
      className={classes}
      onClick={() => {
        playSound?.(396)
        onClick?.()
      }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      onMouseEnter={() => playSound?.(528)}
      whileTap={{ scale: 0.98 }}
    >
      <span>{children}</span>
    </motion.button>
  )
}

function IconChip({ Icon, label }: { Icon: LucideIcon; label: string }) {
  return (
    <div className="icon-chip">
      <Icon className="h-4 w-4" />
      <span>{label}</span>
    </div>
  )
}

function SectionHeader({
  eyebrow,
  title,
  copy,
}: {
  eyebrow: string
  title: string
  copy: string
}) {
  return (
    <div className="gsap-reveal mx-auto mb-10 max-w-4xl text-center md:mb-16">
      <p className="section-eyebrow">{eyebrow}</p>
      <h2 className="section-title">{title}</h2>
      <p className="section-copy">{copy}</p>
    </div>
  )
}

function EnergyCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const shouldReduceMotion = useReducedMotion()

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5))

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100)
    camera.position.z = 7

    const particleCount = 650
    const geometry = new THREE.BufferGeometry()
    const positions = new Float32Array(particleCount * 3)

    for (let i = 0; i < particleCount; i += 1) {
      const radius = 1.2 + Math.random() * 3.4
      const angle = Math.random() * Math.PI * 2
      const height = (Math.random() - 0.5) * 3.8
      positions[i * 3] = Math.cos(angle) * radius
      positions[i * 3 + 1] = height
      positions[i * 3 + 2] = Math.sin(angle) * radius
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))

    const particles = new THREE.Points(
      geometry,
      new THREE.PointsMaterial({
        color: new THREE.Color('#d9b35f'),
        size: 0.026,
        transparent: true,
        opacity: 0.78,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    )

    const knot = new THREE.Mesh(
      new THREE.TorusKnotGeometry(1.2, 0.035, 180, 12),
      new THREE.MeshBasicMaterial({
        color: new THREE.Color('#9fe7bc'),
        wireframe: true,
        transparent: true,
        opacity: 0.22,
      }),
    )

    scene.add(particles, knot)

    const resize = () => {
      const parent = canvas.parentElement
      const width = parent?.clientWidth || window.innerWidth
      const height = parent?.clientHeight || window.innerHeight
      renderer.setSize(width, height, false)
      camera.aspect = width / height
      camera.updateProjectionMatrix()
    }

    let rafId = 0
    const animate = () => {
      if (!shouldReduceMotion) {
        particles.rotation.y += 0.0012
        particles.rotation.x = Math.sin(Date.now() * 0.00025) * 0.18
        knot.rotation.x += 0.004
        knot.rotation.y += 0.006
      }

      renderer.render(scene, camera)
      rafId = requestAnimationFrame(animate)
    }

    resize()
    animate()
    window.addEventListener('resize', resize)

    return () => {
      window.removeEventListener('resize', resize)
      cancelAnimationFrame(rafId)
      geometry.dispose()
      ;(particles.material as { dispose: () => void }).dispose()
      knot.geometry.dispose()
      ;(knot.material as { dispose: () => void }).dispose()
      renderer.dispose()
    }
  }, [shouldReduceMotion])

  return <canvas ref={canvasRef} className="energy-canvas" aria-hidden="true" />
}

function PremiumCursor() {
  const [position, setPosition] = useState({ x: -100, y: -100 })
  const [trail, setTrail] = useState<Array<{ x: number; y: number; id: number }>>([])

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return undefined

    let id = 0
    const onPointerMove = (event: PointerEvent) => {
      const next = { x: event.clientX, y: event.clientY }
      setPosition(next)
      id += 1
      setTrail((items) => [...items.slice(-9), { ...next, id }])
    }

    window.addEventListener('pointermove', onPointerMove, { passive: true })
    return () => window.removeEventListener('pointermove', onPointerMove)
  }, [])

  return (
    <div className="premium-cursor" aria-hidden="true">
      <motion.div className="cursor-core" animate={{ x: position.x - 12, y: position.y - 12 }} />
      {trail.map((item, index) => (
        <motion.span
          key={item.id}
          className="cursor-trail"
          initial={{ opacity: 0.4, scale: 1 }}
          animate={{ x: item.x - 4, y: item.y - 4, opacity: 0, scale: 0.2 }}
          transition={{ duration: 0.55 + index * 0.02 }}
        />
      ))}
    </div>
  )
}

function CinematicNav({
  themeMode,
  setThemeMode,
  sound,
  onNavigate,
}: {
  themeMode: ThemeMode
  setThemeMode: (mode: ThemeMode) => void
  sound: SoundApi
  onNavigate: (id: string) => void
}) {
  const [open, setOpen] = useState(false)

  return (
    <>
      <motion.header
        className="site-nav"
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      >
        <button type="button" className="brand-mark" onClick={() => onNavigate('home')}>
          <span className="brand-symbol">અ</span>
          <span>
            <strong>અમૃતમ</strong>
            <small>Future Ayurveda</small>
          </span>
        </button>

        <nav className="nav-links" aria-label="Primary navigation">
          {navItems.map((item) => (
            <button key={item.id} type="button" onClick={() => onNavigate(item.id)}>
              {item.label}
            </button>
          ))}
        </nav>

        <div className="nav-actions">
          <button
            type="button"
            className="nav-icon-button"
            aria-label="Toggle time theme"
            onClick={() => setThemeMode(themeMode === 'night' ? 'day' : 'night')}
          >
            {themeMode === 'night' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
          <button
            type="button"
            className="nav-icon-button"
            aria-label="Toggle sound"
            onClick={() => sound.setSoundOn(!sound.soundOn)}
          >
            {sound.soundOn ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
          </button>
          <MagneticButton onClick={() => window.dispatchEvent(new CustomEvent('open-appointment'))} playSound={sound.playSound}>
            <CalendarClock className="h-4 w-4" />
            Book
          </MagneticButton>
          <button type="button" className="mobile-menu-button" onClick={() => setOpen(true)} aria-label="Open menu">
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <>
            <motion.button
              type="button"
              className="mobile-menu-backdrop"
              aria-label="Close menu"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
            />
            <motion.aside
              className="mobile-menu-panel"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 26, stiffness: 260 }}
            >
              <div className="flex items-center justify-between">
                <span className="font-semibold">{CLINIC_NAME}</span>
                <button type="button" className="nav-icon-button" onClick={() => setOpen(false)} aria-label="Close menu">
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="mt-8 grid gap-3">
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    className="mobile-menu-link"
                    onClick={() => {
                      setOpen(false)
                      onNavigate(item.id)
                    }}
                  >
                    {item.label}
                    <ChevronRight className="h-4 w-4" />
                  </button>
                ))}
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  )
}

function HerbalParticles() {
  return (
    <div className="herbal-particles" aria-hidden="true">
      {Array.from({ length: 28 }).map((_, index) => (
        <span
          key={index}
          style={{
            '--x': `${(index * 37) % 100}%`,
            '--delay': `${index * 0.28}s`,
            '--size': `${6 + (index % 5) * 3}px`,
          } as React.CSSProperties}
        />
      ))}
    </div>
  )
}

function HeroSection({ sound, onNavigate }: { sound: SoundApi; onNavigate: (id: string) => void }) {
  return (
    <section id="home" className="hero-section">
      <div className="mesh-field" aria-hidden="true" />
      <div className="light-rays" aria-hidden="true" />
      <div className="fog-layer" aria-hidden="true" />
      <EnergyCanvas />
      <HerbalParticles />

      <div className="hero-grid">
        <motion.div
          className="hero-copy"
          initial={{ opacity: 0, y: 36 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="hero-kicker">
            <Sparkles className="h-4 w-4" />
            Ancient Ayurveda meets futuristic technology
          </div>
          <h1>પ્રાચીન આયુર્વેદ હવે ભવિષ્યના અનુભવ સાથે</h1>
          <p className="hero-subtitle">Luxury Panchkarma • Holistic Healing • Modern Ayurveda</p>
          <div className="hero-actions">
            <MagneticButton onClick={() => window.dispatchEvent(new CustomEvent('open-appointment'))} playSound={sound.playSound}>
              Book Consultation
              <ArrowRight className="h-4 w-4" />
            </MagneticButton>
            <MagneticButton href={WHATSAPP_URL} variant="secondary" playSound={sound.playSound}>
              WhatsApp Now
              <MessageCircle className="h-4 w-4" />
            </MagneticButton>
          </div>
          <div className="hero-counter-row">
            {heroCounters.map((item, index) => (
              <motion.div
                key={item.label}
                className="hero-counter"
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + index * 0.12 }}
              >
                <strong>{item.value}</strong>
                <span>{item.label}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          className="hero-card-wrap"
          initial={{ opacity: 0, rotateX: 12, y: 48 }}
          animate={{ opacity: 1, rotateX: 0, y: 0 }}
          transition={{ duration: 1.1, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="hero-glass-card">
            <div className="card-scanline" />
            <div className="card-header">
              <span className="status-dot" />
              <span>Live healing interface</span>
            </div>
            <h2>{CLINIC_NAME}</h2>
            <p>Where Panchkarma becomes an intelligent, cinematic wellness protocol.</p>
            <div className="protocol-stack">
              <IconChip Icon={Brain} label="Dosha Scan" />
              <IconChip Icon={Waves} label="Energy Flow" />
              <IconChip Icon={Leaf} label="Herbal Matrix" />
            </div>
            <button type="button" className="glass-link" onClick={() => onNavigate('experience')}>
              Enter Experience
              <Play className="h-4 w-4" />
            </button>
          </div>

          <motion.div className="floating-ui-card floating-ui-card-a" animate={{ y: [0, -14, 0] }} transition={{ duration: 5, repeat: Infinity }}>
            <CircleDot className="h-4 w-4 text-emerald-300" />
            Nervous system calm
          </motion.div>
          <motion.div className="floating-ui-card floating-ui-card-b" animate={{ y: [0, 12, 0] }} transition={{ duration: 6, repeat: Infinity }}>
            <Star className="h-4 w-4 text-amber-200" />
            Premium Panchkarma
          </motion.div>
        </motion.div>
      </div>

      <div className="scroll-cue">
        <span />
        Scroll
      </div>
    </section>
  )
}

function ExperienceSection() {
  const features = [
    {
      title: 'AI Wellness Assistant',
      copy: 'Select symptoms and get a refined Ayurvedic direction in seconds.',
      icon: Bot,
    },
    {
      title: 'Interactive Body Intelligence',
      copy: 'Hover the body map to discover symptoms, therapies and Panchkarma pathways.',
      icon: Activity,
    },
    {
      title: 'Cinematic Healing Journey',
      copy: 'Scroll through diagnosis, detox, therapy and transformation like a product story.',
      icon: Sparkles,
    },
  ]

  return (
    <section id="experience" className="content-section experience-section">
      <SectionHeader
        eyebrow="The productization of healing"
        title="Not a clinic website. A premium wellness operating system."
        copy="Every interaction is designed to make Ayurveda feel precise, luxurious and alive, while keeping the spiritual depth intact."
      />

      <div className="feature-grid">
        {features.map(({ icon: Icon, title, copy }, index) => (
          <motion.article
            key={title}
            className="feature-card gsap-reveal"
            whileHover={{ y: -10, rotateX: 4, rotateY: index % 2 === 0 ? -3 : 3 }}
          >
            <div className="feature-icon">
              <Icon className="h-6 w-6" />
            </div>
            <h3>{title}</h3>
            <p>{copy}</p>
          </motion.article>
        ))}
      </div>
    </section>
  )
}

function AIWellnessAssistant({ sound }: { sound: SoundApi }) {
  const [open, setOpen] = useState(false)
  const [selected, setSelected] = useState<string[]>(['Stress'])

  const recommendations = useMemo(() => {
    if (selected.length === 0) return ['Select a symptom to generate your Ayurveda pathway.']
    return selected.map((item) => treatmentRecommendations[item])
  }, [selected])

  const toggleSymptom = (symptom: string) => {
    sound.playSound(444)
    setSelected((current) =>
      current.includes(symptom)
        ? current.filter((item) => item !== symptom)
        : [...current, symptom].slice(-4),
    )
  }

  return (
    <div className="ai-assistant">
      <AnimatePresence>
        {open && (
          <motion.div
            className="ai-panel"
            initial={{ opacity: 0, y: 28, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.96 }}
          >
            <div className="ai-panel-header">
              <div>
                <span>Amrutam AI</span>
                <strong>Wellness assistant</strong>
              </div>
              <button type="button" onClick={() => setOpen(false)} aria-label="Close assistant">
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="ai-message">Choose symptoms. I’ll map them to likely dosha patterns and Panchkarma directions.</p>
            <div className="symptom-grid">
              {symptoms.map((symptom) => (
                <button
                  key={symptom}
                  type="button"
                  className={selected.includes(symptom) ? 'active' : ''}
                  onClick={() => toggleSymptom(symptom)}
                >
                  {symptom}
                </button>
              ))}
            </div>
            <div className="recommendation-box">
              <span>Suggested pathway</span>
              {recommendations.map((item) => (
                <p key={item}>{item}</p>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        className="ai-bubble"
        onClick={() => {
          sound.playSound(528)
          setOpen((value) => !value)
        }}
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 3.8, repeat: Infinity }}
        aria-label="Open AI wellness assistant"
      >
        <Bot className="h-6 w-6" />
        <span />
      </motion.button>
    </div>
  )
}

function BodyExperience({ sound }: { sound: SoundApi }) {
  const [active, setActive] = useState(bodyZones[0])

  return (
    <section id="body-map" className="content-section body-section">
      <SectionHeader
        eyebrow="Interactive human body experience"
        title="Tap the body. See what Ayurveda would think about."
        copy="This turns common symptoms into an elegant visual treatment map for modern users."
      />

      <div className="body-experience-grid">
        <div className="body-map-card gsap-reveal">
          <div className="body-map-shell">
            <svg viewBox="0 0 220 430" role="img" aria-label="Interactive body map">
              <defs>
                <linearGradient id="bodyGradient" x1="0" x2="1" y1="0" y2="1">
                  <stop offset="0%" stopColor="#f8e9ba" stopOpacity="0.9" />
                  <stop offset="55%" stopColor="#73d99d" stopOpacity="0.34" />
                  <stop offset="100%" stopColor="#bc7d3b" stopOpacity="0.48" />
                </linearGradient>
              </defs>
              <path
                d="M110 22c28 0 45 20 45 46 0 19-9 33-24 41l10 22 43 20c10 5 16 15 15 26l-8 92c-1 11-11 19-22 17l-28-5-6 115c-1 14-12 25-26 25s-25-11-26-25l-6-115-28 5c-11 2-21-6-22-17l-8-92c-1-11 5-21 15-26l43-20 10-22c-15-8-24-22-24-41 0-26 17-46 47-46z"
                fill="url(#bodyGradient)"
                stroke="rgba(255,255,255,0.48)"
                strokeWidth="1.5"
              />
              <path
                d="M73 160c24 13 50 13 74 0M82 232c18 8 39 8 56 0M92 304c12 4 24 4 36 0"
                fill="none"
                stroke="rgba(255,255,255,0.36)"
                strokeWidth="1"
              />
            </svg>

            {bodyZones.map((zone) => (
              <button
                key={zone.id}
                type="button"
                className={`body-hotspot ${active.id === zone.id ? 'active' : ''}`}
                style={{ left: `${zone.position.x}%`, top: `${zone.position.y}%` }}
                onMouseEnter={() => setActive(zone)}
                onFocus={() => setActive(zone)}
                onClick={() => {
                  sound.playSound(512)
                  setActive(zone)
                }}
              >
                <span />
                {zone.label}
              </button>
            ))}
          </div>
        </div>

        <motion.div className="body-insight-card gsap-reveal" layout>
          <p className="section-eyebrow">Selected Zone</p>
          <h3>{active.label}</h3>
          <div className="insight-list">
            <div>
              <span>Diseases / signals</span>
              <p>{active.problem}</p>
            </div>
            <div>
              <span>Ayurveda solution</span>
              <p>{active.solution}</p>
            </div>
            <div>
              <span>Panchkarma recommendation</span>
              <p>{active.therapy}</p>
            </div>
          </div>
          <MagneticButton onClick={() => window.dispatchEvent(new CustomEvent('open-appointment'))} playSound={sound.playSound}>
            Discuss this concern
            <ArrowRight className="h-4 w-4" />
          </MagneticButton>
        </motion.div>
      </div>
    </section>
  )
}

function PanchkarmaJourney() {
  return (
    <section id="journey" className="journey-section">
      <div className="journey-intro content-section">
        <SectionHeader
          eyebrow="Premium Panchkarma journey"
          title="A cinematic transformation sequence."
          copy="Each step feels like a product reveal: precise, guided and visually rich."
        />
      </div>

      <div className="journey-panels">
        {journeySteps.map(({ title, gu, copy, icon: Icon }, index) => (
          <article key={title} className="journey-panel">
            <div className="journey-panel-bg" />
            <div className="journey-step-number">{String(index + 1).padStart(2, '0')}</div>
            <div className="journey-step-content">
              <div className="journey-icon">
                <Icon className="h-7 w-7" />
              </div>
              <h3>{title}</h3>
              <p className="journey-gu">{gu}</p>
              <p>{copy}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

function DoshaAnalyzer({ sound }: { sound: SoundApi }) {
  const [answers, setAnswers] = useState<Record<string, Dosha>>({})

  const scores = useMemo(() => {
    const base: Record<Dosha, number> = { Vata: 0, Pitta: 0, Kapha: 0 }
    Object.values(answers).forEach((dosha) => {
      base[dosha] += 1
    })
    return base
  }, [answers])

  const result = useMemo(() => {
    const entries = Object.entries(scores) as Array<[Dosha, number]>
    return entries.sort((a, b) => b[1] - a[1])[0][0]
  }, [scores])

  const completed = Object.keys(answers).length === doshaQuestions.length
  const total = Math.max(1, Object.values(scores).reduce((sum, value) => sum + value, 0))

  return (
    <section id="dosha" className="content-section dosha-section">
      <SectionHeader
        eyebrow="Interactive dosha analyzer"
        title="A viral wellness feature with immediate payoff."
        copy="Four lightweight questions turn into animated dosha insight and suggested routines."
      />

      <div className="dosha-grid">
        <div className="dosha-questions gsap-reveal">
          {doshaQuestions.map((question) => (
            <div key={question.id} className="dosha-question">
              <h3>{question.label}</h3>
              <div className="dosha-options">
                {question.options.map((option) => (
                  <button
                    key={option.label}
                    type="button"
                    className={answers[question.id] === option.dosha ? 'active' : ''}
                    onClick={() => {
                      sound.playSound(480)
                      setAnswers((current) => ({ ...current, [question.id]: option.dosha }))
                    }}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>

        <motion.div className="dosha-result gsap-reveal" layout>
          <div className="dosha-aura">
            <span>{completed ? result : '?'}</span>
          </div>
          <h3>{completed ? `${result} dominant` : 'Awaiting scan'}</h3>
          <p>
            {completed
              ? `${result} patterns are leading this snapshot. A doctor can refine this with prakriti, vikriti and pulse diagnosis.`
              : 'Answer all four questions to reveal an animated dosha readout.'}
          </p>
          <div className="dosha-bars">
            {(Object.entries(scores) as Array<[Dosha, number]>).map(([dosha, value]) => (
              <div key={dosha}>
                <span>{dosha}</span>
                <div>
                  <motion.i
                    initial={{ width: 0 }}
                    animate={{ width: `${(value / total) * 100}%` }}
                    transition={{ duration: 0.5 }}
                  />
                </div>
              </div>
            ))}
          </div>
          <div className="wellness-suggestion">
            <Check className="h-4 w-4" />
            {completed
              ? result === 'Vata'
                ? 'Warm oil, routine, grounding meals and Basti-oriented consultation.'
                : result === 'Pitta'
                  ? 'Cooling foods, screen breaks, acidity care and Virechana discussion.'
                  : 'Light movement, digestive stimulation, dry massage and Kapha reset.'
              : 'Your suggestion appears here.'}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

function TimelineSection() {
  return (
    <section className="content-section timeline-section">
      <SectionHeader
        eyebrow="Interactive Ayurveda timeline"
        title="From ancient intelligence to future wellness."
        copy="A horizontal storytelling layer shows Ayurveda as an evolving design system for health."
      />

      <div className="timeline-track" tabIndex={0} aria-label="Ayurveda timeline">
        {timelineItems.map(([year, copy], index) => (
          <motion.article
            key={year}
            className="timeline-card"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ delay: index * 0.08 }}
          >
            <span>{year}</span>
            <p>{copy}</p>
          </motion.article>
        ))}
      </div>
    </section>
  )
}

function TestimonialCloud() {
  return (
    <section id="testimonials" className="content-section testimonial-section">
      <SectionHeader
        eyebrow="Floating testimonial cloud"
        title="Social proof, suspended in depth."
        copy="Reviews move like a premium interface layer rather than a static carousel."
      />

      <div className="testimonial-cloud">
        {testimonials.map((item, index) => (
          <motion.article
            key={item.name}
            className={`testimonial-card ${item.depth}`}
            animate={{ y: [0, index % 2 ? 18 : -18, 0], rotate: [0, index % 2 ? -1 : 1, 0] }}
            transition={{ duration: 6 + index, repeat: Infinity, ease: 'easeInOut' }}
            whileHover={{ scale: 1.06, zIndex: 4 }}
          >
            <div className="stars">
              {Array.from({ length: 5 }).map((_, starIndex) => (
                <Star key={starIndex} className="h-4 w-4" />
              ))}
            </div>
            <p>{item.text}</p>
            <strong>{item.name}</strong>
          </motion.article>
        ))}
      </div>
    </section>
  )
}

function GalleryExperience() {
  const [active, setActive] = useState<(typeof galleryItems)[number] | null>(null)

  return (
    <section id="gallery" className="content-section gallery-section">
      <SectionHeader
        eyebrow="Advanced gallery experience"
        title="Cinematic wellness spaces, not a simple grid."
        copy="Fullscreen reveals, parallax tiles and glowing captions make the gallery feel editorial and expensive."
      />

      <div className="gallery-grid">
        {galleryItems.map((item, index) => (
          <motion.button
            key={item.title}
            type="button"
            className={`gallery-tile gallery-${item.accent}`}
            onClick={() => setActive(item)}
            whileHover={{ scale: 1.025, y: -8 }}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.08 }}
          >
            <span>
              <Image className="h-5 w-5" />
              {item.tag}
            </span>
            <strong>{item.title}</strong>
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {active && (
          <motion.div className="gallery-modal" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <motion.div
              className={`gallery-modal-stage gallery-${active.accent}`}
              initial={{ scale: 0.9, filter: 'blur(18px)' }}
              animate={{ scale: 1, filter: 'blur(0px)' }}
              exit={{ scale: 0.96, filter: 'blur(14px)' }}
            >
              <button type="button" onClick={() => setActive(null)} aria-label="Close gallery">
                <X className="h-5 w-5" />
              </button>
              <span>{active.tag}</span>
              <h3>{active.title}</h3>
              <p>Designed as a premium visual placeholder for real brand photography or generated cinematic assets.</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

function JournalSection() {
  return (
    <section className="content-section journal-section">
      <SectionHeader
        eyebrow="Digital wellness journal"
        title="Modern advice cards people want to save."
        copy="Seasonal Ayurveda, immunity tips and diet intelligence styled like a premium startup editorial system."
      />

      <div className="journal-grid">
        {journalItems.map(({ title, copy, icon: Icon }) => (
          <article key={title} className="journal-card gsap-reveal">
            <Icon className="h-6 w-6" />
            <h3>{title}</h3>
            <p>{copy}</p>
            <button type="button">
              Read protocol
              <ChevronRight className="h-4 w-4" />
            </button>
          </article>
        ))}
      </div>
    </section>
  )
}

function AppointmentSystem({ sound }: { sound: SoundApi }) {
  const [open, setOpen] = useState(false)
  const [step, setStep] = useState(0)
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    const openAppointment = () => {
      setOpen(true)
      setSubmitted(false)
    }

    window.addEventListener('open-appointment', openAppointment)
    return () => window.removeEventListener('open-appointment', openAppointment)
  }, [])

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    sound.playSound(639)
    const form = event.currentTarget
    const data = new FormData(form)
    const text = encodeURIComponent(
      `Namaste, I want to book a consultation.\nSymptoms: ${data.get('symptoms')}\nConsultation: ${data.get('consultation')}\nPreferred time: ${data.get('time')}`,
    )
    window.open(`${WHATSAPP_URL}?text=${text}`, '_blank')
    setSubmitted(true)
    form.reset()
  }

  return (
    <>
      <button
        type="button"
        className="appointment-float"
        onClick={() => {
          sound.playSound(528)
          setOpen(true)
        }}
      >
        <CalendarClock className="h-5 w-5" />
        Appointment
      </button>

      <AnimatePresence>
        {open && (
          <motion.div className="appointment-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <motion.div
              className="appointment-panel"
              initial={{ y: 40, scale: 0.94, filter: 'blur(12px)' }}
              animate={{ y: 0, scale: 1, filter: 'blur(0px)' }}
              exit={{ y: 30, scale: 0.96, filter: 'blur(12px)' }}
            >
              <div className="appointment-header">
                <div>
                  <span>AI-style intake</span>
                  <h3>Book a premium consultation</h3>
                </div>
                <button type="button" onClick={() => setOpen(false)} aria-label="Close appointment">
                  <X className="h-5 w-5" />
                </button>
              </div>

              <form onSubmit={handleSubmit}>
                <div className="appointment-progress">
                  {[0, 1, 2].map((item) => (
                    <button
                      key={item}
                      type="button"
                      className={step === item ? 'active' : ''}
                      onClick={() => setStep(item)}
                      aria-label={`Step ${item + 1}`}
                    />
                  ))}
                </div>

                <AnimatePresence mode="wait">
                  {step === 0 && (
                    <motion.div key="symptoms" className="appointment-step" initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }}>
                      <label htmlFor="symptoms">Symptoms</label>
                      <textarea id="symptoms" name="symptoms" rows={4} placeholder="Migraine, acidity, stress..." required />
                    </motion.div>
                  )}
                  {step === 1 && (
                    <motion.div key="consultation" className="appointment-step" initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }}>
                      <label htmlFor="consultation">Preferred consultation</label>
                      <select id="consultation" name="consultation" required defaultValue="In-person Panchkarma consultation">
                        <option>In-person Panchkarma consultation</option>
                        <option>Ayurveda wellness consultation</option>
                        <option>Follow-up care</option>
                      </select>
                    </motion.div>
                  )}
                  {step === 2 && (
                    <motion.div key="time" className="appointment-step" initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }}>
                      <label htmlFor="time">Appointment time</label>
                      <input id="time" name="time" placeholder="Tomorrow morning / Sunday 11:00 AM" required />
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="appointment-actions">
                  <button type="button" onClick={() => setStep(Math.max(0, step - 1))}>
                    Back
                  </button>
                  {step < 2 ? (
                    <button type="button" onClick={() => setStep(Math.min(2, step + 1))}>
                      Next
                    </button>
                  ) : (
                    <button type="submit">
                      Send to WhatsApp
                      <Send className="h-4 w-4" />
                    </button>
                  )}
                </div>

                {submitted && <p className="appointment-success">WhatsApp opened with your appointment details.</p>}
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

function ContactSection() {
  return (
    <section id="contact" className="content-section contact-section">
      <div className="contact-card gsap-reveal">
        <div>
          <p className="section-eyebrow">Contact layer</p>
          <h2>Ready for the premium Ayurveda experience?</h2>
          <p>{CLINIC_NAME}</p>
        </div>
        <div className="contact-actions">
          <a href={`tel:${PHONE}`}>
            <Phone className="h-5 w-5" />
            {PHONE_DISPLAY}
          </a>
          <a href={WHATSAPP_URL}>
            <MessageCircle className="h-5 w-5" />
            WhatsApp
          </a>
          <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ADDRESS)}`} target="_blank" rel="noreferrer">
            <MapPin className="h-5 w-5" />
            Directions
          </a>
        </div>
      </div>
    </section>
  )
}

function MobileDock({ sound }: { sound: SoundApi }) {
  return (
    <nav className="mobile-dock" aria-label="Mobile quick actions">
      <a href={`tel:${PHONE}`} onClick={() => sound.playSound(396)}>
        <Phone className="h-5 w-5" />
        Call
      </a>
      <a href={WHATSAPP_URL} onClick={() => sound.playSound(528)}>
        <MessageCircle className="h-5 w-5" />
        WhatsApp
      </a>
      <button type="button" onClick={() => window.dispatchEvent(new CustomEvent('open-appointment'))}>
        <CalendarClock className="h-5 w-5" />
        Book
      </button>
      <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ADDRESS)}`} target="_blank" rel="noreferrer">
        <Navigation className="h-5 w-5" />
        Route
      </a>
    </nav>
  )
}

function PageTransition({ active }: { active: boolean }) {
  return (
    <AnimatePresence>
      {active && (
        <motion.div
          className="page-transition"
          initial={{ opacity: 0, clipPath: 'circle(0% at 50% 50%)' }}
          animate={{ opacity: 1, clipPath: 'circle(150% at 50% 50%)' }}
          exit={{ opacity: 0, filter: 'blur(18px)' }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        />
      )}
    </AnimatePresence>
  )
}

export function HomePage() {
  const rootRef = useRef<HTMLDivElement | null>(null)
  const [themeMode, setThemeMode] = useState<ThemeMode>(() => getInitialTheme())
  const [transitioning, setTransitioning] = useState(false)
  const shouldReduceMotion = useReducedMotion()
  const sound = useInteractionSound()

  useEffect(() => {
    document.documentElement.style.colorScheme = themeMode === 'night' ? 'dark' : 'light'
  }, [themeMode])

  useEffect(() => {
    if (shouldReduceMotion) return undefined

    const lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
      wheelMultiplier: 0.9,
    })

    const raf = (time: number) => {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }

    const frame = requestAnimationFrame(raf)
    lenis.on('scroll', ScrollTrigger.update)

    return () => {
      cancelAnimationFrame(frame)
      lenis.destroy()
    }
  }, [shouldReduceMotion])

  useEffect(() => {
    if (shouldReduceMotion) return undefined

    gsap.registerPlugin(ScrollTrigger)

    const context = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.gsap-reveal').forEach((element) => {
        gsap.fromTo(
          element,
          { autoAlpha: 0, y: 46, rotateX: 5 },
          {
            autoAlpha: 1,
            y: 0,
            rotateX: 0,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: element,
              start: 'top 84%',
            },
          },
        )
      })

      gsap.utils.toArray<HTMLElement>('.journey-panel').forEach((panel) => {
        gsap.fromTo(
          panel.querySelector('.journey-step-content'),
          { autoAlpha: 0, y: 80, scale: 0.96 },
          {
            autoAlpha: 1,
            y: 0,
            scale: 1,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: panel,
              start: 'top 70%',
              end: 'bottom 35%',
              scrub: 0.4,
            },
          },
        )
      })

      gsap.to('.energy-wave', {
        xPercent: -10,
        duration: 8,
        yoyo: true,
        repeat: -1,
        ease: 'sine.inOut',
      })
    }, rootRef)

    return () => context.revert()
  }, [shouldReduceMotion])

  const navigateTo = useCallback((id: string) => {
    setTransitioning(true)
    window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 140)
    window.setTimeout(() => setTransitioning(false), 620)
  }, [])

  return (
    <div ref={rootRef} className="luxury-root" data-theme={themeMode}>
      <PremiumCursor />
      <CinematicNav themeMode={themeMode} setThemeMode={setThemeMode} sound={sound} onNavigate={navigateTo} />
      <PageTransition active={transitioning} />
      <AIWellnessAssistant sound={sound} />
      <AppointmentSystem sound={sound} />

      <main>
        <HeroSection sound={sound} onNavigate={navigateTo} />
        <ExperienceSection />
        <BodyExperience sound={sound} />
        <PanchkarmaJourney />
        <DoshaAnalyzer sound={sound} />
        <TimelineSection />
        <TestimonialCloud />
        <GalleryExperience />
        <JournalSection />
        <ContactSection />
      </main>

      <div className="energy-wave energy-wave-one" aria-hidden="true" />
      <div className="energy-wave energy-wave-two" aria-hidden="true" />
      <MobileDock sound={sound} />
      <footer className="luxury-footer">
        <span>{CLINIC_NAME}</span>
        <span>Ancient Ayurveda. Future experience.</span>
      </footer>
    </div>
  )
}
