import { useEffect, useRef, useState } from 'react'

const intro = 'I’m Anthony Anthony Akpan, founder of Tizee AI Ops. I design practical workflow systems and research responsible AI governance — helping teams use technology with clarity, accountability, and real-world impact.'
const phone = '+968 7644 2046'
const callLink = 'tel:+96876442046'
const linkedIn = 'https://www.linkedin.com/search/results/people/?keywords=Anthony%20Anthony%20Akpan'
const portrait = `${import.meta.env.BASE_URL}assets/e56d2dac0360277d.png`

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
  { id: 'publications', icon: '📚', title: 'Research & Publications', description: 'Work on responsible AI, institutional responsibility, and governance — including a peer-reviewed paper under review and an accepted presentation at NTU Singapore.', action: 'View research →' },
  { id: 'community', icon: '🎤', title: 'Talks & Community', description: 'Coordinating the 3600 Seconds of AI Ethics × Culture Lab (West Africa pilot), bringing researchers and practitioners together on AI ethics and culture.', action: 'See community work →' },
  { id: 'contact', icon: '🤝', title: 'Work with Anthony', description: 'Open to product collaborations, research conversations, speaking, and opportunities across Europe and the Americas.', action: 'Get in touch →' },
] as const

const dashboardRows = [
  ['Enquiry intake & routing', 'Automated'],
  ['AI-assisted response draft', 'Human approval required'],
  ['Follow-up tracking & reporting', 'Live'],
]

const shell = 'mx-auto w-[calc(100%-2.5rem)] max-w-[1200px] sm:w-[calc(100%-4rem)] xl:w-[calc(100%-10rem)]'
const heading = 'font-strong text-[30px] leading-[1.21] font-bold tracking-[-.015em] md:text-[38px]'
const card = 'rounded-2xl border border-line bg-white'
const button = 'inline-flex min-h-[48px] items-center justify-center rounded-lg px-6 py-3.5 font-mediumface text-sm leading-5 font-medium transition-colors'
const primary = `${button} bg-accent text-white hover:bg-[#2149bf]`
const link = 'inline-flex min-h-11 items-center font-mediumface text-sm leading-5 font-medium text-accent hover:underline'
const nav = [['About', 'about'], ['Work', 'work'], ['Research', 'research'], ['Contact', 'contact']]

function Eyebrow({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return <p className={`font-semiboldface text-[11px] leading-[14px] font-semibold tracking-[.07em] ${className || 'text-accent'}`}>{children}</p>
}

function Portrait() {
  const [failed, setFailed] = useState(false)
  return (
    <div className="flex min-w-0 flex-col gap-4">
      <div className="relative aspect-[430/520] w-full overflow-hidden rounded-3xl border border-line bg-[#e5e8ed]">
        {failed ? <div className="grid h-full place-items-center p-5 text-center font-semiboldface text-lg font-semibold text-muted">Portrait of Anthony Akpan unavailable</div>
          : <img className="absolute inset-0 size-full object-cover" src={portrait} alt="Anthony Akpan in a blue suit and glasses" width={800} height={800} onError={() => setFailed(true)} />}
      </div>
      <div className="flex items-center gap-3.5 rounded-[14px] border border-line bg-white px-[18px] py-4">
        <span aria-hidden="true" className="grid size-10 shrink-0 place-items-center rounded-[10px] bg-tint font-strong text-[13px] leading-4 font-bold text-accent">AI</span>
        <div className="grid gap-0.5">
          <p className="font-semiboldface text-sm leading-5 font-semibold">Founder, Tizee AI Ops</p>
          <p className="text-xs leading-[18px] text-muted">Building Tizee Flow &amp; responsible AI systems</p>
        </div>
      </div>
    </div>
  )
}

function FlowPreview() {
  return (
    <div className="bg-tint p-5 sm:p-8 xl:p-10">
      <div className="min-h-[340px] overflow-hidden rounded-[14px] border border-[#d6def5] bg-white">
        <div className="flex items-center gap-2.5 border-b border-[#e5e8f5] bg-[#f5f7ff] px-4 py-3.5">
          <div className="flex gap-[5px]" aria-hidden="true">
            {['#ff9999', '#ffd673', '#8cd19e'].map((color) => <span key={color} className="size-2 rounded-full" style={{ backgroundColor: color }} />)}
          </div>
          <p className="font-mediumface text-xs leading-4 font-medium text-muted">Tizee Flow — workflow dashboard</p>
        </div>
        <div className="grid gap-3.5 p-4 sm:p-6">
          <h4 className="max-w-[400px] font-semiboldface text-xl leading-7 font-semibold">Coordinate enquiries, records &amp; follow-ups</h4>
          {dashboardRows.map(([label, status]) => (
            <div key={label} className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1 rounded-[10px] bg-paper px-3.5 py-3">
              <span className="font-mediumface text-[13px] leading-[18px] font-medium">{label}</span>
              <span className="rounded-full bg-tint px-2.5 py-1 font-semiboldface text-[10px] leading-[14px] font-semibold text-accent">{status}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function downloadCv() {
  const content = [
    'Anthony Anthony Akpan', 'AI Product Builder • Responsible AI Researcher',
    `Muscat, Oman | ${phone}`, '', intro, '', 'EXPERIENCE',
    ...roles.map(([title, org, dates]) => `${title}\n${org} | ${dates}\n`),
    'SELECTED WORK', 'Tizee Flow — Operational coordination with AI-assisted drafting and human approvals.',
    ...ventures.map(([, title, description]) => `${title} — ${description}`),
    '', 'RESEARCH & COMMUNITY', community[0].description, community[1].description,
  ].join('\n')
  const url = URL.createObjectURL(new Blob([content], { type: 'text/plain;charset=utf-8' }))
  const anchor = document.createElement('a')
  anchor.href = url
  anchor.download = 'Anthony-Akpan-CV.txt'
  document.body.append(anchor)
  anchor.click()
  anchor.remove()
  window.setTimeout(() => URL.revokeObjectURL(url), 1000)
}

type DialogId = (typeof community)[number]['id']

function PortfolioDialog({ id, onClose }: { id: DialogId | null; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [copyStatus, setCopyStatus] = useState('')
  const content = community.find((item) => item.id === id)

  useEffect(() => {
    if (id && dialog.current && !dialog.current.open) dialog.current.showModal()
  }, [id])

  async function copyPhone() {
    try {
      await navigator.clipboard.writeText(phone)
      setCopyStatus('Phone number copied.')
    } catch {
      setCopyStatus(`Copy this number: ${phone}`)
    }
  }

  function closeDialog() {
    setCopyStatus('')
    onClose()
  }

  return (
    <dialog ref={dialog} aria-labelledby="dialog-title" onClose={closeDialog} onClick={(event) => {
      if (event.target === event.currentTarget) event.currentTarget.close()
    }} className="fixed inset-0 m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-[560px] overflow-y-auto rounded-[20px] border border-line bg-white text-ink shadow-xl backdrop:bg-[#141a24]/60">
      <div className="p-6 sm:p-9">
        <div className="mb-4 flex items-start justify-between gap-4">
          <div className="grid gap-2.5 pt-2">
            <Eyebrow>{id === 'contact' ? "LET'S CONNECT" : 'RESEARCH & COMMUNITY'}</Eyebrow>
            <h2 id="dialog-title" className="font-strong text-[26px] leading-tight font-bold tracking-[-.015em] sm:text-[30px]">{content?.title}</h2>
          </div>
          <button type="button" autoFocus aria-label="Close dialog" onClick={() => dialog.current?.close()} className="grid size-11 shrink-0 place-items-center rounded-lg border border-line text-2xl hover:bg-paper">×</button>
        </div>
        <p className="text-base leading-7 text-muted">{content?.description}</p>
        {id === 'contact' ? (
          <>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={callLink} className={primary}>Call {phone}</a>
              <button type="button" className={`${button} border border-line hover:bg-paper`} onClick={copyPhone}>Copy number</button>
            </div>
            <p role="status" className="mt-3 min-h-5 text-sm text-muted">{copyStatus}</p>
          </>
        ) : id && (
          <ul className="mt-5 grid gap-3 text-sm leading-6">
            {(id === 'publications'
              ? ['Responsible AI and institutional governance · Paper under review', 'NTU Singapore · Accepted presentation', 'Springer Nature · Peer reviewer']
              : ['3600 Seconds of AI Ethics × Culture Lab · West Africa pilot', 'Focus: bringing researchers and practitioners together on AI ethics and culture']
            ).map((item) => <li key={item} className="rounded-lg bg-paper px-4 py-3">{item}</li>)}
          </ul>
        )}
      </div>
    </dialog>
  )
}

export default function App() {
  const [panel, setPanel] = useState<DialogId | null>(null)

  return (
    <>
      <a href="#about" className="sr-only focus:not-sr-only focus:absolute focus:z-10 focus:m-2 focus:rounded-lg focus:bg-white focus:p-3">Skip to content</a>
      <header id="top" className="border border-line bg-white">
        <nav aria-label="Main navigation" className={`${shell} flex flex-wrap items-center justify-between gap-x-6 py-2 sm:py-2.5`}>
          <a href="#top" className="inline-flex min-h-11 items-center font-strong text-xl leading-6 font-bold tracking-[-.01em]">Anthony Akpan</a>
          <div className="flex flex-wrap gap-x-5 md:gap-x-7">
            {nav.map(([label, id]) => <a key={id} href={`#${id}`} className="inline-flex min-h-11 items-center font-mediumface text-sm leading-5 font-medium text-muted hover:text-accent">{label}</a>)}
          </div>
        </nav>
      </header>

      <main>
        <section id="about" className="bg-paper">
          <div className={`${shell} grid items-center gap-10 py-14 md:grid-cols-[minmax(0,1fr)_min(36%,430px)] lg:gap-12 lg:py-[84px] xl:gap-[72px]`}>
            <div className="flex flex-col items-start gap-6">
              <Eyebrow>AI PRODUCT BUILDER • RESPONSIBLE AI RESEARCHER</Eyebrow>
              <h1 className="font-strong text-[clamp(2.125rem,4.03vw,3.625rem)] leading-[1.138] font-bold tracking-[-.025em]">
                <span className="min-[900px]:block">Building AI products</span>{' '}
                <span className="min-[900px]:block">people and organisations</span>{' '}
                <span className="min-[900px]:block">can trust.</span>
              </h1>
              <p className="text-lg leading-[31px] text-muted">{intro}</p>
              <div className="flex flex-wrap gap-3.5 pt-2">
                <a className={primary} href="#contact">Contact me</a>
                <button type="button" className={`${button} border border-[#dbdee5] bg-white hover:bg-tint`} onClick={downloadCv}>Download my CV</button>
              </div>
              <div className="flex flex-wrap items-center gap-x-[18px] gap-y-2 pt-3.5 text-[13px] leading-[18px] text-muted">
                <span className="inline-flex items-center gap-2 font-mediumface font-medium"><span className="size-2 rounded-full bg-[#33b873]" />Available for collaborations</span>
                <span aria-hidden="true" className="hidden text-[#9499a3] xl:inline">•</span>
                <span>Based in Muscat, Oman · Open to Europe &amp; Americas</span>
              </div>
            </div>
            <div className="w-full max-w-[430px] justify-self-start md:justify-self-end"><Portrait /></div>
          </div>
        </section>

        <section className="bg-white">
          <div className={`${shell} grid gap-8 py-14 lg:py-[88px]`}>
            <div className="grid justify-items-center gap-3 text-center">
              <Eyebrow>WHAT I DO</Eyebrow>
              <h2 className={heading}>Where product, research, and impact meet</h2>
              <p className="max-w-[680px] text-base leading-[26px] text-muted">I work across AI product building, operations, and governance to create solutions that are practical and responsible.</p>
            </div>
            <div className="grid items-start gap-5 sm:grid-cols-2 min-[900px]:grid-cols-4">
              {focusAreas.map(([icon, title, description]) => (
                <article key={title} className="grid gap-3.5 rounded-2xl border border-line bg-paper px-5 py-7 xl:px-6">
                  <span aria-hidden="true" className="grid size-12 place-items-center rounded-xl bg-tint font-strong text-lg leading-[22px] font-bold text-accent">{icon}</span>
                  <h3 className="font-semiboldface text-xl leading-7 font-semibold">{title}</h3>
                  <p className="text-sm leading-[23px] text-muted">{description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="work" className="bg-paper">
          <div className={`${shell} grid gap-9 py-14 lg:py-24`}>
            <div className="flex flex-wrap justify-between gap-4 sm:items-end">
              <div className="grid gap-3"><Eyebrow>SELECTED WORK</Eyebrow><h2 className={heading}>Things I’m building &amp; leading</h2></div>
              <p className="max-w-[280px] text-[15px] leading-6 text-muted">A mix of AI products, ventures, and real-world systems.</p>
            </div>
            <article className="grid overflow-hidden rounded-[20px] border border-line bg-white min-[900px]:grid-cols-[46.67%_minmax(0,1fr)]">
              <FlowPreview />
              <div className="flex flex-col items-start gap-[18px] p-6 sm:p-8 xl:p-11">
                <Eyebrow>FEATURED VENTURE</Eyebrow>
                <h3 className="font-strong text-[40px] leading-[48px] font-bold tracking-[-.015em]">Tizee Flow</h3>
                <p className="max-w-[500px] text-base leading-7 text-muted">An operational coordination product that helps organisations manage enquiries, records, AI-assisted response drafting, human approvals, follow-ups, and reporting in one place.</p>
                <ul aria-label="Product focus" className="flex flex-wrap gap-2">
                  {['AI Ops', 'Workflow Systems', 'Human-in-the-loop'].map((tag) => <li key={tag} className="rounded-full border border-line bg-paper px-3 py-[7px] font-mediumface text-xs leading-4 font-medium text-muted">{tag}</li>)}
                </ul>
                <p className="font-mediumface text-[13px] leading-5 font-medium text-accent">Founder &amp; CEO · Tizee AI Ops (2026 – Present)</p>
              </div>
            </article>
            <div className="grid items-start gap-5 md:grid-cols-3">
              {ventures.map(([category, title, description, status]) => (
                <article key={title} className={`${card} grid gap-3.5 p-7`}>
                  <p className="font-semiboldface text-[10px] leading-[14px] font-semibold tracking-[.07em] text-accent">{category}</p>
                  <h3 className="font-semiboldface text-2xl leading-8 font-semibold">{title}</h3>
                  <p className="max-w-[300px] text-sm leading-6 text-muted">{description}</p>
                  <p className="font-mediumface text-xs leading-[18px] font-medium text-[#9499a3]">{status}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white">
          <div className={`${shell} grid gap-8 py-14 md:grid-cols-[35%_minmax(0,1fr)] lg:gap-16 lg:py-24`}>
            <div className="grid content-start gap-3.5">
              <Eyebrow>CURRENT ROLES &amp; EXPERIENCE</Eyebrow>
              <h2 className="font-strong text-[30px] leading-[1.21] font-bold tracking-[-.015em] md:text-[clamp(1.5rem,3.15vw,2.375rem)]">Building, leading,<br />and contributing.</h2>
              <p className="max-w-[380px] text-base leading-[27px] text-muted">A snapshot of the roles where I build products, lead teams, and contribute to the AI ethics community.</p>
            </div>
            <ul className="divide-y divide-line">
              {roles.map(([title, org, dates]) => (
                <li key={title} className="flex flex-wrap items-start justify-between gap-x-4 gap-y-1 py-5">
                  <div className="grid gap-1">
                    <h3 className="font-semiboldface text-lg leading-[26px] font-semibold">{title}</h3>
                    <p className="text-sm leading-[22px] text-muted">{org}</p>
                  </div>
                  <p className="font-mediumface text-[13px] leading-5 font-medium text-accent">{dates}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="research" className="bg-paper">
          <div className={`${shell} grid gap-8 py-14 lg:pt-[88px] lg:pb-24`}>
            <div className="grid justify-items-center gap-3 text-center">
              <Eyebrow>RESEARCH &amp; COMMUNITY</Eyebrow>
              <h2 className={heading}>Beyond the products</h2>
            </div>
            <div className="grid items-start gap-5 md:grid-cols-3">
              {community.map(({ id, icon, title, description, action }) => (
                <article key={id} className={`${card} flex flex-col items-start gap-3.5 px-7 py-[30px]`}>
                  <span aria-hidden="true" className="text-[28px] leading-8">{icon}</span>
                  <h3 className="font-semiboldface text-[22px] leading-[30px] font-semibold">{title}</h3>
                  <p className="max-w-[300px] text-sm leading-6 text-muted">{description}</p>
                  {id === 'contact' ? <a className={`${link} -my-3`} href="#contact">{action}</a>
                    : <button type="button" aria-haspopup="dialog" className={`${link} -my-3 text-left`} onClick={() => setPanel(id)}>{action}</button>}
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="bg-[#1a1f29] text-white">
          <div className={`${shell} flex flex-col justify-between gap-8 py-14 md:flex-row md:items-center lg:gap-[60px] lg:py-[88px]`}>
            <div className="grid gap-[18px]">
              <Eyebrow className="text-[#abc2ff]">LET'S CONNECT</Eyebrow>
              <h2 className="font-strong text-[34px] leading-[1.227] font-bold tracking-[-.015em] lg:text-[44px]">Have an idea, project,<br className="hidden sm:inline" /> or collaboration in mind?</h2>
              <p className="max-w-[560px] text-base leading-7 text-[#bdc4d1]">I’m open to AI product collaborations, research partnerships, speaking, and global opportunities.</p>
            </div>
            <div className="flex shrink-0 flex-col items-start gap-3">
              <div className="flex flex-wrap gap-3.5">
                <button type="button" aria-haspopup="dialog" className={`${primary} rounded-[10px] py-[15px]`} onClick={() => setPanel('contact')}>Contact me</button>
                <a href={linkedIn} target="_blank" rel="noreferrer" className={`${button} rounded-[10px] bg-[#030817] py-[15px] hover:bg-[#101a33]`} aria-label="Connect on LinkedIn (search for Anthony Akpan)">Connect on LinkedIn</a>
              </div>
              <a href={callLink} className="inline-flex min-h-11 items-center text-sm leading-[22px] text-[#c7ccd6] hover:underline">Phone: {phone}</a>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#141a24] text-[13px] leading-[18px] text-[#9ea6b2]">
        <div className={`${shell} flex flex-wrap justify-between gap-x-8 gap-y-2 pt-6 pb-7`}>
          <p>© {new Date().getFullYear()} Anthony Anthony Akpan. All rights reserved.</p>
          <p>Founder · AI Builder · Researcher</p>
        </div>
      </footer>
      <PortfolioDialog id={panel} onClose={() => setPanel(null)} />
    </>
  )
}
