import Head from 'next/head'
import { useEffect, useRef, useState } from 'react'
import {
  Github, Linkedin, Mail, Phone, ExternalLink, Download,
  ChevronDown, Moon, Sun, Menu, X, Terminal, Database,
  Server, Code2, Layers, Globe, CheckCircle, ArrowRight,
  Cpu, GitBranch, Box
} from 'lucide-react'

// ─── Types ───────────────────────────────────────────────────────────────────
interface Skill { name: string; category: string }
interface Project { title: string; subtitle: string; highlights: string[]; tags: string[]; color: string }

// ─── Data ────────────────────────────────────────────────────────────────────
const NAV_ITEMS = ['About', 'Experience', 'Projects', 'Skills', 'Contact']

const STATS = [
  { value: 9, suffix: '', label: 'Months Experience', unit: 'mo' },
  { value: 3, suffix: '+', label: 'Production Projects', unit: '' },
  { value: 40, suffix: '+', label: 'APIs Developed', unit: '' },
  { value: 4000, suffix: '+', label: 'Employees Served', unit: '' },
]

const PROJECTS: Project[] = [
  {
    title: 'VHS – Veterinary Health Services',
    subtitle: 'Telangana Government Platform',
    highlights: [
      'State-wide platform serving 4000+ employees across 33 districts',
      'Built attendance reporting: Daily, District-wise, Late, Early Leaving, Not Logged-Out',
      'Implemented Leave, Transfer, Rewards, Mandal & Town management modules',
      'Built Fodder, Artificial Insemination & Drug Indent workflows',
      'Developed reusable Excel bulk import framework for 10+ data types',
      'Reduced manual data entry errors by ~40%',
      'Complex PostgreSQL queries for dashboards & reporting',
    ],
    tags: ['Node.js', 'Express.js', 'PostgreSQL', 'JWT', 'PM2', 'Linux'],
    color: '#00D4AA',
  },
  {
    title: 'Voltedz – Learning Management Platform',
    subtitle: 'EdTech Backend System',
    highlights: [
      'Complete LMS backend from scratch',
      'Course and Batch management with real-time slot allocation',
      'Payment and enrollment workflows end-to-end',
      'Automated invoice and certificate generation',
      '20+ batches with 100% enrollment accuracy via real-time allocation',
    ],
    tags: ['Node.js', 'MongoDB', 'Mongoose', 'Express.js'],
    color: '#7C6AF5',
  },
  {
    title: 'S-Cuts – Business Management Platform',
    subtitle: 'SaaS Backend API Suite',
    highlights: [
      'Developed and maintained 40+ production REST APIs',
      'Customer, Product, Service, Membership & Staff modules',
      'Appointment scheduling workflow implementation',
      'POS functionality and transaction flows',
      'Coupon and discount validation systems',
      'Production deployment support and debugging',
    ],
    tags: ['Node.js', 'MongoDB', 'REST APIs', 'Express.js'],
    color: '#F59E0B',
  },
]

const SKILLS: { category: string; icon: React.ElementType; items: string[] }[] = [
  { category: 'Languages', icon: Code2, items: ['JavaScript', 'SQL'] },
  { category: 'Backend', icon: Server, items: ['Node.js', 'Express.js', 'REST APIs', 'MVC Architecture'] },
  { category: 'Databases', icon: Database, items: ['PostgreSQL', 'MongoDB', 'Mongoose'] },
  { category: 'Auth & Security', icon: CheckCircle, items: ['JWT', 'Middleware Authorization', 'Input Validation'] },
  { category: 'DevTools', icon: Terminal, items: ['Git', 'GitHub', 'Postman', 'VS Code', 'PgAdmin', 'PM2'] },
  { category: 'Deployment', icon: Globe, items: ['Linux', 'Ubuntu', 'PM2', 'Basic Server Mgmt'] },
  { category: 'Concepts', icon: Layers, items: ['Pagination', 'Error Handling', 'File Uploads', 'Bulk Processing', 'Multer'] },
]

const STRENGTHS = [
  { icon: Cpu, title: 'Cross-Functional Collaboration', desc: 'Working effectively with frontend teams, PMs, and stakeholders to ship complete features.' },
  { icon: Code2, title: 'Business Logic Implementation', desc: 'Translating complex domain requirements into clean, maintainable backend code.' },
  { icon: Server, title: 'Production Support', desc: 'Identifying, debugging, and resolving production issues under pressure with minimal downtime.' },
  { icon: GitBranch, title: 'Requirement Analysis', desc: 'Breaking down ambiguous requirements into well-defined technical specifications.' },
  { icon: Database, title: 'Performance Optimization', desc: 'Writing optimized SQL queries and designing efficient MongoDB schemas for scale.' },
  { icon: Box, title: 'Analytical Problem Solving', desc: 'Systematic root cause analysis to solve backend issues at their source.' },
]

// ─── Hooks ───────────────────────────────────────────────────────────────────
function useCounter(target: number, duration = 1800) {
  const [count, setCount] = useState(0)
  const [started, setStarted] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting && !started) setStarted(true) },
      { threshold: 0.5 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [started])

  useEffect(() => {
    if (!started) return
    let start = 0
    const step = target / (duration / 16)
    const timer = setInterval(() => {
      start += step
      if (start >= target) { setCount(target); clearInterval(timer) }
      else setCount(Math.floor(start))
    }, 16)
    return () => clearInterval(timer)
  }, [started, target, duration])

  return { count, ref }
}

// ─── Components ──────────────────────────────────────────────────────────────

function StatCard({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  const { count, ref } = useCounter(value)
  return (
    <div ref={ref} className="text-center p-6 rounded-xl border" style={{ borderColor: 'var(--border)', background: 'var(--surface-1)' }}>
      <div className="counter-num text-4xl font-bold mb-1" style={{ color: 'var(--accent)' }}>
        {count.toLocaleString()}{suffix}
      </div>
      <div className="text-sm font-medium" style={{ color: 'var(--text-muted)' }}>{label}</div>
    </div>
  )
}

function ApiNode({ x, y, label, delay = 0 }: { x: number; y: number; label: string; delay?: number }) {
  return (
    <g transform={`translate(${x},${y})`} style={{ animation: `float ${3 + delay * 0.5}s ease-in-out infinite ${delay * 0.3}s` }}>
      <rect x="-36" y="-16" width="72" height="32" rx="6" fill="var(--surface-3)" stroke="rgba(0,212,170,0.4)" strokeWidth="1" />
      <text textAnchor="middle" y="5" fontSize="10" fill="#00D4AA" fontFamily="JetBrains Mono, monospace" fontWeight="600">{label}</text>
    </g>
  )
}

function HeroIllustration() {
  return (
    <svg viewBox="0 0 340 280" fill="none" className="w-full max-w-sm opacity-90" aria-hidden>
      <style>{`@keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}`}</style>
      {/* Connection lines */}
      <line x1="170" y1="60" x2="80" y2="140" stroke="rgba(0,212,170,0.2)" strokeWidth="1" strokeDasharray="4 3" />
      <line x1="170" y1="60" x2="260" y2="140" stroke="rgba(0,212,170,0.2)" strokeWidth="1" strokeDasharray="4 3" />
      <line x1="80" y1="140" x2="80" y2="220" stroke="rgba(0,212,170,0.15)" strokeWidth="1" strokeDasharray="4 3" />
      <line x1="260" y1="140" x2="260" y2="220" stroke="rgba(0,212,170,0.15)" strokeWidth="1" strokeDasharray="4 3" />
      <line x1="80" y1="140" x2="170" y2="200" stroke="rgba(0,212,170,0.15)" strokeWidth="1" strokeDasharray="4 3" />
      <line x1="260" y1="140" x2="170" y2="200" stroke="rgba(0,212,170,0.15)" strokeWidth="1" strokeDasharray="4 3" />

      {/* Central API server */}
      <ApiNode x={170} y={60} label="API Server" delay={0} />

      {/* Middleware nodes */}
      <ApiNode x={80} y={140} label="JWT Auth" delay={1} />
      <ApiNode x={260} y={140} label="Middleware" delay={2} />

      {/* DB nodes */}
      <ApiNode x={80} y={220} label="PostgreSQL" delay={3} />
      <ApiNode x={260} y={220} label="MongoDB" delay={1.5} />
      <ApiNode x={170} y={200} label="REST API" delay={2.5} />

      {/* Glowing dots at intersections */}
      {[[170,60],[80,140],[260,140],[80,220],[260,220],[170,200]].map(([cx,cy],i)=>(
        <circle key={i} cx={cx} cy={cy} r="3" fill="#00D4AA" opacity="0.7">
          <animate attributeName="opacity" values="0.4;1;0.4" dur={`${2+i*0.3}s`} repeatCount="indefinite"/>
        </circle>
      ))}
    </svg>
  )
}

function TerminalLine({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  return (
    <div className="flex gap-3 items-start opacity-0" style={{ animation: `fadeIn 0.4s ease forwards ${delay}s` }}>
      <span style={{ color: 'var(--accent)', fontFamily: 'JetBrains Mono, monospace', fontSize: 12 }}>$</span>
      <span style={{ color: 'var(--text-dim)', fontFamily: 'JetBrains Mono, monospace', fontSize: 12 }}>{children}</span>
    </div>
  )
}

// ─── Sections ────────────────────────────────────────────────────────────────

function Navbar({ theme, setTheme }: { theme: string; setTheme: (t: string) => void }) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = (id: string) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{ background: scrolled ? 'rgba(10,10,15,0.95)' : 'transparent', backdropFilter: scrolled ? 'blur(12px)' : 'none', borderBottom: scrolled ? '1px solid var(--border)' : 'none' }}>
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 15, fontWeight: 600, color: 'var(--accent)' }}>
          pd<span style={{ color: 'var(--text-muted)' }}>.dev</span>
        </span>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_ITEMS.map(item => (
            <button key={item} onClick={() => scrollTo(item)}
              className="nav-link text-sm font-medium transition-colors"
              style={{ color: 'var(--text-muted)', background: 'none', border: 'none', cursor: 'pointer' }}
              onMouseEnter={e => (e.currentTarget.style.color = 'var(--text)')}
              onMouseLeave={e => (e.currentTarget.style.color = 'var(--text-muted)')}>
              {item}
            </button>
          ))}
          <button onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            className="p-2 rounded-lg transition-colors"
            style={{ background: 'var(--surface-2)', border: '1px solid var(--border)', color: 'var(--text-muted)', cursor: 'pointer' }}>
            {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
          </button>
        </div>

        {/* Mobile */}
        <div className="md:hidden flex items-center gap-3">
          <button onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            className="p-2 rounded-lg" style={{ background: 'var(--surface-2)', border: '1px solid var(--border)', color: 'var(--text-muted)', cursor: 'pointer' }}>
            {theme === 'dark' ? <Sun size={14} /> : <Moon size={14} />}
          </button>
          <button onClick={() => setMenuOpen(!menuOpen)}
            style={{ background: 'none', border: 'none', color: 'var(--text)', cursor: 'pointer' }}>
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div style={{ background: 'var(--surface-1)', borderTop: '1px solid var(--border)' }} className="md:hidden px-6 py-4 flex flex-col gap-4">
          {NAV_ITEMS.map(item => (
            <button key={item} onClick={() => scrollTo(item)}
              className="text-left text-sm font-medium py-2"
              style={{ background: 'none', border: 'none', color: 'var(--text)', cursor: 'pointer' }}>
              {item}
            </button>
          ))}
        </div>
      )}
    </nav>
  )
}

function HeroSection() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden grid-pattern">
      {/* Radial glow */}
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 60% 50% at 50% 30%, rgba(0,212,170,0.06) 0%, transparent 70%)' }} />

      <div className="max-w-6xl mx-auto px-6 py-32 w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Text */}
          <div>
            {/* Status badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-8"
              style={{ background: 'var(--surface-2)', border: '1px solid var(--border)', fontSize: 12 }}>
              <span className="w-2 h-2 rounded-full" style={{ background: 'var(--accent)' }}>
                <span className="block w-2 h-2 rounded-full" style={{ background: 'var(--accent)', animation: 'pulseGlow 2s ease-in-out infinite' }} />
              </span>
              <span style={{ color: 'var(--text-muted)', fontFamily: 'JetBrains Mono, monospace' }}>Available for opportunities</span>
            </div>

            <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-4" style={{ letterSpacing: '-0.02em' }}>
              Pendyala<br />
              <span className="gradient-text">Divya</span>
            </h1>

            <div className="flex items-center gap-2 mb-6">
              <span style={{ color: 'var(--accent)', fontFamily: 'JetBrains Mono, monospace', fontSize: 14 }}>{'>'}</span>
              <span className="text-lg font-semibold" style={{ color: 'var(--text)' }}>Node.js Backend Developer</span>
            </div>

            <p className="text-base leading-relaxed mb-10 max-w-lg" style={{ color: 'var(--text-muted)' }}>
              Building scalable backend systems and production-ready APIs using Node.js, Express.js, PostgreSQL, and MongoDB.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-3 mb-10">
              <a href="/resume.pdf" download
                className="flex items-center gap-2 px-5 py-2.5 rounded-lg font-medium text-sm transition-all"
                style={{ background: 'var(--accent)', color: '#0A0A0F', textDecoration: 'none' }}
                onMouseEnter={e => (e.currentTarget.style.background = 'var(--accent-dim)')}
                onMouseLeave={e => (e.currentTarget.style.background = 'var(--accent)')}>
                <Download size={15} /> Download Resume
              </a>
              <button onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
                className="flex items-center gap-2 px-5 py-2.5 rounded-lg font-medium text-sm transition-all"
                style={{ background: 'var(--surface-2)', border: '1px solid var(--border)', color: 'var(--text)', cursor: 'pointer' }}>
                View Projects <ArrowRight size={15} />
              </button>
              <button onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="flex items-center gap-2 px-5 py-2.5 rounded-lg font-medium text-sm transition-all"
                style={{ background: 'transparent', border: '1px solid var(--border)', color: 'var(--text-muted)', cursor: 'pointer' }}>
                Contact Me
              </button>
            </div>

            {/* Social links */}
            <div className="flex items-center gap-4">
              {[
                { href: 'https://www.linkedin.com/in/divya-pendyala-490157293', icon: Linkedin, label: 'LinkedIn' },
                { href: 'https://github.com/Divvu0717', icon: Github, label: 'GitHub' },
                { href: 'mailto:divyapendyala0717@gmail.com', icon: Mail, label: 'Email' },
              ].map(({ href, icon: Icon, label }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}
                  className="p-2.5 rounded-lg transition-all"
                  style={{ background: 'var(--surface-2)', border: '1px solid var(--border)', color: 'var(--text-muted)', textDecoration: 'none' }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = 'var(--accent)'; (e.currentTarget as HTMLElement).style.borderColor = 'rgba(0,212,170,0.3)' }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = 'var(--text-muted)'; (e.currentTarget as HTMLElement).style.borderColor = 'var(--border)' }}>
                  <Icon size={17} />
                </a>
              ))}
            </div>
          </div>

          {/* Illustration */}
          <div className="hidden lg:flex justify-center">
            <div className="relative">
              {/* Terminal card */}
              <div className="rounded-xl overflow-hidden" style={{ background: 'var(--surface-1)', border: '1px solid var(--border)', width: 340, boxShadow: '0 24px 64px rgba(0,0,0,0.4)' }}>
                <div className="flex items-center gap-2 px-4 py-3" style={{ borderBottom: '1px solid var(--border)', background: 'var(--surface-2)' }}>
                  <span className="w-3 h-3 rounded-full" style={{ background: '#FF5F57' }} />
                  <span className="w-3 h-3 rounded-full" style={{ background: '#FFBD2E' }} />
                  <span className="w-3 h-3 rounded-full" style={{ background: '#28C840' }} />
                  <span className="ml-2 text-xs" style={{ color: 'var(--text-muted)', fontFamily: 'JetBrains Mono, monospace' }}>bash ~/api-server</span>
                </div>
                <div className="p-5 flex flex-col gap-3">
                  <style>{`@keyframes fadeIn{from{opacity:0;transform:translateY(4px)}to{opacity:1;transform:translateY(0)}}`}</style>
                  <TerminalLine delay={0.2}>node server.js</TerminalLine>
                  <TerminalLine delay={0.7}><span style={{ color: 'var(--accent)' }}>✓</span> Express server started</TerminalLine>
                  <TerminalLine delay={1.1}><span style={{ color: 'var(--accent)' }}>✓</span> PostgreSQL connected</TerminalLine>
                  <TerminalLine delay={1.5}><span style={{ color: 'var(--accent)' }}>✓</span> MongoDB connected</TerminalLine>
                  <TerminalLine delay={2.0}><span style={{ color: '#7C6AF5' }}>→</span> Listening on port 3000</TerminalLine>
                  <div className="flex gap-3 items-center" style={{ animation: 'fadeIn 0.4s ease forwards 2.5s', opacity: 0 }}>
                    <span style={{ color: 'var(--accent)', fontFamily: 'JetBrains Mono, monospace', fontSize: 12 }}>$</span>
                    <span className="cursor-blink" style={{ color: 'var(--accent)', fontFamily: 'JetBrains Mono, monospace', fontSize: 12 }}>_</span>
                  </div>
                </div>
              </div>
              {/* Floating badge */}
              <div className="absolute -bottom-4 -right-4 px-3 py-2 rounded-lg"
                style={{ background: 'var(--surface-3)', border: '1px solid rgba(0,212,170,0.25)', fontSize: 11, fontFamily: 'JetBrains Mono, monospace', color: 'var(--accent)' }}>
                40+ APIs Built
              </div>
            </div>
          </div>
        </div>

        {/* Scroll cue */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1" style={{ color: 'var(--text-muted)' }}>
          <span className="text-xs" style={{ fontFamily: 'JetBrains Mono, monospace' }}>scroll</span>
          <ChevronDown size={16} style={{ animation: 'float 2s ease-in-out infinite' }} />
        </div>
      </div>
    </section>
  )
}

function AboutSection() {
  return (
    <section id="about" className="section-pad" style={{ background: 'var(--surface-1)' }}>
      <div className="max-w-6xl mx-auto px-6">
        <SectionLabel text="About Me" />
        <div className="grid lg:grid-cols-2 gap-16 items-start mt-12">
          <div>
            <h2 className="text-3xl font-bold mb-6" style={{ letterSpacing: '-0.02em' }}>
              Backend engineer who cares about <span className="gradient-text">production reliability</span>
            </h2>
            <p className="text-base leading-relaxed mb-6" style={{ color: 'var(--text-muted)' }}>
              Node.js Backend Developer with 9 months of professional experience in designing, developing, and maintaining production-grade backend applications using Node.js and Express.js.
            </p>
            <p className="text-base leading-relaxed mb-8" style={{ color: 'var(--text-muted)' }}>
              Experienced in delivering scalable solutions across government and enterprise domains using MongoDB and PostgreSQL. Skilled in REST API development, authentication and authorization, reporting systems, payment workflows, bulk data processing, and production support.
            </p>
            <div className="grid grid-cols-2 gap-3">
              {[
                ['Location', 'Hyderabad, India'],
                ['Experience', '9 Months'],
                ['Current Role', 'Backend Developer'],
                ['Education', 'B.Tech CSE'],
              ].map(([key, val]) => (
                <div key={key} className="rounded-lg p-3" style={{ background: 'var(--surface-2)', border: '1px solid var(--border)' }}>
                  <div className="text-xs mb-1" style={{ color: 'var(--text-muted)', fontFamily: 'JetBrains Mono, monospace' }}>{key}</div>
                  <div className="text-sm font-medium" style={{ color: 'var(--text)' }}>{val}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Stats */}
          <div>
            <div className="grid grid-cols-2 gap-4">
              {STATS.map(s => <StatCard key={s.label} value={s.value} suffix={s.suffix} label={s.label} />)}
            </div>
            {/* Illustration */}
            <div className="mt-8 flex justify-center">
              <HeroIllustration />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function ExperienceSection() {
  return (
    <section id="experience" className="section-pad">
      <div className="max-w-6xl mx-auto px-6">
        <SectionLabel text="Experience" />
        <div className="mt-12 relative">
          {/* Timeline line */}
          <div className="absolute left-6 top-0 bottom-0 w-px" style={{ background: 'var(--border)' }} />

          <div className="pl-16 relative">
            {/* Dot */}
            <div className="absolute left-4 top-6 w-4 h-4 rounded-full border-2"
              style={{ background: 'var(--accent)', borderColor: 'var(--bg)', boxShadow: '0 0 12px rgba(0,212,170,0.5)' }} />

            <div className="rounded-xl p-8 card-hover" style={{ background: 'var(--surface-1)', border: '1px solid var(--border)' }}>
              <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
                <div>
                  <h3 className="text-xl font-bold mb-1">Backend Developer</h3>
                  <div className="text-base font-semibold" style={{ color: 'var(--accent)' }}>Moironix Soft Solutions</div>
                </div>
                <span className="px-3 py-1 rounded-full text-xs font-medium"
                  style={{ background: 'var(--surface-2)', border: '1px solid var(--border)', color: 'var(--text-muted)', fontFamily: 'JetBrains Mono, monospace', whiteSpace: 'nowrap' }}>
                  Sep 2025 – May 2026
                </span>
              </div>

              <div className="grid md:grid-cols-2 gap-3">
                {[
                  'Production-grade apps using Node.js, Express.js, MongoDB & PostgreSQL',
                  'Scalable REST APIs following MVC architecture patterns',
                  'JWT authentication and role-based authorization flows',
                  'Reusable APIs with validation, filtering, pagination & error handling',
                  'File uploads with Multer; integrated with cloud storage',
                  'Postman testing collections for all API endpoints',
                  'Production deployments with PM2 on Linux servers',
                  'Resolved production bugs and optimized query performance',
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <CheckCircle size={14} className="mt-0.5 flex-shrink-0" style={{ color: 'var(--accent)' }} />
                    <span className="text-sm" style={{ color: 'var(--text-muted)' }}>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <div className="rounded-xl overflow-hidden card-hover" style={{ background: 'var(--surface-1)', border: '1px solid var(--border)' }}>
      {/* Header stripe */}
      <div className="h-1" style={{ background: project.color }} />
      <div className="p-7">
        <div className="flex items-start gap-3 mb-2">
          <span className="text-xs font-medium px-2 py-1 rounded"
            style={{ background: `${project.color}18`, color: project.color, fontFamily: 'JetBrains Mono, monospace' }}>
            {String(index + 1).padStart(2, '0')}
          </span>
        </div>
        <h3 className="text-lg font-bold mb-1" style={{ letterSpacing: '-0.01em' }}>{project.title}</h3>
        <p className="text-sm mb-5" style={{ color: 'var(--text-muted)' }}>{project.subtitle}</p>

        <ul className="flex flex-col gap-2 mb-6">
          {project.highlights.map((h, i) => (
            <li key={i} className="flex items-start gap-2.5 text-sm" style={{ color: 'var(--text-muted)' }}>
              <span className="flex-shrink-0 mt-1.5 w-1 h-1 rounded-full" style={{ background: project.color }} />
              {h}
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap gap-2">
          {project.tags.map(tag => (
            <span key={tag} className="skill-badge">{tag}</span>
          ))}
        </div>
      </div>
    </div>
  )
}

function ProjectsSection() {
  return (
    <section id="projects" className="section-pad" style={{ background: 'var(--surface-1)' }}>
      <div className="max-w-6xl mx-auto px-6">
        <SectionLabel text="Featured Projects" />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
          {PROJECTS.map((p, i) => <ProjectCard key={p.title} project={p} index={i} />)}
        </div>
      </div>
    </section>
  )
}

function SkillsSection() {
  return (
    <section id="skills" className="section-pad">
      <div className="max-w-6xl mx-auto px-6">
        <SectionLabel text="Technical Skills" />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
          {SKILLS.map(({ category, icon: Icon, items }) => (
            <div key={category} className="rounded-xl p-6 card-hover" style={{ background: 'var(--surface-1)', border: '1px solid var(--border)' }}>
              <div className="flex items-center gap-3 mb-5">
                <div className="p-2 rounded-lg" style={{ background: 'var(--accent-glow)' }}>
                  <Icon size={16} style={{ color: 'var(--accent)' }} />
                </div>
                <h3 className="font-semibold text-sm">{category}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {items.map(item => <span key={item} className="skill-badge">{item}</span>)}
              </div>
            </div>
          ))}
        </div>

        {/* Strengths */}
        <div className="mt-16">
          <h3 className="text-xl font-bold mb-8" style={{ color: 'var(--text)' }}>Professional Strengths</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {STRENGTHS.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="rounded-xl p-5 card-hover" style={{ background: 'var(--surface-1)', border: '1px solid var(--border)' }}>
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2 rounded-lg" style={{ background: 'var(--surface-3)' }}>
                    <Icon size={15} style={{ color: 'var(--accent)' }} />
                  </div>
                  <h4 className="font-semibold text-sm">{title}</h4>
                </div>
                <p className="text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Education */}
        <div className="mt-16 rounded-xl p-8" style={{ background: 'var(--surface-1)', border: '1px solid var(--border)' }}>
          <SectionLabel text="Education" small />
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <div>
              <h3 className="text-lg font-bold mb-1">B.Tech in Computer Science and Engineering</h3>
              <p className="text-sm" style={{ color: 'var(--text-muted)' }}>Balaji Institute of Technology and Science</p>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold" style={{ color: 'var(--accent)', fontFamily: 'JetBrains Mono, monospace' }}>8.17</div>
              <div className="text-xs" style={{ color: 'var(--text-muted)' }}>CGPA</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function ContactSection() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('sending')
    // Simulate send
    await new Promise(r => setTimeout(r, 1200))
    setStatus('sent')
    setForm({ name: '', email: '', message: '' })
    setTimeout(() => setStatus('idle'), 4000)
  }

  return (
    <section id="contact" className="section-pad" style={{ background: 'var(--surface-1)' }}>
      <div className="max-w-6xl mx-auto px-6">
        <SectionLabel text="Get In Touch" />
        <div className="grid lg:grid-cols-2 gap-16 mt-12">
          {/* Info */}
          <div>
            <h2 className="text-3xl font-bold mb-4" style={{ letterSpacing: '-0.02em' }}>
              Open to <span className="gradient-text">new opportunities</span>
            </h2>
            <p className="text-base leading-relaxed mb-8" style={{ color: 'var(--text-muted)' }}>
              Looking for junior to mid-level backend roles. Feel free to reach out — I respond within 24 hours.
            </p>

            <div className="flex flex-col gap-4">
              {[
                { icon: Mail, label: 'Email', value: 'divyapendyala0717@gmail.com', href: 'mailto:divyapendyala0717@gmail.com' },
                { icon: Phone, label: 'Phone', value: '+91 XXXXXXXXXX', href: 'tel:+91XXXXXXXXXX' },
                { icon: Linkedin, label: 'LinkedIn', value: 'divya-pendyala-490157293', href: 'https://www.linkedin.com/in/divya-pendyala-490157293' },
                { icon: Github, label: 'GitHub', value: 'Divvu0717', href: 'https://github.com/Divvu0717' },
              ].map(({ icon: Icon, label, value, href }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 rounded-xl transition-all"
                  style={{ background: 'var(--surface-2)', border: '1px solid var(--border)', textDecoration: 'none', color: 'inherit' }}
                  onMouseEnter={e => (e.currentTarget as HTMLElement).style.borderColor = 'rgba(0,212,170,0.3)'}
                  onMouseLeave={e => (e.currentTarget as HTMLElement).style.borderColor = 'var(--border)'}>
                  <div className="p-2 rounded-lg" style={{ background: 'var(--accent-glow)' }}>
                    <Icon size={16} style={{ color: 'var(--accent)' }} />
                  </div>
                  <div>
                    <div className="text-xs" style={{ color: 'var(--text-muted)' }}>{label}</div>
                    <div className="text-sm font-medium">{value}</div>
                  </div>
                  <ExternalLink size={13} className="ml-auto" style={{ color: 'var(--text-muted)' }} />
                </a>
              ))}
            </div>
          </div>

          {/* Form */}
          <div className="rounded-xl p-8" style={{ background: 'var(--surface-2)', border: '1px solid var(--border)' }}>
            <h3 className="text-lg font-bold mb-6">Send a message</h3>
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div>
                <label className="block text-xs mb-2" style={{ color: 'var(--text-muted)' }}>Name</label>
                <input required className="form-input" placeholder="Your name"
                  value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
              </div>
              <div>
                <label className="block text-xs mb-2" style={{ color: 'var(--text-muted)' }}>Email</label>
                <input required type="email" className="form-input" placeholder="your@email.com"
                  value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
              </div>
              <div>
                <label className="block text-xs mb-2" style={{ color: 'var(--text-muted)' }}>Message</label>
                <textarea required rows={5} className="form-input" style={{ resize: 'vertical' }} placeholder="Tell me about the role or project..."
                  value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} />
              </div>
              <button type="submit" disabled={status === 'sending' || status === 'sent'}
                className="w-full py-3 rounded-lg font-semibold text-sm transition-all"
                style={{
                  background: status === 'sent' ? '#28C840' : 'var(--accent)',
                  color: '#0A0A0F',
                  border: 'none',
                  cursor: status === 'sending' ? 'wait' : 'pointer',
                  opacity: status === 'sending' ? 0.8 : 1,
                }}>
                {status === 'idle' && 'Send Message'}
                {status === 'sending' && 'Sending...'}
                {status === 'sent' && '✓ Message Sent!'}
                {status === 'error' && 'Error – Try Again'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

function SectionLabel({ text, small = false }: { text: string; small?: boolean }) {
  return (
    <div className="flex items-center gap-3">
      <span style={{ color: 'var(--accent)', fontFamily: 'JetBrains Mono, monospace', fontSize: small ? 11 : 12, fontWeight: 600 }}>
        {'{'}
      </span>
      <span style={{ color: 'var(--text-muted)', fontFamily: 'JetBrains Mono, monospace', fontSize: small ? 11 : 12, fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.1em' }}>
        {text}
      </span>
      <span style={{ color: 'var(--accent)', fontFamily: 'JetBrains Mono, monospace', fontSize: small ? 11 : 12, fontWeight: 600 }}>
        {'}'}
      </span>
      <div className="flex-1 h-px" style={{ background: 'var(--border)' }} />
    </div>
  )
}

function Footer() {
  return (
    <footer className="py-10" style={{ borderTop: '1px solid var(--border)' }}>
      <div className="max-w-6xl mx-auto px-6 flex flex-wrap items-center justify-between gap-4">
        <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 13, color: 'var(--text-muted)' }}>
          pd<span style={{ color: 'var(--accent)' }}>.dev</span>
        </span>
        <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
          Designed and developed by <span style={{ color: 'var(--text)' }}>Pendyala Divya</span>
        </p>
        <div className="flex items-center gap-4">
          {[
            { href: 'https://www.linkedin.com/in/divya-pendyala-490157293', icon: Linkedin },
            { href: 'https://github.com/Divvu0717', icon: Github },
            { href: 'mailto:divyapendyala0717@gmail.com', icon: Mail },
          ].map(({ href, icon: Icon }) => (
            <a key={href} href={href} target="_blank" rel="noopener noreferrer"
              style={{ color: 'var(--text-muted)', textDecoration: 'none' }}
              onMouseEnter={e => (e.currentTarget as HTMLElement).style.color = 'var(--accent)'}
              onMouseLeave={e => (e.currentTarget as HTMLElement).style.color = 'var(--text-muted)'}>
              <Icon size={16} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}

// ─── Main Page ────────────────────────────────────────────────────────────────
export default function Home() {
  const [theme, setTheme] = useState('dark')

  useEffect(() => {
    const saved = localStorage.getItem('theme') || 'dark'
    setTheme(saved)
    document.documentElement.classList.toggle('light', saved === 'light')
  }, [])

  const handleThemeChange = (t: string) => {
    setTheme(t)
    localStorage.setItem('theme', t)
    document.documentElement.classList.toggle('light', t === 'light')
  }

  return (
    <>
      <Head>
        <title>Pendyala Divya – Node.js Backend Developer</title>
        <meta name="description" content="Node.js Backend Developer with 9 months experience. Skilled in Express.js, PostgreSQL, MongoDB, REST APIs, and JWT auth. Available for junior/mid backend roles." />
        <meta name="keywords" content="Node.js, Backend Developer, Express.js, PostgreSQL, MongoDB, REST API, JavaScript, JWT, Hyderabad" />
        <meta name="author" content="Pendyala Divya" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta property="og:title" content="Pendyala Divya – Node.js Backend Developer" />
        <meta property="og:description" content="Building scalable backend systems and production-ready APIs." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://divya-pendyala.vercel.app" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Pendyala Divya – Node.js Backend Developer" />
        <link rel="canonical" href="https://divya-pendyala.vercel.app" />
        <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>⚡</text></svg>" />
      </Head>

      <Navbar theme={theme} setTheme={handleThemeChange} />
      <main>
        <HeroSection />
        <AboutSection />
        <ExperienceSection />
        <ProjectsSection />
        <SkillsSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  )
}
