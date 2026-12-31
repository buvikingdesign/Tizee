import { useRef, useState } from 'react'
import type { ReactNode } from 'react'

const focusAreas = [
  ['⚙️', 'AI Product Building', 'Designing workflow products that help teams coordinate people, tools, and AI in everyday operations.'],
  ['🧭', 'Responsible AI', 'Building with human oversight, accountability, and practical safeguards from the start.'],
  ['🔬', 'AI Governance Research', 'Exploring institutional responsibility and readiness for responsible AI adoption.'],
  ['🤝', 'Consulting & Leadership', 'Turning strategy into systems through hands-on leadership, training, and advisory work.'],
]

const ventures = [
  ['HEALTHCARE CONCEPT', 'Tizee PHC', 'A proposed primary-healthcare workflow coordination app focused on frontline process support — not clinical decision-making.', 'Tizee AI Ops · Discovery'],
  ['EDUCATION CONCEPT', 'Tizee EduOS', 'A proposed school operations application designed to improve coordination, administration, and day-to-day workflow visibility.', 'Tizee AI Ops · Early requirements'],
  ['CONSULTING VENTURE', 'Tizee Consult', 'An education consultancy that supported 1,600+ clients with international education and career mobility guidance.', 'Founded 2025 · Nigeria'],
]

const roles = [
  ['Chief Executive Officer', 'Tizee AI Ops · Muscat, Oman', '2026 – Present'],
  ['Founder / Project Manager', 'Tizee Consult Ltd · Nigeria', '2025 – Present'],
  ['Coordinator', '3600 Seconds of AI Ethics × Culture Lab', '2026 – Present'],
  ['Peer Reviewer', 'Springer Nature', '2025 – Present'],
  ['Public Administration Manager', 'Divine Providence International School', '2023 – 2025'],
]

const community = [
  { id: 'research', icon: '📚', title: 'Research & Publications', description: 'Work on responsible AI, institutional responsibility, and governance — including a peer-reviewed paper under review and an accepted presentation at NTU Singapore.', action: 'View research →' },
  { id: 'community', icon: '🎤', title: 'Talks & Community', description: 'Coordinating the 3600 Seconds of AI Ethics × Culture Lab (West Africa pilot), bringing researchers and practitioners together on AI ethics and culture.', action: 'See community work →' },
  { id: 'contact', icon: '🤝', title: 'Work with Anthony', description: 'Open to product collaborations, research conversations, speaking, and opportunities across Europe and the Americas.', action: 'Get in touch →' },
]

const workflow = [
  ['Enquiry intake & routing', 'Automated'],
  ['AI-assisted response draft', 'Human approval required'],
  ['Follow-up tracking & reporting', 'Live'],
]

const intro = 'I’m Anthony Anthony Akpan, founder of Tizee AI Ops. I design practical workflow systems and research responsible AI governance — helping teams use technology with clarity, accountability, and real-world impact.'
const phone = '+968 7644 2046'
const phoneLink = 'tel:+96876442046'
const linkedIn = 'https://www.linkedin.com/search/results/people/?keywords=Anthony%20Akpan%20Tizee'
const cv = `data:text/plain;charset=utf-8,${encodeURIComponent([
  'Anthony Anthony Akpan', 'AI Product Builder • Responsible AI Researcher', intro, `Muscat, Oman | ${phone}`, '',
  'EXPERIENCE', ...roles.map(([title, organization, dates]) => `${title}\n${organization} | ${dates}\n`),
  'SELECTED WORK', 'Tizee Flow — AI-assisted workflow coordination with human approvals.',
  ...ventures.map(([, title, description, status]) => `${title} — ${description}\n${status}\n`),
  'RESEARCH & COMMUNITY', ...community.slice(0, 2).map(({ title, description }) => `${title}\n${description}\n`),
].join('\n'))}`

const wrap = 'mx-auto w-full max-w-[1440px] px-5 sm:px-10 lg:px-[clamp(48px,8.333vw,120px)]'
const heading = 'font-bold text-[30px] leading-[1.21] tracking-[-.015em] sm:text-[38px]'
const card = 'rounded-2xl border border-edge bg-white'
const button = 'inline-flex min-h-12 items-center justify-center rounded-lg px-6 py-3.5 text-center text-sm leading-5 font-medium transition-colors'
const primary = `${button} bg-accent text-white hover:bg-[#2048c3]`
const outline = `${button} border border-[#dbdee5] bg-white text-ink hover:bg-[#f0f3fc]`
const textLink = 'inline-flex min-h-11 items-center text-sm leading-5 font-medium text-accent underline-offset-4 hover:underline'

function Eyebrow({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <p className={`text-[11px] leading-[14px] font-semibold tracking-[.07em] text-accent ${className}`}>{children}</p>
}

function WorkflowPreview() {
  return (
    <div className="bg-tint p-5 sm:p-8 xl:p-10">
      <div className="min-h-[340px] overflow-hidden rounded-[14px] border border-[#d6def5] bg-white">
        <div className="flex items-center gap-2.5 border-b border-[#e5e8f5] bg-[#f5f7ff] px-4 py-3.5">
          <div className="flex shrink-0 gap-[5px]" aria-hidden="true">
            {['bg-[#ff9999]', 'bg-[#ffd673]', 'bg-[#8cd19e]'].map(color => <span key={color} className={`size-2 rounded-full ${color}`} />)}
          </div>
          <p className="text-xs leading-4 font-medium text-muted">Tizee Flow — workflow dashboard</p>
        </div>
        <div className="flex flex-col gap-3.5 p-4 sm:p-6">
          <p className="max-w-[400px] text-xl leading-7 font-semibold">Coordinate enquiries, records & follow-ups</p>
          <ul className="grid gap-3.5">
            {workflow.map(([task, status]) => (
              <li key={task} className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1 rounded-[10px] bg-paper px-3.5 py-3">
                <span className="text-[13px] leading-[18px] font-medium">{task}</span>
                <span className="rounded-full bg-tint px-2.5 py-1 text-[10px] leading-[14px] font-semibold text-accent">{status}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}

export default function App() {
  const [portraitFailed, setPortraitFailed] = useState(false)
  const [panel, setPanel] = useState('research')
  const [copied, setCopied] = useState(false)
  const dialog = useRef<HTMLDialogElement>(null)
  const trigger = useRef<HTMLButtonElement | null>(null)
  const details = community.find(item => item.id === panel)

  function openPanel(id: string, source: HTMLButtonElement) {
    setPanel(id)
    setCopied(false)
    trigger.current = source
    dialog.current?.showModal()
  }

  return (
    <div id="top" className="min-h-dvh bg-paper text-ink">
      <header className="border border-edge bg-white">
        <nav aria-label="Main navigation" className={`${wrap} flex min-h-[70px] flex-wrap items-center justify-between gap-x-5 py-2.5 sm:py-3`}>
          <a href="#top" className="inline-flex min-h-11 items-center text-xl leading-6 font-bold tracking-[-.01em]">Anthony Akpan</a>
          <ul className="flex flex-wrap items-center gap-x-5 sm:gap-x-7">
            {['About', 'Work', 'Research', 'Contact'].map(label => (
              <li key={label}><a className="inline-flex min-h-11 items-center text-sm leading-5 font-medium text-muted hover:text-accent" href={`#${label.toLowerCase()}`}>{label}</a></li>
            ))}
          </ul>
        </nav>
      </header>

      <main>
        <section aria-labelledby="intro" className={`${wrap} grid items-center gap-10 py-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,35.833%)] lg:gap-[clamp(32px,5vw,72px)] lg:py-[84px]`}>
          <div className="flex flex-col items-start gap-6">
            <Eyebrow>AI PRODUCT BUILDER • RESPONSIBLE AI RESEARCHER</Eyebrow>
            <h1 id="intro" className="text-[clamp(34px,4.03vw,58px)] leading-[1.138] font-bold tracking-[-.025em]">
              Building AI products<br className="hidden xl:block" />{' '}people and organisations<br className="hidden xl:block" />{' '}can trust.
            </h1>
            <p className="text-lg leading-[31px] text-muted">{intro}</p>
            <div className="flex flex-wrap gap-3.5 pt-2">
              <a href="#contact" className={primary}>Contact me</a>
              <a href={cv} download="Anthony-Akpan-CV.txt" className={outline}>Download my CV</a>
            </div>
            <div className="flex flex-wrap items-center gap-x-[18px] gap-y-2 pt-3.5 text-[13px] leading-[18px] text-muted">
              <span className="inline-flex items-center gap-2 font-medium"><span aria-hidden="true" className="size-2 rounded-full bg-[#33b873]" />Available for collaborations</span>
              <span aria-hidden="true" className="hidden text-[#9499a3] xl:inline">•</span>
              <span>Based in Muscat, Oman · Open to Europe & Americas</span>
            </div>
          </div>
          <figure className="grid w-full max-w-[430px] gap-4">
            <div className="aspect-[43/52] overflow-hidden rounded-3xl border border-edge bg-[#e5e8ed]">
              {portraitFailed
                ? <div className="grid h-full place-items-center p-4 text-center text-sm text-muted">Portrait of Anthony Akpan unavailable</div>
                : <img alt="Anthony Akpan" src="/assets/e56d2dac0360277d.png" width={800} height={800} onError={() => setPortraitFailed(true)} className="size-full object-cover" />}
            </div>
            <figcaption className="flex items-center gap-3.5 rounded-[14px] border border-edge bg-white px-[18px] py-4">
              <span aria-hidden="true" className="grid size-10 shrink-0 place-items-center rounded-[10px] bg-tint text-[13px] leading-4 font-bold text-accent">AI</span>
              <div className="grid gap-0.5">
                <p className="text-sm leading-5 font-semibold">Founder, Tizee AI Ops</p>
                <p className="text-xs leading-[18px] text-muted">Building Tizee Flow & responsible AI systems</p>
              </div>
            </figcaption>
          </figure>
        </section>

        <section id="about" aria-labelledby="focus-title" className="bg-white">
          <div className={`${wrap} grid gap-8 py-14 lg:py-[88px]`}>
            <div className="mx-auto grid justify-items-center gap-3 text-center">
              <Eyebrow>WHAT I DO</Eyebrow>
              <h2 id="focus-title" className={heading}>Where product, research, and impact meet</h2>
              <p className="max-w-[680px] leading-[26px] text-muted">I work across AI product building, operations, and governance to create solutions that are practical and responsible.</p>
            </div>
            <div className="grid items-start gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {focusAreas.map(([icon, title, copy]) => (
                <article key={title} className="grid gap-3.5 rounded-2xl border border-edge bg-paper px-6 py-7">
                  <span aria-hidden="true" className="grid size-12 place-items-center rounded-xl bg-tint text-lg leading-[22px] font-bold text-accent">{icon}</span>
                  <h3 className="text-xl leading-7 font-semibold">{title}</h3>
                  <p className="text-sm leading-[23px] text-muted">{copy}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="work" aria-labelledby="work-title" className={`${wrap} grid gap-9 py-14 lg:py-24`}>
          <header className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
            <div className="grid gap-3"><Eyebrow>SELECTED WORK</Eyebrow><h2 id="work-title" className={heading}>Things I’m building & leading</h2></div>
            <p className="max-w-[280px] text-[15px] leading-6 text-muted">A mix of AI products, ventures, and real-world systems.</p>
          </header>
          <article className="grid overflow-hidden rounded-[20px] border border-edge bg-white lg:grid-cols-[minmax(0,46.667%)_minmax(0,1fr)]">
            <WorkflowPreview />
            <div className="flex flex-col items-start gap-[18px] p-6 sm:p-8 xl:p-11">
              <Eyebrow>FEATURED VENTURE</Eyebrow>
              <h3 className="text-[34px] leading-[1.2] font-bold tracking-[-.015em] sm:text-[40px]">Tizee Flow</h3>
              <p className="max-w-[500px] leading-7 text-muted">An operational coordination product that helps organisations manage enquiries, records, AI-assisted response drafting, human approvals, follow-ups, and reporting in one place.</p>
              <ul className="flex flex-wrap gap-2">
                {['AI Ops', 'Workflow Systems', 'Human-in-the-loop'].map(tag => <li key={tag} className="rounded-full border border-edge bg-paper px-3 py-[7px] text-xs leading-4 font-medium text-muted">{tag}</li>)}
              </ul>
              <p className="text-[13px] leading-5 font-medium text-accent">Founder & CEO · Tizee AI Ops (2026 – Present)</p>
            </div>
          </article>
          <div className="grid items-start gap-5 md:grid-cols-3">
            {ventures.map(([label, title, copy, status]) => (
              <article key={title} className={`${card} grid gap-3.5 p-7`}>
                <Eyebrow className="!text-[10px]">{label}</Eyebrow>
                <h3 className="text-2xl leading-8 font-semibold">{title}</h3>
                <p className="max-w-[300px] text-sm leading-6 text-muted">{copy}</p>
                <p className="text-xs leading-[18px] font-medium text-[#9499a3]">{status}</p>
              </article>
            ))}
          </div>
        </section>

        <section aria-labelledby="roles-title" className="bg-white">
          <div className={`${wrap} grid items-start gap-8 py-14 lg:grid-cols-[minmax(0,35%)_minmax(0,1fr)] lg:gap-16 lg:py-24`}>
            <div className="grid gap-3.5">
              <Eyebrow>CURRENT ROLES & EXPERIENCE</Eyebrow>
              <h2 id="roles-title" className={heading}>Building, leading,<br /> and contributing.</h2>
              <p className="max-w-[380px] leading-[27px] text-muted">A snapshot of the roles where I build products, lead teams, and contribute to the AI ethics community.</p>
            </div>
            <ul className="divide-y divide-edge">
              {roles.map(([title, place, dates]) => (
                <li key={title} className="flex flex-wrap items-start justify-between gap-x-4 gap-y-1 py-5">
                  <div className="grid gap-1"><h3 className="text-lg leading-[26px] font-semibold">{title}</h3><p className="text-sm leading-[22px] text-muted">{place}</p></div>
                  <p className="text-[13px] leading-5 font-medium text-accent">{dates}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="research" aria-labelledby="research-title" className={`${wrap} grid gap-8 py-14 lg:pt-[88px] lg:pb-24`}>
          <header className="grid justify-items-center gap-3 text-center"><Eyebrow>RESEARCH & COMMUNITY</Eyebrow><h2 id="research-title" className={heading}>Beyond the products</h2></header>
          <div className="grid items-start gap-5 md:grid-cols-3">
            {community.map(({ id, icon, title, description, action }) => (
              <article key={id} className={`${card} flex flex-col items-start gap-3.5 px-7 py-[30px]`}>
                <span aria-hidden="true" className="text-[28px] leading-8">{icon}</span>
                <h3 className="text-[22px] leading-[30px] font-semibold">{title}</h3>
                <p className="max-w-[300px] text-sm leading-6 text-muted">{description}</p>
                {id === 'contact'
                  ? <a className={`${textLink} -my-3`} href="#contact">{action}</a>
                  : <button type="button" aria-haspopup="dialog" className={`${textLink} -my-3 cursor-pointer text-left`} onClick={event => openPanel(id, event.currentTarget)}>{action}</button>}
              </article>
            ))}
          </div>
        </section>

        <section id="contact" aria-labelledby="contact-title" className="bg-[#1a1f29] text-white">
          <div className={`${wrap} flex flex-col items-start gap-8 py-14 lg:flex-row lg:items-center lg:justify-between lg:gap-[60px] lg:py-[88px]`}>
            <div className="grid gap-[18px]">
              <Eyebrow className="!text-[#abc2ff]">LET'S CONNECT</Eyebrow>
              <h2 id="contact-title" className="text-[34px] leading-[1.227] font-bold tracking-[-.015em] sm:text-[44px]">Have an idea, project,<br className="hidden sm:block" /> or collaboration in mind?</h2>
              <p className="max-w-[560px] leading-7 text-[#bdc4d1]">I’m open to AI product collaborations, research partnerships, speaking, and global opportunities.</p>
            </div>
            <div className="flex shrink-0 flex-col items-start gap-3">
              <div className="flex flex-wrap gap-3.5">
                <button type="button" aria-haspopup="dialog" className={`${primary} cursor-pointer !rounded-[10px] !py-[15px]`} onClick={event => openPanel('contact', event.currentTarget)}>Contact me</button>
                <a className={`${button} !rounded-[10px] bg-[#030817] !py-[15px] text-white hover:bg-[#0c1427]`} href={linkedIn} target="_blank" rel="noreferrer">Connect on LinkedIn</a>
              </div>
              <a href={phoneLink} className="inline-flex min-h-11 items-center text-sm leading-[22px] text-[#c7ccd6] hover:underline">Phone: {phone}</a>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#141a24] text-[#9ea6b2]">
        <div className={`${wrap} flex flex-wrap justify-between gap-x-8 gap-y-2 pt-6 pb-7 text-[13px] leading-[18px]`}>
          <p>© {new Date().getFullYear()} Anthony Anthony Akpan. All rights reserved.</p>
          <p>Founder · AI Builder · Researcher</p>
        </div>
      </footer>

      <dialog ref={dialog} onClose={() => trigger.current?.focus()} aria-labelledby="dialog-title" className="m-auto max-h-[calc(100dvh-2rem)] w-[min(560px,calc(100%-2rem))] overflow-auto rounded-[20px] border border-edge bg-white p-6 text-ink shadow-xl backdrop:bg-[#141a24]/65 sm:p-8">
        <div className="flex items-center justify-between gap-4">
          <Eyebrow>{panel === 'contact' ? 'CONTACT' : 'RESEARCH & COMMUNITY'}</Eyebrow>
          <button autoFocus type="button" aria-label="Close dialog" className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-lg bg-paper text-2xl hover:bg-tint" onClick={() => dialog.current?.close()}>×</button>
        </div>
        <h2 id="dialog-title" className="mt-2 text-2xl font-bold">{details?.title}</h2>
        <p className="mt-3 text-sm leading-6 text-muted">{details?.description}</p>
        {panel === 'contact' ? (
          <div className="mt-5 flex flex-wrap gap-3">
            <a href={phoneLink} className={primary}>Call {phone}</a>
            <button type="button" className={`${outline} cursor-pointer`} onClick={async () => {
              try { await navigator.clipboard.writeText(phone); setCopied(true) } catch { setCopied(false) }
            }}>{copied ? 'Number copied' : 'Copy number'}</button>
          </div>
        ) : (
          <ul className="mt-5 grid gap-3">
            {(panel === 'research' ? [
              ['Peer-reviewed paper', 'Under review'],
              ['NTU Singapore', 'Presentation accepted'],
            ] : [
              ['3600 Seconds of AI Ethics × Culture Lab', 'Coordinator · West Africa pilot'],
            ]).map(([title, status]) => <li key={title} className="rounded-xl border border-edge bg-paper p-4"><p className="text-sm font-semibold">{title}</p><p className="mt-1 text-sm text-muted">{status}</p></li>)}
          </ul>
        )}
      </dialog>
    </div>
  )
}
