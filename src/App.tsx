import { useState, useEffect, useRef } from 'react'
import axel from './assets/axel.jpg'

function App() {
  const projects = [
    {
      name: "Boltimizer",
      description: "Modern website for engineering company with responsive design and optimized performance.",
      technologies: ["React", "Tailwind", "Firebase"],
      live: "https://www.boltimizer.net/",
      github: "https://github.com/VargasAxel"
    },
    {
      name: "Portfolio (This Site)",
      description: "Personal portfolio showcasing fullstack development skills with modern UI/UX.",
      technologies: ["React", "TypeScript", "Tailwind CSS", "Vite"],
      live: "",
      github: "https://github.com/VargasAxel/portfolio"
    },
    {
      name: "E-Commerce Dashboard",
      description: "Admin dashboard for managing products, orders, and analytics (Coming Soon).",
      technologies: ["React", "MySQL", "Bootstrap"],
      live: "",
      github: "https://github.com/VargasAxel"
    }
  ]

  const skills = [
    'HTML', 'CSS', 'JavaScript', 'TypeScript',
    'React', 'Tailwind', 'Bootstrap', 'MySQL', 'Firebase'
  ]

  const [dark, setDark] = useState(true)
  const [visible, setVisible] = useState({})
  const refs = useRef({})

  useEffect(() => {
    localStorage.setItem('theme', dark ? 'dark' : 'light')
    document.documentElement.classList.toggle('dark', dark)
  }, [dark])

  useEffect(() => {
    const observers = {}
    Object.entries(refs.current).forEach(([key, el]: [string, any]) => {
      if (!el) return
      observers[key] = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) setVisible(prev => ({ ...prev, [key]: true }))
      }, { threshold: 0.1 })
      observers[key].observe(el)
    })
    return () => Object.values(observers).forEach((o: any) => o.disconnect())
  }, [])

  const setRef = (key: string) => (el: any) => {
    refs.current[key] = el
  }

  const rc = (key: string, extra = '') => {
    const animClass = visible[key] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
    return `transition-all duration-700 ${extra} ${animClass}`
  }

  const lightClasses = 'text-black'
  const darkClasses = 'text-white'
  const textMain = dark ? darkClasses : lightClasses
  const textSubtle = dark ? 'text-white/60' : 'text-gray-600'
  const textMuted = dark ? 'text-white/40' : 'text-gray-500'

  return (
    <div className={`min-h-screen w-screen overflow-hidden transition-colors duration-300 ${dark ? 'bg-[#080810]' : 'bg-white'} ${textMain}`}>
      
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 lg:px-20 py-4 backdrop-blur-md border-b transition-all duration-300 ${dark ? 'bg-black/95 border-white/10' : 'bg-white/95 border-gray-200 shadow-sm'}`}>
        <span className={`text-xs font-bold tracking-wider uppercase ${textMuted}`}>AAV</span>
        
        <div className="flex items-center gap-8">
          {['About', 'Projects', 'Contact'].map(section => (
            <a 
              key={section} 
              href={`#${section.toLowerCase()}`} 
              className={`text-xs uppercase tracking-wider font-medium transition-colors duration-300 hover:text-violet-500 ${textSubtle}`}
            >
              {section}
            </a>
          ))}
          
          <button
            onClick={() => setDark(d => !d)}
            className={`w-11 h-6 rounded-full relative p-px transition-all duration-300 ${dark ? 'bg-violet-600' : 'bg-gray-300'} flex-shrink-0`}
            aria-label="Toggle theme"
          >
            <span className={`block w-5 h-5 bg-white shadow-sm rounded-full transition-transform duration-300 flex items-center justify-center text-xs font-bold ${dark ? 'translate-x-6 -mr-1' : 'translate-x-1'}`}>
              {dark ? '🌙' : '☀️'}
            </span>
          </button>
        </div>
      </nav>

      {/* Hero */}
      <section className="min-h-screen flex items-center justify-center px-6 lg:px-20 pt-24 -mt-16">
        <div className="w-full max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row items-center gap-20">
            
            <div ref={setRef('hero-img')} className={rc('hero-img', 'flex-shrink-0')}>
              <div className={`absolute inset-0 rounded-[3rem] blur-xl pointer-events-none ${dark ? 'bg-violet-900/30' : 'bg-violet-400/40'}`} />
              <img 
                src={axel} 
                alt="Axel Vargas" 
                className={`relative w-72 h-72 lg:w-80 lg:h-80 rounded-[3rem] object-cover ring-2 shadow-2xl transition-all duration-300 ${dark ? 'ring-white/20' : 'ring-gray-200'}`} 
              />
              <div className={`absolute -bottom-6 left-1/2 -translate-x-1/2 px-8 py-3 rounded-full text-xs font-semibold whitespace-nowrap bg-white/90 dark:bg-black/90 backdrop-blur-sm shadow-xl border transition-all ${dark ? 'border-white/20 text-white' : 'border-gray-200 text-white shadow-lg'}`}>
                <span className="inline-block w-2 h-2 bg-emerald-500 rounded-full mr-2 animate-pulse" />
                Available for hire
              </div>
            </div>

            <div className="lg:max-w-2xl">
              <p ref={setRef('hero-title')} className={`${rc('hero-title')} text-sm uppercase tracking-[0.3em] font-medium text-violet-500 mb-6`}>
                FULLSTACK DEVELOPER
              </p>
              
              <h1 ref={setRef('hero-name')} className={`${rc('hero-name')} text-6xl lg:text-7xl font-black tracking-tight leading-[0.9] mb-8`}>
                <span className={dark ? 'text-transparent bg-clip-text bg-gradient-to-r from-violet-500 via-fuchsia-500 to-pink-500' : 'text-black font-black'}>Axel A. Vargas</span>
              </h1>
              
              <p ref={setRef('hero-desc')} className={`${rc('hero-desc')} text-xl leading-relaxed mb-12 max-w-lg ${textSubtle}`}>
                Building fast, beautiful, and production-ready web experiences — from elegant frontends to solid backends.
              </p>
              
              <div ref={setRef('hero-cta')} className={`${rc('hero-cta')} flex flex-wrap gap-6 lg:justify-start`}>
                <a 
                  href="#projects" 
                  className={`px-12 py-5 rounded-2xl font-semibold text-lg shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 ${dark ? 'bg-white text-black hover:bg-white/90' : 'bg-black text-white hover:bg-black/90'}`}
                >
                  View My Work
                </a>
                <a 
                  href="#contact"
                  className={`px-12 py-5 border-2 rounded-2xl font-semibold text-lg transition-all duration-300 hover:-translate-y-1 ${dark ? 'border-white/40 hover:border-white hover:text-white hover:bg-white/10' : 'border-black hover:border-black hover:bg-black hover:text-white'}`}
                >
                  Get In Touch →
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className={`py-32 px-6 lg:px-20 border-t ${dark ? 'border-white/10' : 'border-gray-200'}`}>
        <div className="max-w-7xl mx-auto">
          <div ref={setRef('about-header')} className={rc('about-header')}>
            <p className="text-xs uppercase tracking-[0.3em] font-medium text-violet-500 mb-4">About me</p>
            <h2 className="text-5xl lg:text-6xl font-black tracking-tight mb-16 leading-tight">
              Crafting the web<span className={`${textMuted} block text-3xl lg:text-4xl font-normal`}>front to back.</span>
            </h2>
          </div>

          <div className="grid lg:grid-cols-2 gap-20">
            <div ref={setRef('about-text')} className={rc('about-text')}>
              <p className={`text-lg leading-relaxed mb-8 ${textSubtle}`}>
                I build responsive, performant web applications using the modern stack. From pixel-perfect UIs to robust backends, I deliver end-to-end solutions.
              </p>
              <p className={`text-lg leading-relaxed mb-12 ${textSubtle}`}>
                Passionate about clean code, thoughtful design, and shipping things people actually love to use.
              </p>
              <a href="#contact" className={`font-semibold text-lg transition-colors hover:text-violet-400 text-violet-500`}>
                Let's work together →
              </a>
            </div>

            <div ref={setRef('skills-grid')} className={`${rc('skills-grid')} grid grid-cols-2 lg:grid-cols-3 gap-6`}>
              {skills.map(skill => (
                <div 
                  key={skill}
                  className={`group p-8 rounded-3xl border hover:shadow-2xl transition-all duration-500 text-center cursor-default
                    ${dark ? 'bg-white/5 border-white/10 hover:border-violet-400 hover:bg-white/10' : 'bg-white border-gray-200 hover:border-violet-300 hover:shadow-violet-100'}`}
                >
                  <h3 className={`text-xl font-bold mb-2 transition-colors group-hover:text-violet-500 ${dark ? 'text-white' : 'text-black'}`}>
                    {skill}
                  </h3>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className={`py-32 px-6 lg:px-20 border-t ${dark ? 'border-white/10' : 'border-gray-200'}`}>
        <div className="max-w-7xl mx-auto">
          <div ref={setRef('projects-header')} className={rc('projects-header')}>
            <p className="text-xs uppercase tracking-[0.3em] font-medium text-violet-500 mb-4">Selected work</p>
            <h2 className="text-5xl lg:text-6xl font-black tracking-tight mb-20">Things I've built.</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, i) => (
              <div 
                key={i} 
                ref={setRef(`project-${i}`)} 
                className={`${rc(`project-${i}`)} group rounded-3xl p-10 border h-full flex flex-col hover:shadow-2xl transition-all duration-500
                  ${dark ? 'bg-white/5 border-white/10 hover:border-violet-400 hover:bg-white/10' : 'bg-white border-gray-200 hover:border-violet-300 hover:shadow-violet-200 hover:bg-violet-50'}`}
              >
                <div className="flex flex-wrap gap-3 mb-8">
                  {project.technologies.map(tech => (
                    <span key={tech} className={`px-4 py-2 rounded-full text-sm font-semibold
                      ${dark ? 'bg-white/10 text-white/70' : 'bg-violet-100 text-violet-700 border border-violet-200'}`}>
                      {tech}
                    </span>
                  ))}
                </div>

                <h3 className={`text-2xl font-black mb-6 group-hover:text-violet-500 transition-colors duration-300 ${dark ? 'text-white' : 'text-black'}`}>
                  {project.name}
                </h3>

                <p className={`flex-1 mb-12 text-lg leading-relaxed ${textSubtle}`}>
                  {project.description}
                </p>

                <div className="flex gap-4 mt-auto">
                  {project.live && (
                    <a href={project.live} target="_blank" rel="noopener noreferrer" 
                      className={`flex-1 py-4 text-center rounded-2xl font-bold text-sm shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300
                        ${dark ? 'bg-white text-black hover:bg-white/90' : 'bg-black text-white hover:bg-black/90'}`}>
                      Live Demo →
                    </a>
                  )}
                  <a href={project.github} target="_blank" rel="noopener noreferrer" 
                    className={`flex-1 py-4 text-center border-2 rounded-2xl font-bold text-sm transition-all duration-300 hover:-translate-y-1
                      ${dark ? 'border-white/30 hover:border-white hover:bg-white/10' : 'border-black hover:bg-black hover:text-white'}`}>
                    GitHub
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className={`py-32 px-6 lg:px-20 border-t ${dark ? 'border-white/10' : 'border-gray-200'}`}>
        <div className="max-w-6xl mx-auto">
          <div ref={setRef('contact-header')} className={rc('contact-header')}>
            <p className="text-xs uppercase tracking-[0.3em] font-medium text-violet-500 mb-4">Let's talk</p>
            <h2 className="text-5xl lg:text-6xl font-black tracking-tight mb-8">Get In Touch</h2>
            <p className={`text-xl max-w-2xl mb-20 leading-relaxed ${textSubtle}`}>
              Ready to bring your next project to life? Let's make something amazing together.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-10">
            {[
              { label: 'Email', value: 'jamesaxel39@gmail.com', href: 'https://mail.google.com/mail/u/0/#inbox', icon: '✉️' },
              { label: 'GitHub', value: '@VargasAxel', href: 'https://github.com/VargasAxel', icon: '🐙' },
              { label: 'LinkedIn', value: 'Axel Vargas', href: 'https://linkedin.com/in/axel-vargas', icon: '💼' }
            ].map(({ label, value, href, icon }, i) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('mailto') ? undefined : '_blank'}
                rel="noopener noreferrer"
                className={`group relative p-12 rounded-3xl border hover:shadow-2xl hover:scale-[1.02] transition-all duration-500 flex flex-col items-center justify-center h-64
                  ${dark ? 'bg-white/5 border-white/10 hover:border-violet-400 hover:bg-white/10' : 'bg-white border-gray-200 hover:border-violet-300 hover:shadow-violet-200'}`}
              >
                <div className="text-5xl mb-8 group-hover:scale-110 transition-transform duration-300">{icon}</div>
                <h3 className={`text-xl font-bold mb-2 ${dark ? 'text-white' : 'text-black'}`}>{label}</h3>
                <p className={`text-lg ${dark ? 'text-white/60' : 'text-gray-600'}`}>{value}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className={`border-t py-16 px-6 lg:px-20 ${dark ? 'border-white/10' : 'border-gray-200'}`}>
        <div className="max-w-7xl mx-auto flex flex-col items-center gap-4 text-center text-sm">
          <p className={dark ? 'text-white/40' : 'text-gray-500'}>© 2024 Axel A. Vargas. All rights reserved.</p>
          <p className={dark ? 'text-white/30' : 'text-gray-400'}>Built with React & Tailwind CSS</p>
        </div>
      </footer>

    </div>
  )
}

export default App

