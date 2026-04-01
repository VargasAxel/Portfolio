import { useState, useEffect, useRef } from 'react'
import axel from './assets/axel.jpg'
import './App.css'

/* ─────────────────────────────────────────
   Data
───────────────────────────────────────── */
const PROJECTS = [
  {
    num: '01',
    name: 'Boltimizer',
    description: 'Modern website for an engineering company — responsive design, optimised performance, 95+ Lighthouse score.',
    tech: ['php', 'html', 'css', 'bootstrap'],
    live: 'https://www.boltimizer.net/',
    github: 'https://github.com/VargasAxel',
  },
  {
    num: '02',
    name: 'Portfolio',
    description: 'Personal portfolio showcasing fullstack development skills with a refined, modern aesthetic.',
    tech: ['React', 'TypeScript', 'Tailwind', 'Vite'],
    live: '',
    github: 'https://github.com/VargasAxel/portfolio',
  },
  {
    num: '03',
    name: 'QR Attendance System',
    description: 'A web-based attendance management system that allows users to mark attendance instantly by scanning dynamic QR codes using their smartphone. Features real-time tracking, automated record keeping, and an admin dashboard for generating reports and managing users.',
    tech: ['HTML', 'css', 'javascript',  'MySQL', 'Bootstrap'],
    live: '',
    github: 'https://github.com/VargasAxel',
    wip: true,
  },
]

const SKILLS = ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'React', 'Tailwind', 'Bootstrap', 'MySQL', 'Firebase']

const CONTACT = [
  {
    label: 'Email',
    value: 'jamesaxel39@gmail.com',
    href: 'mailto:jamesaxel39@gmail.com',
    svg: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
      </svg>
    ),
  },
  {
    label: 'GitHub',
    value: '@VargasAxel',
    href: 'https://github.com/VargasAxel',
    svg: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
      </svg>
    ),
  },
  {
    label: 'LinkedIn',
    value: 'Axel Vargas',
    href: 'https://linkedin.com/in/axel-vargas',
    svg: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
      </svg>
    ),
  },
]

/* ─────────────────────────────────────────
   Scroll-reveal hook
───────────────────────────────────────── */
function useReveal(threshold = 0.12) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    if (!ref.current) return
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true) }, { threshold })
    obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])
  return [ref, visible]
}

/* Reveal wrapper */
function Reveal({ children, delay = 0, className = '' }) {
  const [ref, visible] = useReveal()
  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  )
}

/* ─────────────────────────────────────────
   Main component
───────────────────────────────────────── */
export default function App() {
  const [dark, setDark] = useState(() => {
    if (typeof window === 'undefined') return true
    const s = localStorage.getItem('theme')
    return s ? s === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches
  })

  useEffect(() => {
    localStorage.setItem('theme', dark ? 'dark' : 'light')
    document.documentElement.classList.toggle('dark', dark)
  }, [dark])

  /* ── Tokens ── */
  const bg       = dark ? 'bg-[#0c0c10]'     : 'bg-[#fafaf8]'
  const surface  = dark ? 'bg-[#141418]'     : 'bg-white'
  const navBg    = dark ? 'bg-[#0c0c10]/90'  : 'bg-[#fafaf8]/90'
  const divider  = dark ? 'border-white/[0.07]' : 'border-black/[0.07]'
  const ink      = dark ? 'text-[#f0efe9]'   : 'text-[#111110]'
  const inkMid   = dark ? 'text-[#f0efe9]/55': 'text-[#111110]/55'
  const inkDim   = dark ? 'text-[#f0efe9]/30': 'text-[#111110]/30'
  const accent   = 'text-amber-500'
  const accentBg = dark ? 'bg-amber-500/10'  : 'bg-amber-50'
  const accentBorder = dark ? 'border-amber-500/20' : 'border-amber-200'

  /* Card hover */
  const card = `${surface} border ${divider} rounded-2xl transition-all duration-300`
  const cardHover = dark
    ? 'hover:border-white/15 hover:bg-[#1a1a20]'
    : 'hover:border-black/15 hover:shadow-lg hover:shadow-black/5'

  return (
    <div className={`min-h-screen ${bg} ${ink} transition-colors duration-300`}>

      {/* ── NAV ── */}
      <header className={`fixed inset-x-0 top-0 z-50 ${navBg} border-b ${divider} backdrop-blur-xl transition-colors duration-300`}>
        <nav className="max-w-6xl mx-auto px-5 sm:px-8 h-14 flex items-center justify-between">
          <span className={`font-mono text-[11px] tracking-[0.22em] uppercase ${inkDim}`}>Axel A. Vargas</span>

          <div className="flex items-center gap-6 sm:gap-8">
            {['About', 'Projects', 'Contact'].map(s => (
              <a
                key={s}
                href={`#${s.toLowerCase()}`}
                className={`hidden sm:block font-sans text-[11px] tracking-[0.14em] uppercase ${inkMid} hover:${ink} transition-colors`}
              >
                {s}
              </a>
            ))}

            {/* Theme toggle */}
            <button
              onClick={() => setDark(d => !d)}
              aria-label="Toggle theme"
              className={`relative w-10 h-5 rounded-full transition-colors duration-300 ${dark ? 'bg-amber-500' : 'bg-black/20'}`}
            >
              <span
                className={`absolute top-0.5 w-4 h-4 rounded-full bg-white shadow transition-all duration-300 flex items-center justify-center ${dark ? 'left-[1.35rem]' : 'left-0.5'}`}
                style={{ fontSize: 9 }}
              >
                {dark ? '☾' : '☀'}
              </span>
            </button>
          </div>
        </nav>
      </header>

      {/* ── HERO ── */}
      <section className="min-h-screen flex items-center pt-14">
        <div className="max-w-6xl mx-auto w-full px-5 sm:px-8 py-20 sm:py-28">
          <div className="flex flex-col lg:flex-row items-center lg:items-start gap-14 lg:gap-20">

            {/* Photo */}
            <div className="relative flex-shrink-0 self-center lg:self-start lg:mt-3">
              <img
                src={axel}
                alt="Axel A. Vargas"
                className={`w-44 h-44 sm:w-52 sm:h-52 lg:w-60 lg:h-60 rounded-3xl object-cover ring-1 ${dark ? 'ring-white/10' : 'ring-black/8'}`}
              />
              {/* Availability dot */}
              <div className={`absolute -bottom-3.5 left-1/2 -translate-x-1/2 flex items-center gap-1.5 whitespace-nowrap px-3.5 py-1.5 rounded-full text-[11px] font-medium ${surface} border ${divider} shadow-lg ${inkMid}`}>
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Available for hire
              </div>
            </div>

            {/* Text */}
            <div className="text-center lg:text-left max-w-2xl">
              <p className={`font-mono text-[11px] tracking-[0.28em] uppercase ${accent} mb-5`}>
                Fullstack Developer
              </p>

              <h1
                className={`font-display text-[2.8rem] sm:text-[4rem] lg:text-[5rem] leading-[1.0] tracking-[-0.03em] mb-6 ${ink}`}
                style={{ fontFamily: "'Playfair Display', Georgia, serif", fontWeight: 700 }}
              >
                Axel A.<br />
                <em className="italic" style={{ color: dark ? '#f59e0b' : '#d97706' }}>Vargas</em>
              </h1>

              <p className={`text-base sm:text-lg leading-[1.85] ${inkMid} max-w-[42ch] mx-auto lg:mx-0 mb-10`}>
                I build fast, beautiful web experiences end-to-end — from pixel-perfect interfaces to solid, scalable backends.
              </p>

              <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
                <a
                  href="#projects"
                  className={`px-7 py-3 rounded-xl text-sm font-semibold tracking-wide transition-all duration-200 hover:-translate-y-px hover:shadow-lg
                    ${dark ? 'bg-[#f0efe9] text-[#111110] hover:bg-white' : 'bg-[#111110] text-[#fafaf8] hover:bg-black'}`}
                >
                  View My Work
                </a>
                <a
                  href="#contact"
                  className={`px-7 py-3 rounded-xl text-sm font-medium tracking-wide border transition-all duration-200 hover:-translate-y-px
                    ${dark ? 'border-white/15 text-[#f0efe9]/70 hover:border-white/35 hover:text-[#f0efe9]' : 'border-black/15 text-[#111110]/60 hover:border-black/35 hover:text-[#111110]'}`}
                >
                  Get In Touch →
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── ABOUT ── */}
      <section id="about" className={`border-t ${divider} py-24 sm:py-32`}>
        <div className="max-w-6xl mx-auto px-5 sm:px-8">

          <Reveal>
            <p className={`font-mono text-[11px] tracking-[0.28em] uppercase ${accent} mb-4`}>About me</p>
            <h2
              className={`text-[2rem] sm:text-[2.8rem] lg:text-[3.5rem] leading-[1.08] tracking-[-0.025em] mb-16 ${ink}`}
              style={{ fontFamily: "'Playfair Display', Georgia, serif", fontWeight: 700 }}
            >
              Crafting the web,
              <span className={`italic ${inkDim}`}> front to back.</span>
            </h2>
          </Reveal>

          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
            <Reveal delay={100}>
              <p className={`text-base sm:text-lg leading-[1.85] ${inkMid} mb-6`}>
                I build responsive, performant web applications using the modern stack. From pixel-perfect UIs to robust backends, I deliver end-to-end solutions.
              </p>
              <p className={`text-base sm:text-lg leading-[1.85] ${inkMid} mb-10`}>
                Passionate about clean code, thoughtful design, and shipping things people actually love to use.
              </p>
              <a href="#contact" className={`inline-flex items-center gap-1.5 text-sm font-medium ${accent} hover:opacity-70 transition-opacity`}>
                Let's work together →
              </a>
            </Reveal>

            <Reveal delay={180}>
              <div className="grid grid-cols-3 gap-2">
                {SKILLS.map(skill => (
                  <div
                    key={skill}
                    className={`group px-3 py-3 rounded-xl border cursor-default text-center transition-all duration-200 ${divider} ${surface} ${cardHover}`}
                  >
                    <span className={`text-sm font-medium ${inkMid} group-hover:${ink} transition-colors`}>{skill}</span>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── PROJECTS ── */}
      <section id="projects" className={`border-t ${divider} py-24 sm:py-32`}>
        <div className="max-w-6xl mx-auto px-5 sm:px-8">

          <Reveal>
            <p className={`font-mono text-[11px] tracking-[0.28em] uppercase ${accent} mb-4`}>Selected work</p>
            <h2
              className={`text-[2rem] sm:text-[2.8rem] lg:text-[3.5rem] leading-[1.08] tracking-[-0.025em] mb-16 ${ink}`}
              style={{ fontFamily: "'Playfair Display', Georgia, serif", fontWeight: 700 }}
            >
              Things I've built.
            </h2>
          </Reveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {PROJECTS.map((p, i) => (
              <Reveal key={p.num} delay={i * 80}>
                <div className={`group flex flex-col h-full ${card} ${cardHover} overflow-hidden`}>
                  {/* Top accent line */}
                  <div className={`h-px w-full bg-gradient-to-r from-transparent via-amber-500/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

                  <div className="p-6 sm:p-7 flex flex-col flex-1">
                    {/* Number */}
                    <span className={`font-mono text-[11px] tracking-[0.18em] ${inkDim} mb-4`}>{p.num}</span>

                    {/* Tech pills */}
                    <div className="flex flex-wrap gap-1.5 mb-5">
                      {p.tech.map(t => (
                        <span
                          key={t}
                          className={`font-mono text-[10px] tracking-[0.1em] uppercase px-2.5 py-1 rounded-lg border ${accentBg} ${accentBorder} text-amber-600 dark:text-amber-400`}
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    {/* Title */}
                    <h3
                      className={`text-lg sm:text-xl font-semibold mb-3 ${ink} group-hover:text-amber-500 transition-colors duration-200`}
                      style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                    >
                      {p.name}
                    </h3>

                    {/* Desc */}
                    <p className={`text-sm leading-relaxed ${inkMid} flex-1 mb-7`}>{p.description}</p>

                    {/* Buttons */}
                    <div className="flex gap-2.5 mt-auto">
                      {p.live && (
                        <a
                          href={p.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`flex-1 text-center py-2.5 rounded-lg text-xs font-semibold tracking-wide transition-all duration-200
                            ${dark ? 'bg-[#f0efe9] text-[#111110] hover:bg-white' : 'bg-[#111110] text-[#fafaf8] hover:bg-black'}`}
                        >
                          Live Demo ↗
                        </a>
                      )}
                      <a
                        href={p.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`flex-1 text-center py-2.5 rounded-lg text-xs font-semibold tracking-wide border transition-all duration-200
                          ${dark ? 'border-white/12 text-[#f0efe9]/50 hover:border-white/25 hover:text-[#f0efe9]/80' : 'border-black/12 text-[#111110]/50 hover:border-black/25 hover:text-[#111110]/80'}`}
                      >
                        GitHub
                      </a>
                      {p.wip && (
                        <span className={`self-center font-mono text-[10px] tracking-[0.1em] uppercase ${inkDim} px-1`}>WIP</span>
                      )}
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section id="contact" className={`border-t ${divider} py-24 sm:py-32`}>
        <div className="max-w-6xl mx-auto px-5 sm:px-8">

          <Reveal>
            <p className={`font-mono text-[11px] tracking-[0.28em] uppercase ${accent} mb-4`}>Let's talk</p>
            <h2
              className={`text-[2rem] sm:text-[2.8rem] lg:text-[3.5rem] leading-[1.08] tracking-[-0.025em] mb-5 ${ink}`}
              style={{ fontFamily: "'Playfair Display', Georgia, serif", fontWeight: 700 }}
            >
              Get In Touch
            </h2>
            <p className={`text-base sm:text-lg ${inkMid} max-w-lg mb-14`}>
              Ready to bring your next project to life? Let's make something great together.
            </p>
          </Reveal>

          <div className="grid sm:grid-cols-3 gap-4 max-w-2xl">
            {CONTACT.map((c, i) => (
              <Reveal key={c.label} delay={i * 80}>
                <a
                  href={c.href}
                  target={c.href.startsWith('mailto') ? undefined : '_blank'}
                  rel="noopener noreferrer"
                  className={`group flex flex-col items-center gap-4 p-7 text-center ${card} ${cardHover}`}
                >
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${accentBg} text-amber-500 transition-transform duration-200 group-hover:scale-105`}>
                    {c.svg}
                  </div>
                  <div>
                    <p className={`text-sm font-semibold ${ink} mb-0.5`}>{c.label}</p>
                    <p className={`text-xs ${inkDim} group-hover:${inkMid} transition-colors`}>{c.value}</p>
                  </div>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className={`border-t ${divider} py-8`}>
        <div className="max-w-6xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row justify-between items-center gap-2">
          <p className={`font-mono text-[11px] tracking-wider ${inkDim}`}>© 2025 Axel A. Vargas</p>
          <p className={`font-mono text-[11px] tracking-wider ${inkDim}`}>Built with React &amp; Tailwind CSS</p>
        </div>
      </footer>

    </div>
  )
}