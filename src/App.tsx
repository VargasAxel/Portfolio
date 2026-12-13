import { useState, useEffect, useRef } from 'react';
import type { ReactNode } from 'react';
import axel from './assets/axel.jpg';
import './App.css';

/* ─────────────────────────────────────────
   Types & Data
───────────────────────────────────────── */
type TechKey = keyof typeof TECH_LOGOS;

const TECH_LOGOS = {
  PHP:        { logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-plain.svg',                    color: '#777BB4', label: 'PHP' },
  HTML:       { logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg',             color: '#E34F26', label: 'HTML' },
  CSS:        { logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg',               color: '#1572B6', label: 'CSS' },
  Bootstrap:  { logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg',     color: '#7952B3', label: 'Bootstrap' },
  React:      { logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg',             color: '#61DAFB', label: 'React' },
  TypeScript: { logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg',   color: '#3178C6', label: 'TypeScript' },
  Tailwind:   { logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg', color: '#06B6D4', label: 'Tailwind' },
  Vite:       { logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vitejs/vitejs-original.svg',           color: '#646CFF', label: 'Vite' },
  JavaScript: { logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg',   color: '#F7DF1E', label: 'JavaScript' },
  MySQL:      { logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg',             color: '#4479A1', label: 'MySQL' },
  NodeJS:     { logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg',           color: '#339933', label: 'Node.js' },
  Git:        { logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg',                 color: '#F05032', label: 'Git' },
  GitLab:     { logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/gitlab/gitlab-original.svg',           color: '#FC6D26', label: 'GitLab' },
  VSCode:     { logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg',           color: '#007ACC', label: 'VS Code' },
  DevTools:   { logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/chrome/chrome-original.svg',           color: '#4285F4', label: 'DevTools' },
  AI:         { logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg',           color: '#a78bfa', label: 'AI' },
} as const;

interface Project {
  num: string;
  name: string;
  description: string;
  tech: TechKey[];
  live: string;
  github: string;
  color: string;
  wip?: boolean;
  featured?: boolean;
}

const PROJECTS: Project[] = [
  {
    num: '01',
    name: 'Boltimizer',
    description: 'Modern website for an engineering company — responsive design, optimised performance, 95+ Lighthouse score.',
    tech: ['PHP', 'HTML', 'CSS', 'Bootstrap'],
    live: 'https://www.boltimizer.net/',
    github: 'https://github.com/VargasAxel',
    color: '#f59e0b',
  },
  {
    num: '02',
    name: 'Portfolio',
    description: 'Personal portfolio showcasing frontend development skills with a refined, modern aesthetic.',
    tech: ['React', 'TypeScript', 'Tailwind', 'Vite'],
    live: '',
    github: 'https://github.com/VargasAxel/portfolio',
    color: '#a78bfa',
  },
  {
    num: '03',
    name: 'QR Attendance System',
    description: 'A web-based attendance management system using dynamic QR codes for instant check-ins. Features real-time tracking, automated records, and an admin dashboard.',
    tech: ['HTML', 'CSS', 'JavaScript', 'MySQL', 'Bootstrap'],
    live: '',
    github: 'https://github.com/VargasAxel',
    color: '#34d399',
    wip: true,
  },
  {
    num: '04',
    name: 'DevXus',
    description: 'Capstone project — an AI-powered project management system designed to help teams plan, track, and ship faster with intelligent task automation and smart insights.',
    tech: ['React', 'NodeJS', 'AI'],
    live: '',
    github: 'https://github.com/VargasAxel',
    color: '#38bdf8',
    featured: true,
  },
  {
    num: '05',
    name: 'Sneaky Factory',
    description: 'A sleek e-commerce platform for premium sneaker culture — curated collections, seamless checkout, and an immersive shopping experience built for sneakerheads.',
    tech: ['HTML', 'CSS', 'JavaScript', 'PHP', 'Bootstrap', 'MySQL'],
    live: '',
    github: 'https://github.com/VargasAxel',
    color: '#f472b6',
  },
  {
    num: '06',
    name: 'SkyBound',
    description: 'A real-time flight monitoring system offering live tracking, departure & arrival dashboards, and smart alerts for aviation enthusiasts and operations teams.',
    tech: ['HTML', 'CSS', 'JavaScript', 'PHP', 'Bootstrap', 'MySQL'],
    live: '',
    github: 'https://github.com/VargasAxel',
    color: '#fb923c',
  },
];

const SKILLS = [
  { name: 'HTML',       logo: TECH_LOGOS.HTML.logo },
  { name: 'CSS',        logo: TECH_LOGOS.CSS.logo },
  { name: 'JavaScript', logo: TECH_LOGOS.JavaScript.logo },
  { name: 'TypeScript', logo: TECH_LOGOS.TypeScript.logo },
  { name: 'React',      logo: TECH_LOGOS.React.logo },
  { name: 'Tailwind',   logo: TECH_LOGOS.Tailwind.logo },
  { name: 'Bootstrap',  logo: TECH_LOGOS.Bootstrap.logo },
  { name: 'MySQL',      logo: TECH_LOGOS.MySQL.logo },
  { name: 'Git',        logo: TECH_LOGOS.Git.logo },
  { name: 'GitLab',     logo: TECH_LOGOS.GitLab.logo },
  { name: 'VS Code',    logo: TECH_LOGOS.VSCode.logo },
  { name: 'DevTools',   logo: TECH_LOGOS.DevTools.logo },
];

interface Experience {
  role: string;
  org: string;
  period: string;
  place: string;
  color: string;
  points: string[];
}

const EXPERIENCE: Experience[] = [
  {
    role: 'Boarding Specialist',
    org: 'Global Payments',
    period: 'Jun 2026 – Present',
    place: 'Quezon City',
    color: '#34d399',
    points: [
      'Onboard new merchant accounts by setting up and activating payment services.',
      'Review application documents for accuracy and compliance.',
      'Coordinate with clients and internal teams to resolve setup issues on time.',
    ],
  },
  {
    role: 'Frontend Developer',
    org: 'Boltimizer Corporation',
    period: 'May 2025 – Dec 2025',
    place: 'Quezon City',
    color: '#f59e0b',
    points: [
      'Built and maintained the company website with HTML5, CSS3, JavaScript, and React.',
      'Fixed front-end bugs and performance bottlenecks, improving page load times.',
      'Tested across devices and browsers, and managed the project with Git and GitHub.',
    ],
  },
  {
    role: 'IT Support Intern',
    org: 'University of Caloocan City',
    period: 'Dec 2025 – Mar 2026',
    place: 'Caloocan',
    color: '#38bdf8',
    points: [
      'Assisted the IT team with day-to-day tasks and troubleshooting.',
      'Helped faculty, staff, and students resolve software and hardware issues.',
      'Served as a technical panelist for Software Engineering capstone evaluations.',
    ],
  },
];

type ContactItem = {
  label: string;
  value: string;
  href: string;
  color: string;
  svg: ReactNode;
};

const CONTACT: ContactItem[] = [
  {
    label: 'Phone',
    value: '09095382413',
    href: 'tel:+639095382413',
    color: '#34d399',
    svg: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
      </svg>
    ),
  },
  {
    label: 'Email',
    value: 'jamesaxel39@gmail.com',
    href: 'mailto:jamesaxel39@gmail.com',
    color: '#f59e0b',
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
    color: '#a78bfa',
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
    color: '#38bdf8',
    svg: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
      </svg>
    ),
  },
];

/* ─────────────────────────────────────────
   Hooks
───────────────────────────────────────── */
function useReveal(threshold = 0.1) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const currentRef = ref.current;
    if (!currentRef) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold }
    );

    observer.observe(currentRef);
    return () => observer.disconnect();
  }, [threshold]);

  return [ref, visible] as const;
}

function Reveal({ 
  children, 
  delay = 0, 
  className = '' 
}: { 
  children: ReactNode; 
  delay?: number; 
  className?: string;
}) {
  const [ref, visible] = useReveal();
  return (
    <div
      ref={ref}
      className={`transition-all duration-800 ease-out ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

function CursorGlow({ dark }: { dark: boolean }) {
  const [pos, setPos] = useState({ x: -200, y: -200 });

  useEffect(() => {
    const move = (e: MouseEvent) => setPos({ x: e.clientX, y: e.clientY });
    window.addEventListener('mousemove', move);
    return () => window.removeEventListener('mousemove', move);
  }, []);

  if (!dark) return null;

  return (
    <div
      className="pointer-events-none fixed z-0 rounded-full"
      style={{
        width: 600,
        height: 600,
        left: pos.x - 300,
        top: pos.y - 300,
        background: 'radial-gradient(circle, rgba(245,158,11,0.04) 0%, transparent 70%)',
        transition: 'left 0.3s ease, top 0.3s ease',
      }}
    />
  );
}

/* ─────────────────────────────────────────
   Main App
───────────────────────────────────────── */
export default function App() {
  const [dark, setDark] = useState(() => {
    if (typeof window === 'undefined') return true;
    const saved = localStorage.getItem('theme');
    return saved ? saved === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  const [hoveredProject, setHoveredProject] = useState<string | null>(null);

  useEffect(() => {
    localStorage.setItem('theme', dark ? 'dark' : 'light');
    document.documentElement.classList.toggle('dark', dark);
  }, [dark]);

  /* Theme tokens */
  const bg        = dark ? 'bg-[#080809]'      : 'bg-[#f8f7f4]';
  const surface   = dark ? 'bg-[#0f0f12]'      : 'bg-white';
  const surfaceUp = dark ? 'bg-[#141418]'      : 'bg-[#fefefe]';
  const navBg     = dark ? 'bg-[#080809]/85'   : 'bg-[#f8f7f4]/85';
  const divider   = dark ? 'border-white/[0.06]' : 'border-black/[0.07]';
  const ink       = dark ? 'text-[#eeede7]'    : 'text-[#0f0f0e]';
  const inkMid    = dark ? 'text-[#eeede7]/50' : 'text-[#0f0f0e]/55';
  const inkDim    = dark ? 'text-[#eeede7]/25' : 'text-[#0f0f0e]/28';

  const card = `${surface} border ${divider} rounded-2xl transition-all duration-400`;

  return (
    <div className={`min-h-screen ${bg} ${ink} transition-colors duration-500 overflow-x-hidden`}>
      <CursorGlow dark={dark} />

      {/* NAV */}
      <header className={`fixed inset-x-0 top-0 z-50 ${navBg} border-b ${divider} backdrop-blur-2xl transition-colors duration-500`}>
        <nav className="max-w-6xl mx-auto px-5 sm:px-8 h-14 flex items-center justify-between">
          <span className={`font-mono text-[10px] tracking-[0.3em] uppercase ${inkDim}`}>
            <span className="text-amber-500">◈</span> Axel A. Vargas
          </span>

          <div className="flex items-center gap-7 sm:gap-9">
            {['About', 'Experience', 'Projects', 'Contact'].map((s) => (
              <a
                key={s}
                href={`#${s.toLowerCase()}`}
                className={`hidden sm:block font-mono text-[10px] tracking-[0.18em] uppercase ${inkMid} hover:text-amber-500 transition-colors duration-200`}
              >
                {s}
              </a>
            ))}

            <button
              onClick={() => setDark((d) => !d)}
              aria-label="Toggle theme"
              className={`relative w-11 h-[22px] rounded-full transition-colors duration-400 ${dark ? 'bg-amber-500' : 'bg-black/20'}`}
            >
              <span
                className={`absolute top-[3px] w-4 h-4 rounded-full bg-white shadow-lg transition-all duration-400 flex items-center justify-center text-[8px] ${dark ? 'left-[1.55rem]' : 'left-[3px]'}`}
              >
                {dark ? '☾' : '☀'}
              </span>
            </button>
          </div>
        </nav>
      </header>

      {/* HERO */}
      <section className="relative min-h-screen flex items-center pt-14 overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.025]"
          style={{
            backgroundImage: `linear-gradient(${dark ? 'rgba(245,158,11,0.4)' : 'rgba(0,0,0,0.3)'} 1px, transparent 1px), linear-gradient(90deg, ${dark ? 'rgba(245,158,11,0.4)' : 'rgba(0,0,0,0.3)'} 1px, transparent 1px)`,
            backgroundSize: '60px 60px',
          }}
        />

        {dark && (
          <>
            <div className="absolute top-32 right-1/4 w-96 h-96 rounded-full opacity-[0.07]" style={{ background: 'radial-gradient(circle, #f59e0b, transparent 70%)', filter: 'blur(40px)' }} />
            <div className="absolute bottom-32 left-1/4 w-72 h-72 rounded-full opacity-[0.05]" style={{ background: 'radial-gradient(circle, #a78bfa, transparent 70%)', filter: 'blur(40px)' }} />
          </>
        )}

        <div className="max-w-6xl mx-auto w-full px-5 sm:px-8 py-20 sm:py-28 relative z-10">
          <div className="flex flex-col lg:flex-row items-center lg:items-start gap-16 lg:gap-24">
            <div className="relative flex-shrink-0 self-center lg:self-start lg:mt-4">
              <div className="relative">
                <div
                  className="absolute inset-0 rounded-3xl opacity-20 animate-spin"
                  style={{
                    background: `conic-gradient(from 0deg, #f59e0b, transparent 40%, transparent 60%, #f59e0b)`,
                    scale: '1.08',
                    animationDuration: '8s',
                  }}
                />
                <img
                  src={axel}
                  alt="Axel A. Vargas"
                  className={`relative w-44 h-44 sm:w-52 sm:h-52 lg:w-64 lg:h-64 rounded-3xl object-cover ring-1 ${dark ? 'ring-amber-500/20' : 'ring-black/8'} z-10`}
                  style={{ boxShadow: dark ? '0 0 60px rgba(245,158,11,0.12)' : '0 20px 60px rgba(0,0,0,0.08)' }}
                />
              </div>
              <div
                className={`absolute -bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 whitespace-nowrap px-4 py-2 rounded-full text-[11px] font-medium ${surface} border ${divider} shadow-xl ${inkMid} z-20`}
                style={{ boxShadow: dark ? '0 8px 32px rgba(0,0,0,0.6)' : '0 8px 32px rgba(0,0,0,0.1)' }}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Available for hire
              </div>
            </div>

            <div className="text-center lg:text-left max-w-2xl">
              <div className="inline-flex items-center gap-2 mb-6">
                <span className="text-amber-500 text-xs">◈</span>
                <p className="font-mono text-[11px] tracking-[0.3em] uppercase text-amber-500">
                  Frontend Developer
                </p>
                <span className="text-amber-500 text-xs">◈</span>
              </div>

              <h1
                className={`text-[3rem] sm:text-[4.5rem] lg:text-[5.5rem] leading-[0.95] tracking-[-0.035em] mb-4 ${ink}`}
                style={{ fontFamily: "'Playfair Display', Georgia, serif", fontWeight: 800 }}
              >
                Axel A.
                <br />
                <em className="italic" style={{ color: dark ? '#f59e0b' : '#d97706' }}>
                  Vargas
                </em>
              </h1>

              <div className="flex items-center gap-4 mb-7 justify-center lg:justify-start">
                <div className={`h-px flex-1 max-w-[3rem] ${dark ? 'bg-white/15' : 'bg-black/15'}`} />
                <span className={`font-mono text-[10px] tracking-[0.2em] uppercase ${inkDim}`}>est. 2023</span>
              </div>

              <p className={`text-base sm:text-lg leading-[1.9] ${inkMid} max-w-[40ch] mx-auto lg:mx-0 mb-10`}>
                I build fast, responsive, cross-browser interfaces with React, JavaScript, and Tailwind — clean, polished, and easy to use.
              </p>

              <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
                <a
                  href="#projects"
                  className="group relative px-7 py-3.5 rounded-xl text-sm font-semibold tracking-wide transition-all duration-300 hover:-translate-y-0.5 overflow-hidden"
                  style={{
                    background: dark ? '#f0efe9' : '#0f0f0e',
                    color: dark ? '#111110' : '#f8f7f4',
                  }}
                >
                  View My Work ↓
                </a>
                <a
                  href="#contact"
                  className={`px-7 py-3.5 rounded-xl text-sm font-medium tracking-wide border transition-all duration-300 hover:-translate-y-0.5
                    ${dark ? 'border-white/12 text-[#eeede7]/65 hover:border-amber-500/40 hover:text-amber-400' : 'border-black/12 text-[#0f0f0e]/60 hover:border-black/30 hover:text-[#0f0f0e]'}`}
                >
                  Get In Touch →
                </a>
                {/* Put your PDF in the /public folder with this exact name */}
                <a
                  href="/Axel_Vargas_Frontend_Resume_Updated.pdf"
                  download
                  className={`px-7 py-3.5 rounded-xl text-sm font-medium tracking-wide border transition-all duration-300 hover:-translate-y-0.5
                    ${dark ? 'border-white/12 text-[#eeede7]/65 hover:border-amber-500/40 hover:text-amber-400' : 'border-black/12 text-[#0f0f0e]/60 hover:border-black/30 hover:text-[#0f0f0e]'}`}
                >
                  Resume ↓
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className={`absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 ${inkDim} animate-bounce`}>
          <span className="font-mono text-[9px] tracking-[0.3em] uppercase">Scroll</span>
          <div className={`w-px h-8 ${dark ? 'bg-white/20' : 'bg-black/20'}`} />
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className={`relative border-t ${divider} py-28 sm:py-36`}>
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <Reveal>
            <div className="flex items-center gap-3 mb-5">
              <span className="text-amber-500">◈</span>
              <p className="font-mono text-[11px] tracking-[0.28em] uppercase text-amber-500">About me</p>
            </div>
            <h2
              className={`text-[2.2rem] sm:text-[3.2rem] lg:text-[4rem] leading-[1.06] tracking-[-0.03em] mb-20 ${ink}`}
              style={{ fontFamily: "'Playfair Display', Georgia, serif", fontWeight: 700 }}
            >
              Crafting the web,
              <br />
              <span className={`italic ${inkDim}`}>one interface at a time.</span>
            </h2>
          </Reveal>

          <div className="grid lg:grid-cols-[1fr_1.1fr] gap-14 lg:gap-24 items-start">
            <Reveal delay={100}>
              <div 
                className={`p-8 sm:p-10 rounded-3xl border ${divider} ${surfaceUp} relative overflow-hidden`}
                style={{ boxShadow: dark ? '0 0 60px rgba(0,0,0,0.4)' : '0 20px 60px rgba(0,0,0,0.05)' }}
              >
                <div className="absolute top-0 right-0 w-32 h-32 opacity-5" style={{ background: 'radial-gradient(circle at top right, #f59e0b, transparent 70%)' }} />

                <p className={`text-base sm:text-lg leading-[1.9] ${inkMid} mb-6`}>
                  I'm a detail-oriented Frontend Developer and BS Information Systems graduate. I build responsive, cross-browser-compatible interfaces with React, JavaScript, HTML5, and CSS3, and I enjoy fixing front-end bugs before they reach users.
                </p>
                <p className={`text-base sm:text-lg leading-[1.9] ${inkMid} mb-6`}>
                  My IT support background helps me see the full system context, so I debug faster and ship more reliable work.
                </p>
                <p className={`text-sm leading-relaxed ${inkDim} mb-10`}>
                  BS Information Systems · University of Caloocan City · 2026
                </p>

                <div className={`flex items-center gap-4 pt-8 border-t ${divider}`}>
                  <div className="text-center">
                    <p className={`text-2xl font-bold ${ink}`} style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>3+</p>
                    <p className={`font-mono text-[10px] tracking-[0.15em] uppercase ${inkDim} mt-1`}>Years coding</p>
                  </div>
                  <div className={`w-px h-10 ${dark ? 'bg-white/10' : 'bg-black/10'}`} />
                  <div className="text-center">
                    <p className={`text-2xl font-bold ${ink}`} style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>6+</p>
                    <p className={`font-mono text-[10px] tracking-[0.15em] uppercase ${inkDim} mt-1`}>Projects</p>
                  </div>
                  <div className={`w-px h-10 ${dark ? 'bg-white/10' : 'bg-black/10'}`} />
                  <div className="text-center">
                    <p className={`text-2xl font-bold text-amber-500`} style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>95+</p>
                    <p className={`font-mono text-[10px] tracking-[0.15em] uppercase ${inkDim} mt-1`}>Lighthouse</p>
                  </div>
                </div>

                <a href="#contact" className="inline-flex items-center gap-2 mt-8 text-sm font-semibold text-amber-500 hover:opacity-70 transition-opacity">
                  Let's work together
                  <span className="text-base">→</span>
                </a>
              </div>
            </Reveal>

            <Reveal delay={160}>
              <div>
                <p className={`font-mono text-[10px] tracking-[0.2em] uppercase ${inkDim} mb-5`}>Tech stack</p>
                <div className="grid grid-cols-3 gap-2.5">
                  {SKILLS.map((skill, i) => (
                    <div
                      key={skill.name}
                      className={`group px-3 py-4 rounded-2xl border cursor-default text-center transition-all duration-300 ${divider} ${surface}
                        hover:border-amber-500/30 hover:-translate-y-0.5`}
                      style={{ transitionDelay: `${i * 30}ms` }}
                    >
                      <div className="flex justify-center mb-2">
                        <img
                          src={skill.logo}
                          alt={skill.name}
                          className="w-7 h-7 object-contain opacity-70 group-hover:opacity-100 transition-opacity duration-200"
                        />
                      </div>
                      <span className={`text-xs font-medium ${inkMid} group-hover:text-amber-500 transition-colors`}>{skill.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section id="experience" className={`border-t ${divider} py-28 sm:py-36`}>
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <Reveal>
            <div className="flex items-center gap-3 mb-5">
              <span className="text-amber-500">◈</span>
              <p className="font-mono text-[11px] tracking-[0.28em] uppercase text-amber-500">Experience</p>
            </div>
            <h2
              className={`text-[2.2rem] sm:text-[3.2rem] lg:text-[4rem] leading-[1.06] tracking-[-0.03em] mb-20 ${ink}`}
              style={{ fontFamily: "'Playfair Display', Georgia, serif", fontWeight: 700 }}
            >
              Where I've worked.
            </h2>
          </Reveal>

          <div className="grid lg:grid-cols-3 gap-4">
            {EXPERIENCE.map((e, i) => (
              <Reveal key={e.role} delay={i * 80}>
                <div className={`group relative flex flex-col h-full ${card} overflow-hidden hover:-translate-y-1`}>
                  <div
                    className="h-[1.5px] w-full"
                    style={{ background: `linear-gradient(90deg, transparent, ${e.color}, transparent)` }}
                  />
                  <div className="p-6 sm:p-7 flex flex-col flex-1">
                    <p className={`font-mono text-[10px] tracking-[0.18em] uppercase ${inkDim} mb-4`}>
                      {e.period}
                    </p>
                    <h3
                      className={`text-xl sm:text-2xl font-bold mb-1 ${ink}`}
                      style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                    >
                      {e.role}
                    </h3>
                    <p className="text-sm font-semibold mb-5" style={{ color: e.color }}>
                      {e.org} <span className={`font-normal ${inkDim}`}>· {e.place}</span>
                    </p>
                    <ul className="space-y-2.5">
                      {e.points.map((pt) => (
                        <li key={pt} className={`flex gap-2.5 text-sm leading-relaxed ${inkMid}`}>
                          <span className="mt-[0.55rem] w-1 h-1 rounded-full flex-shrink-0" style={{ background: e.color }} />
                          {pt}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className={`border-t ${divider} py-28 sm:py-36`}>
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <Reveal>
            <div className="flex items-center gap-3 mb-5">
              <span className="text-amber-500">◈</span>
              <p className="font-mono text-[11px] tracking-[0.28em] uppercase text-amber-500">Selected work</p>
            </div>
            <h2
              className={`text-[2.2rem] sm:text-[3.2rem] lg:text-[4rem] leading-[1.06] tracking-[-0.03em] mb-20 ${ink}`}
              style={{ fontFamily: "'Playfair Display', Georgia, serif", fontWeight: 700 }}
            >
              Things I've built.
            </h2>
          </Reveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {PROJECTS.map((p, i) => (
              <Reveal key={p.num} delay={i * 60}>
                <div
                  className={`group relative flex flex-col h-full ${card} overflow-hidden cursor-default`}
                  onMouseEnter={() => setHoveredProject(p.num)}
                  onMouseLeave={() => setHoveredProject(null)}
                  style={{
                    boxShadow: hoveredProject === p.num && dark
                      ? `0 0 40px ${p.color}18, 0 20px 40px rgba(0,0,0,0.3)`
                      : dark ? '0 4px 20px rgba(0,0,0,0.3)' : 'none',
                    borderColor: hoveredProject === p.num ? `${p.color}35` : undefined,
                    transition: 'all 0.35s cubic-bezier(0.4,0,0.2,1)',
                  }}
                >
                  <div
                    className="h-[1.5px] w-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    style={{ background: `linear-gradient(90deg, transparent, ${p.color}, transparent)` }}
                  />

                  <div className="p-6 sm:p-7 flex flex-col flex-1">
                    <div className="flex items-center justify-between mb-5">
                      <div className="flex items-center gap-2">
                        {p.tech.map((t) => {
                          const tl = TECH_LOGOS[t];
                          if (!tl) return null;
                          return (
                            <div key={t} className="relative group/tip">
                              <div
                                className="w-8 h-8 rounded-lg flex items-center justify-center transition-transform duration-200 group-hover/tip:scale-110"
                                style={{ background: `${tl.color}15`, border: `1px solid ${tl.color}25` }}
                              >
                                <img src={tl.logo} alt={tl.label} className="w-4 h-4 object-contain" />
                              </div>
                              <span
                                className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 font-mono text-[9px] tracking-wide px-2 py-1 rounded-md opacity-0 group-hover/tip:opacity-100 transition-opacity duration-150 whitespace-nowrap z-20"
                                style={{ background: dark ? '#1a1a22' : '#111', color: '#fff', border: `1px solid ${tl.color}40` }}
                              >
                                {tl.label}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                      <span className={`font-mono text-[10px] tracking-[0.2em] ${inkDim}`}>{p.num}</span>
                    </div>

                    <h3
                      className={`text-xl sm:text-2xl font-bold mb-3 ${ink} transition-colors duration-200`}
                      style={{ 
                        fontFamily: "'Playfair Display', Georgia, serif", 
                        color: hoveredProject === p.num ? p.color : undefined 
                      }}
                    >
                      {p.name}
                      {p.featured && (
                        <span
                          className="ml-2 align-middle font-mono text-[9px] tracking-[0.15em] uppercase px-2 py-0.5 rounded-full"
                          style={{ background: `${p.color}15`, color: p.color, border: `1px solid ${p.color}30` }}
                        >
                          Capstone
                        </span>
                      )}
                    </h3>

                    <p className={`text-sm leading-relaxed ${inkMid} flex-1 mb-6`}>{p.description}</p>

                    <div className="flex flex-wrap gap-1.5 mb-6">
                      {p.tech.map((t) => {
                        const tl = TECH_LOGOS[t];
                        if (!tl) return null;
                        return (
                          <span
                            key={t}
                            className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.06em] uppercase px-2.5 py-1 rounded-lg"
                            style={{
                              background: `${tl.color}12`,
                              color: tl.color,
                              border: `1px solid ${tl.color}28`,
                            }}
                          >
                            <img src={tl.logo} alt="" className="w-3 h-3 object-contain" />
                            {tl.label}
                          </span>
                        );
                      })}
                    </div>

                    <div className="flex gap-2 mt-auto">
                      {p.live && (
                        <a
                          href={p.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 text-center py-2.5 rounded-xl text-xs font-semibold tracking-wide transition-all duration-200 hover:-translate-y-0.5"
                          style={{ background: p.color, color: '#0f0f0e' }}
                        >
                          Live Demo ↗
                        </a>
                      )}
                      <a
                        href={p.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`flex-1 text-center py-2.5 rounded-xl text-xs font-semibold tracking-wide border transition-all duration-200 hover:-translate-y-0.5
                          ${dark ? 'border-white/10 text-[#eeede7]/50 hover:border-white/25 hover:text-[#eeede7]/80' : 'border-black/10 text-[#0f0f0e]/50 hover:border-black/25 hover:text-[#0f0f0e]/80'}`}
                      >
                        GitHub
                      </a>
                      {p.wip && (
                        <span className={`self-center font-mono text-[9px] tracking-[0.12em] uppercase ${inkDim} px-1.5`}>WIP</span>
                      )}
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className={`border-t ${divider} py-28 sm:py-36`}>
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <Reveal>
            <div className="flex items-center gap-3 mb-5">
              <span className="text-amber-500">◈</span>
              <p className="font-mono text-[11px] tracking-[0.28em] uppercase text-amber-500">Let's talk</p>
            </div>
            <h2
              className={`text-[2.2rem] sm:text-[3.2rem] lg:text-[4rem] leading-[1.06] tracking-[-0.03em] mb-5 ${ink}`}
              style={{ fontFamily: "'Playfair Display', Georgia, serif", fontWeight: 700 }}
            >
              Get In Touch
            </h2>
            <p className={`text-base sm:text-lg ${inkMid} max-w-lg mb-16`}>
              Ready to bring your next project to life? Let's make something great together.
            </p>
          </Reveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-3xl">
            {CONTACT.map((c, i) => (
              <Reveal key={c.label} delay={i * 80}>
                <a
                  href={c.href}
                  target={c.href.startsWith('mailto:') ? undefined : '_blank'}
                  rel="noopener noreferrer"
                  className={`group flex flex-col items-center gap-4 p-8 text-center ${card} hover:-translate-y-1 transition-all duration-300`}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.borderColor = `${c.color}35`;
                    if (dark) (e.currentTarget as HTMLElement).style.boxShadow = `0 0 30px ${c.color}15`;
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.borderColor = '';
                    (e.currentTarget as HTMLElement).style.boxShadow = 'none';
                  }}
                >
                  <div
                    className="w-11 h-11 rounded-2xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
                    style={{ background: `${c.color}12`, color: c.color }}
                  >
                    {c.svg}
                  </div>
                  <div>
                    <p className={`text-sm font-semibold ${ink} mb-1`}>{c.label}</p>
                    <p className={`text-xs font-mono ${inkDim} group-hover:opacity-80 transition-opacity`}>{c.value}</p>
                  </div>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className={`border-t ${divider} py-9`}>
        <div className="max-w-6xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row justify-between items-center gap-3">
          <div className="flex items-center gap-2">
            <span className="text-amber-500 text-xs">◈</span>
            <p className={`font-mono text-[10px] tracking-[0.22em] uppercase ${inkDim}`}>© 2026 Axel A. Vargas</p>
          </div>
          <p className={`font-mono text-[10px] tracking-[0.22em] uppercase ${inkDim}`}>Built with React &amp; Tailwind CSS</p>
        </div>
      </footer>
    </div>
  );
}
