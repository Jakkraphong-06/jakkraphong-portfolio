import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowDown, ArrowDownRight, ArrowRight, ArrowUpRight, Check, ChevronDown,
  Code2, Copy, ExternalLink, Github, GraduationCap, Heart, Layers3, Mail,
  Menu, Moon, Send, Sparkles, Sun, Terminal, X,
} from 'lucide-react'
import { profile, projects, skillGroups } from './data'

const sectionIds = ['home', 'about', 'skills', 'projects', 'contact']
const navText = {
  th: { home: 'หน้าแรก', about: 'เกี่ยวกับ', skills: 'ทักษะ', projects: 'โปรเจกต์', contact: 'ติดต่อ', available: 'พร้อมรับโอกาสใหม่' },
  en: { home: 'Home', about: 'About', skills: 'Skills', projects: 'Projects', contact: 'Contact', available: 'Open to opportunities' },
}

function useCopyToast() {
  const [toast, setToast] = useState('')

  // Keep the temporary feedback timer in one place so all copy buttons behave consistently.
  const copy = async (value, label = 'คัดลอกแล้ว') => {
    try {
      await navigator.clipboard.writeText(value)
      setToast(label)
    } catch {
      setToast('คัดลอกไม่สำเร็จ — กรุณาคัดลอกด้วยตนเอง')
    }
    window.setTimeout(() => setToast(''), 2600)
  }
  return { toast, copy }
}

function Navbar({ active, warm, setWarm, language, setLanguage }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const labels = navText[language]
  const links = sectionIds.map((id) => ({ id, label: labels[id] }))

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-4 pt-4 sm:px-6">
      <nav className="glass-nav mx-auto flex max-w-6xl items-center justify-between rounded-2xl border px-4 py-3 sm:px-5">
        <a href="#home" className="flex items-center gap-2.5" aria-label="Go to home">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-lime text-ink"><Code2 size={17} /></span>
          <span className="font-mono text-sm font-medium tracking-tight">jakkraphong<span className="text-lime">.dev</span></span>
        </a>
        <div className="hidden items-center gap-1 md:flex">
          {links.map(({ id, label }) => (
            <a key={id} href={`#${id}`} className={`relative rounded-lg px-3 py-2 text-xs transition-colors ${active === id ? 'text-lime' : 'muted hover:text-[var(--text)]'}`}>
              {label}
              {active === id && <motion.span layoutId="nav-indicator" className="absolute inset-x-3 -bottom-0.5 h-px bg-lime" />}
            </a>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <button onClick={() => setLanguage(language === 'th' ? 'en' : 'th')} className="tag rounded-lg px-2.5 py-2 font-mono text-[10px] text-[var(--soft)] transition hover:text-lime" aria-label="Switch language">
            {language === 'th' ? 'TH / EN' : 'EN / TH'}
          </button>
          <button onClick={() => setWarm(!warm)} className="tag grid h-9 w-9 place-items-center rounded-lg text-[var(--soft)] transition hover:text-lime" aria-label="Toggle warm light theme">
            {warm ? <Moon size={16} /> : <Sun size={16} />}
          </button>
          <button onClick={() => setMenuOpen(!menuOpen)} className="tag grid h-9 w-9 place-items-center rounded-lg md:hidden" aria-label="Toggle navigation">
            {menuOpen ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </nav>
      <AnimatePresence>
        {menuOpen && (
          <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="glass-nav mx-auto mt-2 max-w-6xl rounded-2xl border p-2 md:hidden">
            {links.map(({ id, label }) => <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)} className={`block rounded-xl px-4 py-3 text-sm ${active === id ? 'text-lime' : 'soft'}`}>{label}</a>)}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

function SectionLabel({ index, children, id }) {
  return <div id={id} className="mb-5 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[.18em] text-lime"><span className="text-muted">{index}</span><span className="h-px w-8 bg-lime/40" />{children}</div>
}

function HeroSection({ language, copy }) {
  const [typed, setTyped] = useState('')
  const [run, setRun] = useState(false)
  const phrases = ['thoughtful web experiences.', 'full-stack applications.', 'useful things for people.']
  const [phraseIndex, setPhraseIndex] = useState(0)

  // Type and erase each specialty phrase without restarting the effect on every keystroke.
  useEffect(() => {
    const phrase = phrases[phraseIndex]
    let position = 0
    let deleting = false
    let timer
    const tick = () => {
      position += deleting ? -1 : 1
      setTyped(phrase.slice(0, position))
      if (!deleting && position === phrase.length) {
        deleting = true
        timer = window.setTimeout(tick, 1500)
      } else if (deleting && position === 0) {
        setPhraseIndex((current) => (current + 1) % phrases.length)
      } else {
        timer = window.setTimeout(tick, deleting ? 35 : 72)
      }
    }
    timer = window.setTimeout(tick, 350)
    return () => window.clearTimeout(timer)
  }, [phraseIndex])

  const intro = language === 'th'
    ? 'สวัสดีครับ ผมชื่อจักรพงศ์ — นักพัฒนาที่เชื่อว่าเทคโนโลยีที่ดีควรทำให้ชีวิตง่ายขึ้น'
    : "Hi, I'm Jakkraphong — a developer who believes good technology should make life a little easier."

  return (
    <section id="home" className="relative flex min-h-[760px] scroll-mt-24 items-center overflow-hidden px-5 pb-20 pt-32 sm:px-8 lg:min-h-[850px]">
      <div className="grid-pattern pointer-events-none absolute inset-0 opacity-60" />
      <div className="pointer-events-none absolute -right-36 top-36 h-80 w-80 rounded-full bg-lime/5 blur-3xl" />
      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-14 lg:grid-cols-[1.1fr_.9fr]">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7 }}>
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-lime/20 bg-lime/[.06] px-3 py-2 font-mono text-[10px] tracking-wide text-lime">
            <span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-lime opacity-60" /><span className="relative inline-flex h-2 w-2 rounded-full bg-lime" /></span>
            {navText[language].available}
          </div>
          <p className="mb-3 text-sm muted">{intro}</p>
          <h1 className="max-w-3xl text-4xl font-semibold leading-[1.12] tracking-[-.045em] sm:text-6xl lg:text-[4.35rem]">
            Building with <span className="text-lime">curiosity</span>,<br />
            shipping with <span className="font-serif italic font-normal text-[var(--soft)]">care.</span>
          </h1>
          <div className="mt-7 flex min-h-8 items-center font-mono text-sm text-[var(--soft)] sm:text-base">
            <span className="mr-2 text-lime">&gt;</span>{typed}<span className="ml-0.5 h-5 w-px animate-pulse bg-lime" />
          </div>
          <p className="mt-5 max-w-xl text-sm leading-7 muted sm:text-base">{profile.bio}</p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href="#projects" className="group inline-flex items-center gap-2 rounded-xl bg-lime px-5 py-3 text-sm font-semibold text-ink transition hover:-translate-y-0.5 hover:shadow-[0_8px_30px_rgba(196,240,107,.2)]">
              Explore projects <ArrowDownRight size={16} className="transition group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>
            <button onClick={() => copy(profile.email, 'อีเมลถูกคัดลอกแล้ว')} className="tag inline-flex items-center gap-2 rounded-xl px-4 py-3 text-sm soft transition hover:text-lime">
              <Copy size={15} /> Copy email
            </button>
          </div>
          <div className="mt-11 flex items-center gap-4 text-xs muted">
            <span className="flex -space-x-2">
              {['JS', 'TS', 'Py'].map((item) => <span key={item} className="grid h-8 w-8 place-items-center rounded-full border-2 border-[var(--page)] bg-[var(--panel-solid)] font-mono text-[9px] text-lime">{item}</span>)}
            </span>
            <span>Building across the stack, one good idea at a time.</span>
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20, rotate: 1 }} animate={{ opacity: 1, y: 0, rotate: 0 }} transition={{ delay: .18, duration: .7 }} className="relative mx-auto w-full max-w-[500px]">
          <div className="absolute -inset-4 rounded-[30px] bg-gradient-to-br from-lime/10 via-transparent to-violet-500/10 blur-xl" />
          <div className="panel relative overflow-hidden rounded-2xl shadow-2xl">
            <div className="flex items-center justify-between border-b hairline px-5 py-4">
              <div className="flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-full bg-[#ff6b63]" /><span className="h-2.5 w-2.5 rounded-full bg-[#e6bd4f]" /><span className="h-2.5 w-2.5 rounded-full bg-[#71c969]" /><span className="ml-3 font-mono text-[10px] muted">developer.ts</span></div>
              <Terminal size={15} className="muted" />
            </div>
            <div className="overflow-x-auto px-5 py-6 font-mono text-[11px] leading-7 sm:px-7 sm:text-xs">
              <div><span className="code-syntax">const</span> developer = {'{'}</div>
              <div className="pl-5">name: <span className="code-string">"{profile.shortName}"</span>,</div>
              <div className="pl-5">role: <span className="code-string">"Full-Stack Developer"</span>,</div>
              <div className="pl-5">focus: [<span className="code-string">"Web"</span>, <span className="code-string">"Software"</span>],</div>
              <div className="pl-5">motto: <span className="code-string">"{profile.motto}"</span>,</div>
              <div className="pl-5">status: <span className="code-key">"always_learning"</span></div>
              <div>{'}'};</div>
              <div className="mt-3 code-comment">// small steps, thoughtful outcomes ✨</div>
            </div>
            <div className="border-t hairline px-5 py-4">
              <button onClick={() => setRun(!run)} className="flex w-full items-center justify-between rounded-lg bg-lime/10 px-4 py-3 text-left font-mono text-xs text-lime transition hover:bg-lime/15">
                <span className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-lime" /> {run ? 'Run complete' : 'Run code'}</span><ArrowRight size={14} />
              </button>
              <AnimatePresence>
                {run && <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden">
                  <div className="mt-4 rounded-lg border border-lime/20 bg-lime/[.04] p-4">
                    <div className="mb-2 flex items-center gap-2 text-[10px] font-mono text-lime"><Sparkles size={12} /> OUTPUT</div>
                    <p className="text-sm font-medium">{profile.name}</p>
                    <p className="mt-1 text-xs muted">{profile.role}</p>
                    <p className="mt-3 text-xs leading-6 text-[var(--soft)]">“{profile.motto}”</p>
                  </div>
                </motion.div>}
              </AnimatePresence>
            </div>
          </div>
          <div className="panel absolute -bottom-5 -left-4 hidden items-center gap-3 rounded-xl px-4 py-3 shadow-xl sm:flex">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-lime/10 text-lime"><Heart size={15} /></span>
            <div><p className="text-[11px] font-medium">Made with care</p><p className="mt-0.5 font-mono text-[9px] muted">and a lot of coffee</p></div>
          </div>
        </motion.div>
      </div>
      <a href="#about" className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 items-center gap-2 font-mono text-[9px] uppercase tracking-[.2em] muted transition hover:text-lime sm:flex"><ArrowDown size={13} /> Scroll to explore</a>
    </section>
  )
}

function AboutBento() {
  const [pointer, setPointer] = useState({ x: 50, y: 50 })
  const progress = (profile.year / 4) * 100
  const cards = {
    initial: { opacity: 0, y: 22 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: .2 },
    transition: { duration: .5 },
  }
  return (
    <section id="about" className="scroll-mt-28 px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionLabel index="01">A little about me</SectionLabel>
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <h2 className="max-w-xl text-3xl font-semibold tracking-[-.04em] sm:text-5xl">A curious mind, <span className="font-serif italic font-normal text-[var(--soft)]">grounded in purpose.</span></h2>
          <p className="max-w-xs text-sm leading-6 muted">The best work happens when thoughtful people build useful things together.</p>
        </div>
        <div className="grid auto-rows-fr gap-4 md:grid-cols-6">
          <motion.article {...cards} whileHover={{ y: -5 }} className="panel rounded-2xl p-6 md:col-span-3 md:p-8">
            <div className="mb-8 flex items-center justify-between"><span className="grid h-10 w-10 place-items-center rounded-xl bg-lime/10 text-lime"><Sparkles size={18} /></span><span className="font-mono text-[10px] muted">01 / INTRO</span></div>
            <h3 className="mb-3 text-xl font-semibold">Hello, I’m Jakkraphong.</h3>
            <p className="max-w-xl text-sm leading-7 soft">{profile.bio}</p>
            <div className="mt-6 flex flex-wrap gap-2">{['Curious by nature', 'Team-minded', 'Always learning'].map((x) => <span key={x} className="tag rounded-full px-3 py-1.5 text-[10px] muted">{x}</span>)}</div>
          </motion.article>
          <motion.article {...cards} transition={{ ...cards.transition, delay: .08 }} whileHover={{ y: -5 }} className="panel rounded-2xl p-6 md:col-span-3 md:p-8">
            <div className="mb-8 flex items-center justify-between"><span className="grid h-10 w-10 place-items-center rounded-xl bg-violet-400/10 text-violet-300"><GraduationCap size={19} /></span><span className="font-mono text-[10px] muted">02 / EDUCATION</span></div>
            <p className="text-xs muted">{profile.university}</p>
            <h3 className="mt-1 text-lg font-semibold leading-7">{profile.education}</h3>
            <p className="mt-2 text-xs muted">{profile.studyPeriod}</p>
            <div className="mt-6 flex items-end justify-between"><span className="font-mono text-xs text-lime">YEAR {profile.year} <span className="muted">/ 4</span></span><span className="text-xs soft">GPA <strong className="ml-1 text-[var(--text)]">{profile.gpa}</strong><span className="muted"> / 4.00</span></span></div>
            <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/10"><motion.div initial={{ width: 0 }} whileInView={{ width: `${progress}%` }} viewport={{ once: true }} transition={{ duration: 1.1, delay: .2 }} className="h-full rounded-full bg-gradient-to-r from-lime/60 to-lime" /></div>
          </motion.article>
          <motion.article {...cards} transition={{ ...cards.transition, delay: .16 }} whileHover={{ y: -5 }} onMouseMove={(event) => {
            const rect = event.currentTarget.getBoundingClientRect()
            setPointer({ x: ((event.clientX - rect.left) / rect.width) * 100, y: ((event.clientY - rect.top) / rect.height) * 100 })
          }} className="motto-gradient relative overflow-hidden rounded-2xl border hairline p-6 md:col-span-6 md:p-8" style={{ backgroundPosition: `${pointer.x}% ${pointer.y}%` }}>
            <div className="relative z-10 flex h-full flex-col justify-between gap-8 sm:flex-row sm:items-end">
              <div><div className="mb-6 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[.18em] text-lime"><span className="h-px w-6 bg-lime/60" />Words I live by</div><blockquote className="max-w-3xl text-2xl font-medium leading-relaxed tracking-tight sm:text-4xl">“{profile.motto}”</blockquote></div>
              <span className="font-mono text-[10px] muted">A gentle reminder, every day.</span>
            </div>
            <span className="pointer-events-none absolute -right-8 -top-20 select-none font-serif text-[220px] leading-none text-lime/[.035]">“</span>
          </motion.article>
        </div>
      </div>
    </section>
  )
}

function SkillMatrix({ selectedSkill, setSelectedSkill }) {
  const [category, setCategory] = useState('All')
  const categories = ['All', ...skillGroups.map((group) => group.name)]
  const visibleGroups = category === 'All' ? skillGroups : skillGroups.filter((group) => group.name === category)
  return (
    <section id="skills" className="scroll-mt-28 px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionLabel index="02">Tools of the trade</SectionLabel>
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <h2 className="text-3xl font-semibold tracking-[-.04em] sm:text-5xl">A stack that <span className="font-serif italic font-normal text-[var(--soft)]">keeps growing.</span></h2>
          <p className="max-w-sm text-sm leading-6 muted">Pick a technology to see where it shows up. I enjoy learning the right tool for the problem.</p>
        </div>
        <div className="mt-9 flex gap-2 overflow-x-auto pb-2 no-scrollbar">
          {categories.map((item) => <button key={item} onClick={() => setCategory(item)} className={`shrink-0 rounded-full border px-4 py-2 text-xs transition ${category === item ? 'border-lime bg-lime text-ink' : 'hairline soft hover:border-lime/50 hover:text-lime'}`}>{item}</button>)}
        </div>
        <div className="panel mt-4 rounded-2xl p-5 sm:p-8">
          <AnimatePresence mode="wait">
            <motion.div key={category} initial={{ opacity: 0, y: 7 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -7 }} transition={{ duration: .18 }} className="space-y-7">
              {visibleGroups.map((group) => (
                <div key={group.name} className="grid gap-3 sm:grid-cols-[150px_1fr] sm:gap-6">
                  <div className="pt-1 font-mono text-[10px] uppercase tracking-[.12em] muted">{group.label}</div>
                  <div className="flex flex-wrap gap-2">
                    {group.skills.map((skill) => <button key={skill} onClick={() => setSelectedSkill(selectedSkill === skill ? null : skill)} aria-pressed={selectedSkill === skill} className={`rounded-lg border px-3 py-2 text-xs transition hover:-translate-y-0.5 ${selectedSkill === skill ? 'skill-active' : 'hairline soft hover:border-lime/40 hover:text-[var(--text)]'}`}>{skill}</button>)}
                  </div>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
        <p className="mt-3 text-right text-[10px] muted">{selectedSkill ? <>Highlighting projects using <span className="text-lime">{selectedSkill}</span> · <button className="underline underline-offset-2" onClick={() => setSelectedSkill(null)}>clear</button></> : 'Select a skill to cross-highlight matching projects ↓'}</p>
      </div>
    </section>
  )
}

const projectFilters = ['All', 'Full-stack', 'Education', 'Productivity', 'Business']
const projectKinds = ['Full-stack', 'Education', 'Productivity', 'Business']

function skillMatchesProject(skill, project) {
  const aliases = { 'Prisma ORM': ['prisma'], 'MySQL': ['mysql', 'mysql/mariadb'], 'MariaDB': ['mariadb', 'mysql/mariadb'], 'CSS': ['css', 'tailwind css'], 'HTML': ['html'] }
  const candidates = aliases[skill] || [skill]
  return project.tech.some((tech) => candidates.some((candidate) => tech.toLowerCase().includes(candidate.toLowerCase())))
}

function ProjectShowcase({ selectedSkill, setModalProject }) {
  const [filter, setFilter] = useState('All')
  const displayedProjects = useMemo(() => projects.filter((_, index) => filter === 'All' || projectKinds[index] === filter), [filter])
  return (
    <section id="projects" className="scroll-mt-28 px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionLabel index="03">Selected work</SectionLabel>
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <h2 className="text-3xl font-semibold tracking-[-.04em] sm:text-5xl">Made to solve <span className="font-serif italic font-normal text-[var(--soft)]">real things.</span></h2>
          <p className="max-w-xs text-sm leading-6 muted">A few projects where ideas turned into something people can use.</p>
        </div>
        <div className="mt-9 flex flex-wrap gap-2">
          {projectFilters.map((item) => <button key={item} onClick={() => setFilter(item)} className={`rounded-full border px-4 py-2 text-xs transition ${filter === item ? 'border-lime bg-lime text-ink' : 'hairline soft hover:border-lime/50 hover:text-lime'}`}>{item}</button>)}
        </div>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {displayedProjects.map((project) => {
              const highlighted = selectedSkill && skillMatchesProject(selectedSkill, project)
              const dimmed = selectedSkill && !highlighted
              return (
                <motion.button layout key={project.name} initial={{ opacity: 0, y: 16 }} animate={{ opacity: dimmed ? .48 : 1, y: 0, scale: dimmed ? .985 : 1 }} exit={{ opacity: 0, scale: .97 }} transition={{ duration: .25 }} onClick={() => setModalProject(project)} className={`project-card panel group relative overflow-hidden rounded-2xl p-5 text-left sm:p-7 ${highlighted ? 'is-highlighted' : ''}`}>
                  <div className={`absolute inset-0 opacity-70 ${project.tone === 'mint' ? 'tone-mint' : project.tone === 'violet' ? 'tone-violet' : project.tone === 'orange' ? 'tone-orange' : 'tone-blue'}`} />
                  <div className="relative">
                    <div className="mb-8 flex items-start justify-between"><span className="font-mono text-[10px] muted">{project.number} / {project.category}</span><span className="grid h-10 w-10 place-items-center rounded-xl border hairline text-lg text-lime transition group-hover:-translate-y-1 group-hover:translate-x-1">{project.icon}</span></div>
                    <h3 className="text-2xl font-semibold tracking-tight">{project.name}</h3>
                    <p className="mt-3 min-h-[48px] max-w-lg text-sm leading-6 soft">{project.description}</p>
                    <div className="mt-6 flex flex-wrap gap-1.5">{project.tech.slice(0, 5).map((tech) => <span key={tech} className={`rounded-md border px-2 py-1 font-mono text-[9px] ${selectedSkill && skillMatchesProject(selectedSkill, project) && tech.toLowerCase().includes(selectedSkill.toLowerCase()) ? 'border-lime/50 text-lime' : 'hairline muted'}`}>{tech}</span>)}{project.tech.length > 5 && <span className="px-1 py-1 font-mono text-[9px] muted">+{project.tech.length - 5}</span>}</div>
                    <div className="mt-7 flex items-center justify-between border-t hairline pt-4 text-xs muted"><span>View project details</span><ArrowUpRight size={15} className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-lime" /></div>
                  </div>
                </motion.button>
              )
            })}
          </AnimatePresence>
        </div>
        <div className="mt-8 flex items-center justify-between border-t hairline pt-5 text-xs muted"><span>More experiments are always in progress.</span><a href={profile.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 transition hover:text-lime">More on GitHub <ExternalLink size={13} /></a></div>
      </div>
    </section>
  )
}

function ProjectModal({ project, onClose }) {
  useEffect(() => {
    const onKeyDown = (event) => { if (event.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKeyDown)
    document.body.style.overflow = 'hidden'
    return () => { window.removeEventListener('keydown', onKeyDown); document.body.style.overflow = '' }
  }, [onClose])

  return (
    <motion.div className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 p-0 backdrop-blur-sm sm:items-center sm:p-5" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={(event) => { if (event.target === event.currentTarget) onClose() }}>
      <motion.article initial={{ opacity: 0, y: 35, scale: .97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 20, scale: .98 }} transition={{ type: 'spring', damping: 26, stiffness: 280 }} className="panel-solid max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-t-3xl p-6 sm:rounded-3xl sm:p-9">
        <div className="mb-7 flex items-start justify-between"><div><p className="font-mono text-[10px] uppercase tracking-[.18em] text-lime">{project.number} / {project.category}</p><h2 className="mt-3 text-3xl font-semibold tracking-tight">{project.name}</h2></div><button onClick={onClose} className="tag grid h-9 w-9 place-items-center rounded-lg transition hover:text-lime" aria-label="Close project details"><X size={17} /></button></div>
        <p className="text-sm leading-7 soft">{project.description}</p>
        <div className="mt-7 rounded-xl border hairline p-5"><h3 className="mb-2 flex items-center gap-2 text-xs font-semibold"><Layers3 size={14} className="text-lime" /> The challenge</h3><p className="text-sm leading-7 muted">{project.problem}</p></div>
        <div className="mt-7"><h3 className="mb-4 text-xs font-semibold">What it does</h3><ul className="space-y-3">{project.features.map((feature) => <li key={feature} className="flex gap-3 text-sm leading-6 soft"><span className="mt-1 grid h-4 w-4 shrink-0 place-items-center rounded-full bg-lime/10 text-lime"><Check size={10} /></span>{feature}</li>)}</ul></div>
        <div className="mt-7"><h3 className="mb-3 text-xs font-semibold">Built with</h3><div className="flex flex-wrap gap-2">{project.tech.map((tech) => <span key={tech} className="tag rounded-lg px-3 py-2 font-mono text-[10px] soft">{tech}</span>)}</div></div>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href={project.repo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-lg border hairline px-4 py-2.5 text-xs soft transition hover:border-lime/40 hover:text-lime"><Github size={14} /> View source <ExternalLink size={12} /></a>
          {project.demo && <a href={project.demo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-lg bg-lime px-4 py-2.5 text-xs font-semibold text-ink transition hover:shadow-[0_8px_24px_rgba(196,240,107,.18)]">Try live demo <ArrowUpRight size={14} /></a>}
        </div>
      </motion.article>
    </motion.div>
  )
}

function ContactFooter({ copy }) {
  const [sent, setSent] = useState(false)
  const submit = (event) => {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const subject = encodeURIComponent(`Portfolio hello from ${formData.get('name')}`)
    const body = encodeURIComponent(`${formData.get('message')}\n\nReply to: ${formData.get('email')}`)
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
    setSent(true)
  }
  return (
    <section id="contact" className="scroll-mt-28 px-5 pb-10 pt-20 sm:px-8 sm:pb-12 sm:pt-28">
      <div className="mx-auto max-w-6xl">
        <SectionLabel index="04">Let’s make something meaningful</SectionLabel>
        <div className="grid gap-10 lg:grid-cols-[1fr_.8fr]">
          <div>
            <h2 className="max-w-2xl text-4xl font-semibold leading-tight tracking-[-.045em] sm:text-6xl">Have a good idea?<br /><span className="font-serif italic font-normal text-lime">Let’s talk.</span></h2>
            <p className="mt-5 max-w-md text-sm leading-7 muted">Whether it’s a project, an opportunity, or just a friendly hello — my inbox is open.</p>
            <div className="mt-8 space-y-3">
              <ContactCopy icon={<Mail size={16} />} label="EMAIL" value={profile.email} onCopy={() => copy(profile.email, 'อีเมลถูกคัดลอกแล้ว')} />
              <ContactCopy icon={<span className="text-sm">☎</span>} label="PHONE" value={profile.phone} onCopy={() => copy(profile.phone, 'เบอร์โทรถูกคัดลอกแล้ว')} />
              <a href={profile.github} target="_blank" rel="noreferrer" className="panel group flex items-center justify-between rounded-xl p-4 transition hover:border-lime/30"><span className="flex items-center gap-3"><span className="grid h-9 w-9 place-items-center rounded-lg bg-white/5"><Github size={17} /></span><span><span className="block font-mono text-[9px] tracking-[.12em] muted">GITHUB</span><span className="mt-1 block text-xs soft">github.com/Jakkraphong-06</span></span></span><ArrowUpRight size={15} className="muted transition group-hover:text-lime" /></a>
            </div>
          </div>
          <form onSubmit={submit} className="panel rounded-2xl p-5 sm:p-7">
            <div className="mb-6 flex items-center justify-between"><div><h3 className="text-sm font-semibold">Drop a little note</h3><p className="mt-1 text-xs muted">This opens your email app — no data is stored.</p></div><Send size={17} className="text-lime" /></div>
            <label className="mb-4 block text-xs muted">Your name<input required name="name" placeholder="How should I call you?" className="mt-2 w-full rounded-lg border hairline bg-transparent px-3 py-3 text-sm text-[var(--text)] outline-none placeholder:text-muted focus:border-lime/50" /></label>
            <label className="mb-4 block text-xs muted">Your email<input required type="email" name="email" placeholder="you@example.com" className="mt-2 w-full rounded-lg border hairline bg-transparent px-3 py-3 text-sm text-[var(--text)] outline-none placeholder:text-muted focus:border-lime/50" /></label>
            <label className="mb-5 block text-xs muted">A little message<textarea required name="message" rows="3" placeholder="What’s on your mind?" className="mt-2 w-full resize-y rounded-lg border hairline bg-transparent px-3 py-3 text-sm text-[var(--text)] outline-none placeholder:text-muted focus:border-lime/50" /></label>
            <button className="flex w-full items-center justify-center gap-2 rounded-lg bg-lime px-4 py-3 text-sm font-semibold text-ink transition hover:shadow-[0_8px_30px_rgba(196,240,107,.18)]">{sent ? 'Opening your email app…' : 'Send a note'} <ArrowRight size={15} /></button>
          </form>
        </div>
        <footer className="mt-16 border-t hairline pt-6">
          <p className="text-center text-sm leading-7 text-[var(--soft)]">ขอบคุณที่แวะเข้ามาทำความรู้จักกัน —<br className="sm:hidden" /> ขอให้พรุ่งนี้ ยังคงเป็นวันที่ดีเสมอ <span className="text-lime">✨</span></p>
          <div className="mt-6 flex flex-col items-center justify-between gap-3 text-[10px] muted sm:flex-row"><span>© {new Date().getFullYear()} {profile.englishName}. Made with care.</span><a href="#home" className="inline-flex items-center gap-1 transition hover:text-lime">Back to top <ChevronDown size={12} className="rotate-180" /></a><span className="font-mono">TH · KK</span></div>
        </footer>
      </div>
    </section>
  )
}

function ContactCopy({ icon, label, value, onCopy }) {
  const [copied, setCopied] = useState(false)
  const handleClick = async () => {
    await onCopy()
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1800)
  }
  return <button onClick={handleClick} className="panel group flex w-full items-center justify-between rounded-xl p-4 text-left transition hover:border-lime/30"><span className="flex items-center gap-3"><span className="grid h-9 w-9 place-items-center rounded-lg bg-white/5">{icon}</span><span><span className="block font-mono text-[9px] tracking-[.12em] muted">{label}</span><span className="mt-1 block text-xs soft">{value}</span></span></span>{copied ? <Check size={16} className="text-green-400" /> : <Copy size={14} className="muted transition group-hover:text-lime" />}</button>
}

export default function App() {
  const [warm, setWarm] = useState(false)
  const [language, setLanguage] = useState('th')
  const [active, setActive] = useState('home')
  const [selectedSkill, setSelectedSkill] = useState(null)
  const [modalProject, setModalProject] = useState(null)
  const { toast, copy } = useCopyToast()

  // Track the section with the most visible area to keep the sticky nav in sync.
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)
      if (visible[0]) setActive(visible[0].target.id)
    }, { rootMargin: '-20% 0px -55% 0px', threshold: [0, .15, .35, .6] })
    sectionIds.forEach((id) => {
      const section = document.getElementById(id)
      if (section) observer.observe(section)
    })
    return () => observer.disconnect()
  }, [])

  return (
    <div className={`app-shell page-bg min-h-screen ${warm ? 'warm' : ''}`}>
      <Navbar active={active} warm={warm} setWarm={setWarm} language={language} setLanguage={setLanguage} />
      <main>
        <HeroSection language={language} copy={copy} />
        <AboutBento />
        <SkillMatrix selectedSkill={selectedSkill} setSelectedSkill={setSelectedSkill} />
        <ProjectShowcase selectedSkill={selectedSkill} setModalProject={setModalProject} />
        <ContactFooter copy={copy} />
      </main>
      <AnimatePresence>
        {modalProject && <ProjectModal key={modalProject.name} project={modalProject} onClose={() => setModalProject(null)} />}
      </AnimatePresence>
      <AnimatePresence>
        {toast && <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }} className="fixed bottom-5 left-1/2 z-[60] -translate-x-1/2 rounded-xl border border-lime/25 bg-[var(--panel-solid)] px-4 py-3 text-xs shadow-xl">{toast}</motion.div>}
      </AnimatePresence>
    </div>
  )
}
