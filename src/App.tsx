import { useRef, useState } from 'react'

const sections = ['About', 'Ventures', 'Experience', 'Research', 'Contact']
const facts = [
  ['BASED IN', 'Muscat, Oman'],
  ['BACKGROUND', 'Philosophy + Computer Science'],
  ['OPEN TO', 'Europe & the Americas'],
]
const stats = [
  ['2', 'Ventures founded'],
  ['1,600+', 'Clients supported'],
]

const focusAreas = [
  ['AI Product Building', 'Designing workflow products that help teams coordinate people, tools, and AI in everyday operations.'],
  ['Responsible AI', 'Building with human oversight, accountability, and practical safeguards from the start.'],
  ['AI Governance Research', 'Exploring institutional responsibility and readiness for responsible AI adoption.'],
  ['Consulting & Leadership', 'Turning strategy into systems through hands-on leadership, training, and advisory work.'],
]

type Detail = { title: string; label: string; summary: string; detail: string; stage?: string }

const ventures: Detail[] = [
  {
    label: 'Flagship Product', title: 'Tizee Flow', stage: 'Prototype & early validation',
    summary: 'An operational coordination product for enquiry intake, records, AI-assisted response drafting, human approval, follow-ups, and reporting.',
    detail: 'A team can capture an enquiry, draft a response with AI assistance, and route it to a person for approval before following up. The prototype brings those steps together with the records and reporting that support them.',
  },
  {
    label: 'Healthcare Concept', title: 'Tizee PHC', stage: 'Discovery & feasibility',
    summary: 'A proposed primary-healthcare workflow coordination application focused on frontline process support — not clinical decision-making.',
    detail: 'Discovery focuses on how frontline teams coordinate everyday work: who owns the next step, what needs a handoff, and where information gets lost. Clinical decisions remain outside the scope of the concept.',
  },
  {
    label: 'Education Concept', title: 'Tizee EduOS', stage: 'Early requirements',
    summary: 'A proposed school operations application designed to improve coordination, administration, and day-to-day workflow visibility.',
    detail: 'Early requirements focus on the administrative side of running a school, including how staff see pending work, share responsibilities, and follow up on day-to-day tasks.',
  },
  {
    label: 'Consulting Venture', title: 'Tizee Consult', stage: 'Founded 2025 · Nigeria',
    summary: 'An education consultancy that supported 1,600+ clients with international education and career mobility guidance.',
    detail: 'Tizee Consult helps clients explore international education opportunities and plan their next career steps.',
  },
]

const workflow: Detail[] = [
  {
    label: 'Automated', title: 'Enquiry intake & routing',
    summary: 'Capture enquiries and route them to the right team for action.',
    detail: 'The intake record gives the receiving team a place to track the request and its next step.',
  },
  {
    label: 'Human approval required', title: 'AI-assisted response draft',
    summary: 'A team member reviews the AI-assisted draft before the response is sent.',
    detail: 'The reviewer can revise the draft or approve it for sending; the AI does not send a response on its own.',
  },
  {
    label: 'Follow-up', title: 'Follow-up tracking & reporting',
    summary: 'Track pending follow-ups and report on their progress in one place.',
    detail: 'Teams can see which requests still need attention and which are ready to close.',
  },
]

const experience = [
  ['Aug 2026 – Present', 'Tizee AI Ops · Muscat, Oman', 'Chief Executive Officer', 'Leading product direction for Tizee Flow and discovery for Tizee PHC and Tizee EduOS. Building workflow technology that coordinates people, AI tools, and operations with human oversight.'],
  ['May 2025 – Present', 'Tizee Consult Ltd · Nigeria', 'Founder / Project Manager', 'Founded an education consultancy supporting international education and career mobility. Advised 1,600+ clients, coordinated 6 mentorship programmes, and led a 23-member cross-functional team.'],
  ['Sep 2026 – Present', '3600 Seconds of AI Ethics × Culture Lab', 'Coordinator', 'Coordinating a West Africa pilot bringing researchers and practitioners together to discuss AI ethics, culture, governance, and regional impact.'],
  ['Sep 2023 – Feb 2025', 'Divine Providence International School', 'Public Administration Manager', 'Managed academic administration for 300+ students and supervised a 32-member staff team, strengthening operations, records, and policy implementation.'],
]

const research: Detail[] = [
  {
    label: 'Under peer review', title: 'Can Responsible AI Exist Without Responsible Institutions?',
    summary: 'An institutional responsibility framework for AI governance, examining how responsibility should be distributed across organisations deploying AI.',
    detail: 'The paper looks beyond individual users or technical safeguards and asks how institutions should assign responsibility when AI decisions involve multiple people and teams.',
  },
  {
    label: 'Accepted presentation · NTU Singapore', title: 'Institutional Readiness for Responsible AI in the Public Sector',
    summary: 'Governance challenges in developing countries and what institutional readiness means for responsible AI adoption.',
    detail: 'The presentation considers what public organisations need in place before adopting AI responsibly, with attention to the governance context in developing countries.',
  },
  {
    label: 'Published · SSRN (2021)', title: 'Rethinking the Socio-Juristic Challenges of Artificial Intelligence in Hubert Dreyfus',
    summary: 'Undergraduate research exploring AI through philosophical and socio-juristic lenses.',
    detail: 'This work places Hubert Dreyfus’s philosophy of AI in conversation with the social and legal questions that arise as institutions use these systems.',
  },
  {
    label: 'Aug 2025 – Present', title: 'Peer Reviewer, Springer Nature',
    summary: 'Reviewing scholarship in Responsible AI, AI governance, philosophy of technology, and responsible innovation.',
    detail: 'The reviewing work spans how AI is governed, how technology shapes institutions, and what it means to innovate responsibly.',
  },
  {
    label: 'Community · West Africa pilot', title: '3600 Seconds of AI Ethics × Culture Lab',
    summary: 'Bringing researchers and practitioners together to discuss AI ethics, culture, and governance.',
    detail: 'The West Africa pilot focuses on the regional impact of AI and the role of culture in conversations about responsible adoption.',
  },
]

const contacts = [
  { label: 'EMAIL', text: 'anthony@tizeeconsults.com', href: 'mailto:anthony@tizeeconsults.com' },
  { label: 'PHONE', text: '+968 7644 2046', href: 'tel:+96876442046' },
  { label: 'LOCATION', text: 'Muscat, Oman (Open to relocation)' },
  { label: 'LINKEDIN', text: 'linkedin.com/in/anthony-akpan', href: 'https://www.linkedin.com/in/anthony-akpan' },
]

const cv = [
  'Anthony Anthony Akpan',
  'Founder · AI Builder · Researcher',
  ...contacts.map(({ text }) => text),
  '',
  'EXPERIENCE',
  ...experience.map(([date, place, role, summary]) => `${role} | ${place} | ${date}\n${summary}\n`),
  'SELECTED WORK',
  ...ventures.map(({ title, summary }) => `${title} — ${summary}`),
  '',
  'RESEARCH & PUBLICATIONS',
  ...research.map(({ label, title, summary }) => `${title} (${label}) — ${summary}`),
].join('\n')

function downloadCv() {
  const url = URL.createObjectURL(new Blob([cv], { type: 'text/plain;charset=utf-8' }))
  const link = document.createElement('a')
  link.href = url
  link.download = 'Anthony-Akpan-CV.txt'
  document.body.appendChild(link)
  link.click()
  link.remove()
  window.setTimeout(() => URL.revokeObjectURL(url), 1000)
}

const wrap = 'mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-16 xl:px-[120px]'
const sectionSpace = 'py-16 md:py-20 xl:py-[104px]'
const eyebrow = 'font-semi font-semibold text-[11px] leading-[14px] tracking-[.08em]'
const fieldLabel = 'font-semi font-semibold text-[10px] leading-[14px] tracking-[.08em] text-muted'
const sectionTitle = 'font-display font-bold text-[34px] leading-[1.18] tracking-[-.02em] md:text-[42px] md:leading-[50px]'
const cta = 'inline-flex min-h-[50px] items-center justify-center rounded-[6px] px-[26px] py-[14px] font-medium-face text-[14px] leading-5 font-medium transition-colors'

function Heading({ label, children, dark = false }: { label: string; children: React.ReactNode; dark?: boolean }) {
  return (
    <>
      <p className={`${eyebrow} ${dark ? 'text-dark-accent' : 'text-accent'}`}>{label}</p>
      <h2 className={sectionTitle}>{children}</h2>
    </>
  )
}

function Portrait() {
  const [failed, setFailed] = useState(false)
  return (
    <figure className="flex w-full max-w-[440px] flex-col gap-4">
      <div className="relative aspect-[11/14] overflow-hidden rounded-lg border border-line bg-[#e5e9ec]">
        {failed ? (
          <p className="grid h-full place-items-center p-5 text-center text-copy">Portrait of Anthony Akpan unavailable.</p>
        ) : (
          <img className="absolute inset-0 h-full w-full object-cover" src="/assets/e56d2dac0360277d.png" alt="Anthony Akpan in a blue suit and glasses" width={800} height={800} onError={() => setFailed(true)} />
        )}
      </div>
      <figcaption className="flex items-center gap-2.5 font-medium-face text-[13px] leading-[18px] font-medium text-copy">
        <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-[#33b873]" />
        Currently building Tizee AI Ops
      </figcaption>
    </figure>
  )
}

export default function App() {
  const [detail, setDetail] = useState<Detail | null>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const opener = useRef<HTMLButtonElement | null>(null)

  function openDetail(item: Detail, trigger: HTMLButtonElement) {
    opener.current = trigger
    setDetail(item)
    dialog.current?.showModal()
  }

  return (
    <div id="top" className="min-h-dvh bg-paper text-ink">
      <header className={`${wrap} flex flex-wrap items-center justify-between gap-x-8 gap-y-1 py-3 sm:py-[18px]`}>
        <a href="#top" className="inline-flex min-h-11 items-center gap-2.5 font-display text-[20px] leading-6 font-bold tracking-[-.01em]">
          Anthony Akpan <span aria-hidden="true" className="size-1.5 rounded-full bg-accent" />
        </a>
        <nav aria-label="Portfolio sections" className="flex flex-wrap gap-x-4 sm:gap-x-7">
          {sections.map((name) => (
            <a key={name} href={`#${name.toLowerCase()}`} className="inline-flex min-h-11 items-center font-medium-face text-[14px] leading-5 font-medium text-copy hover:text-ink hover:underline hover:underline-offset-4">
              {name}
            </a>
          ))}
        </nav>
      </header>

      <main>
        <section aria-labelledby="hero-title" className={`${wrap} grid items-start gap-10 pt-9 pb-14 md:grid-cols-[minmax(0,1fr)_minmax(0,36.6667%)] md:gap-10 md:pt-[72px] md:pb-[88px] xl:gap-[72px]`}>
          <div className="flex min-w-0 flex-col items-start gap-7 md:pt-5">
            <p className={`${eyebrow} flex items-center gap-2.5 text-accent`}>
              <span aria-hidden="true" className="h-0.5 w-7 shrink-0 rounded bg-accent" />
              FOUNDER · AI BUILDER · RESEARCHER
            </p>
            <h1 id="hero-title" className="font-display text-[clamp(2.25rem,4.45vw,4rem)] leading-[1.125] font-bold tracking-[-.03em]">
              Building practical AI<br className="hidden xl:block" />{' '}for real-world<br className="hidden xl:block" />{' '}operations.
            </h1>
            <p className="font-normal-face text-[18px] leading-[31px] text-copy">
              I'm Anthony Anthony Akpan — founder of Tizee AI Ops, building workflow technology that helps organisations coordinate people, tools, and AI. My work sits at the intersection of product, research, and responsible AI governance.
            </p>
            <div className="flex flex-wrap gap-3.5 pt-2">
              <a href="#ventures" className={`${cta} bg-ink text-white hover:bg-[#383835]`}>View my work</a>
              <a href="#research" className={`${cta} border border-ink/25 hover:bg-[#efede7]`}>Read my research</a>
              <button type="button" onClick={downloadCv} className={`${cta} cursor-pointer border border-ink/25 hover:bg-[#efede7]`}>Download my CV</button>
            </div>
            <dl className="flex flex-wrap gap-x-10 gap-y-4 pt-3 md:pt-5">
              {facts.map(([label, value]) => (
                <div key={label} className="flex flex-col gap-1.5">
                  <dt className={fieldLabel}>{label}</dt>
                  <dd className="font-medium-face text-[14px] leading-5 font-medium">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <Portrait />
        </section>

        <div className="bg-dark text-white">
          <div className={`${wrap} flex flex-wrap items-center justify-between gap-x-12 gap-y-6 py-9 xl:py-11`}>
            <p className="max-w-[760px] flex-[1_1_500px] font-medium-face text-[24px] leading-9 font-medium">
              I build systems that make AI useful, responsible, and grounded in real institutional needs.
            </p>
            <dl className="flex flex-wrap gap-8">
              {stats.map(([value, label]) => (
                <div key={label} className="flex flex-col gap-1">
                  <dt className="order-2 font-normal-face text-[12px] leading-4 text-[#b2b2ad]">{label}</dt>
                  <dd className="font-display text-[28px] leading-[34px] font-bold">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <section id="about" className={`${wrap} ${sectionSpace} grid items-start gap-8 md:grid-cols-[minmax(0,30%)_minmax(0,1fr)] xl:gap-[88px]`}>
          <div className="flex flex-col gap-4">
            <p className={`${eyebrow} text-accent`}>01 / ABOUT</p>
            <h2 className="max-w-[340px] font-display text-[34px] leading-[1.2] font-bold tracking-[-.02em] md:text-[40px] md:leading-[48px]">
              A builder with a<br className="hidden xl:block" />{' '}research mindset.
            </h2>
          </div>
          <div className="flex flex-col gap-[22px] font-normal-face text-[17px] leading-[30px] text-copy">
            <p>I’m a founder, researcher, and emerging technology leader focused on practical ways organisations can use and govern AI. With a background in Philosophy and ongoing studies in Computer Science, I bring both critical thinking and technical curiosity to the products I build.</p>
            <p>At Tizee AI Ops, I’m developing Tizee Flow — a workflow coordination product designed to help organisations manage enquiries, records, follow-ups, and AI-assisted operations with human oversight. I’m also leading discovery for Tizee PHC and Tizee EduOS, exploring how AI can support healthcare and education workflows responsibly.</p>
            <p>My research examines institutional responsibility for AI, especially in contexts where governance structures are still evolving. I’m interested in solutions that are not just innovative, but useful, accountable, and context-sensitive.</p>
          </div>
          <ul aria-label="Focus areas" className="grid gap-4 sm:grid-cols-2 md:col-span-2 lg:grid-cols-4">
            {focusAreas.map(([title, summary]) => (
              <li key={title} className="flex flex-col gap-2 rounded border border-line bg-white p-5">
                <h3 className="font-semi text-base font-semibold">{title}</h3>
                <p className="font-normal-face text-sm leading-6 text-copy">{summary}</p>
              </li>
            ))}
          </ul>
        </section>

        <section id="ventures" className="bg-white">
          <div className={`${wrap} ${sectionSpace} flex flex-col gap-8 xl:gap-12`}>
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div className="flex flex-col gap-3.5">
                <Heading label="02 / WHAT I'M BUILDING">Ventures &amp; products<br />in motion.</Heading>
              </div>
              <p className="max-w-[340px] font-normal-face text-[16px] leading-[26px] text-copy">Products and ventures shaped by real needs in operations, healthcare, education, and career mobility.</p>
            </div>
            <ul className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
              {ventures.map((item) => (
                <li key={item.title} className="group relative flex min-w-0 flex-col items-start gap-[18px] rounded border border-line bg-paper p-6 transition-colors hover:border-accent focus-within:border-accent xl:p-8">
                  <span className="rounded-full bg-[#faede8] px-[15px] py-[9px] font-medium-face text-[12px] leading-4 font-medium text-accent">{item.label}</span>
                  <h3 className="font-semi text-[26px] leading-[34px] font-semibold">
                    <button type="button" aria-haspopup="dialog" onClick={(event) => openDetail(item, event.currentTarget)} className="cursor-pointer text-left after:absolute after:inset-0 after:rounded focus-visible:after:outline-2 focus-visible:after:outline-offset-2 group-hover:underline group-hover:underline-offset-4">
                      {item.title}
                    </button>
                  </h3>
                  <p className="font-normal-face text-[15px] leading-[25px] text-copy">{item.summary}</p>
                  <p className="font-medium-face text-[12px] leading-[18px] font-medium text-muted">{item.stage}</p>
                </li>
              ))}
            </ul>
            <section aria-labelledby="workflow-title" className="rounded border border-line bg-paper p-6 xl:p-8">
              <h3 id="workflow-title" className="font-semi text-[22px] leading-8 font-semibold">Tizee Flow workflow preview</h3>
              <p className="mt-2 text-sm leading-6 text-copy">Explore the steps in an example enquiry. This preview does not process live requests.</p>
              <ol className="mt-5 grid gap-3 md:grid-cols-3">
                {workflow.map((step, index) => (
                  <li key={step.title} className="min-w-0">
                    <button type="button" aria-haspopup="dialog" onClick={(event) => openDetail(step, event.currentTarget)} className="flex min-h-11 w-full cursor-pointer flex-col items-start gap-2 rounded border border-line bg-white p-4 text-left hover:border-ink/50 hover:bg-[#efede7]">
                      <span className="font-medium-face text-xs leading-4 font-medium text-[#a13e25]">{index + 1} · {step.label}</span>
                      <span className="font-semi text-sm leading-5 font-semibold">{step.title}</span>
                    </button>
                  </li>
                ))}
              </ol>
            </section>
          </div>
        </section>

        <section id="experience" className={`${wrap} ${sectionSpace} flex flex-col gap-7 xl:gap-11`}>
          <Heading label="03 / EXPERIENCE">Where I've led,<br />built, and taught.</Heading>
          <ul className="divide-y divide-line">
            {experience.map(([date, place, role, summary]) => (
              <li key={role} className="grid gap-3 py-7 md:grid-cols-[minmax(0,23.3333%)_minmax(0,1fr)] md:gap-12">
                <div className="flex flex-col gap-1.5">
                  <p className="font-semi text-[13px] leading-[18px] font-semibold text-accent">{date}</p>
                  <p className="font-normal-face text-[14px] leading-[22px] text-muted">{place}</p>
                </div>
                <div className="flex min-w-0 flex-col gap-2">
                  <h3 className="font-semi text-[22px] leading-[30px] font-semibold">{role}</h3>
                  <p className="font-normal-face text-[15px] leading-[25px] text-copy">{summary}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section id="research" className="bg-dark text-white">
          <div className={`${wrap} ${sectionSpace} flex flex-col gap-7 xl:gap-11`}>
            <Heading label="04 / RESEARCH & PUBLICATIONS" dark>Thinking critically about<br />responsible AI.</Heading>
            <ul className="divide-y divide-white/[.12]">
              {research.map((item) => (
                <li key={item.title} className="group relative grid gap-3 py-7 md:grid-cols-[minmax(0,21.6667%)_minmax(0,1fr)] md:gap-10">
                  <p className="font-medium-face text-[12px] leading-[18px] font-medium text-dark-accent">{item.label}</p>
                  <div className="flex min-w-0 flex-col gap-2">
                    <h3 className="font-semi text-[20px] leading-[30px] font-semibold">
                      <button type="button" aria-haspopup="dialog" onClick={(event) => openDetail(item, event.currentTarget)} className="cursor-pointer text-left after:absolute after:inset-0 focus-visible:after:outline-2 focus-visible:after:outline-offset-2 group-hover:text-[#f5b39e] group-hover:underline group-hover:underline-offset-4">
                        {item.title}
                      </button>
                    </h3>
                    <p className="font-normal-face text-[14px] leading-6 text-[#b8b8b2]">{item.summary}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="contact" className={`${wrap} flex flex-col items-start gap-8 pt-16 pb-12 md:flex-row md:justify-between xl:gap-20 xl:pt-24 xl:pb-14`}>
          <div className="flex min-w-0 flex-1 flex-col gap-5">
            <p className={`${eyebrow} text-accent`}>05 / CONTACT</p>
            <h2 className="font-display text-[36px] leading-[1.2] font-bold tracking-[-.02em] xl:text-[48px] xl:leading-[58px]">
              Let’s build something<br className="hidden lg:block" />{' '}useful and responsible.
            </h2>
            <p className="max-w-[560px] font-normal-face text-[17px] leading-7 text-copy">Open to collaborations, research conversations, product partnerships, and opportunities across Europe and the Americas.</p>
          </div>
          <dl className="flex w-full max-w-fit flex-col gap-4 md:pt-10">
            {contacts.map(({ label, text, href }) => (
              <div key={label} className="relative flex flex-col gap-1">
                <dt className={fieldLabel}>{label}</dt>
                <dd className="font-normal-face text-[15px] leading-[22px] break-words">
                  {href ? <a className="after:absolute after:inset-x-0 after:-top-0.5 after:min-h-11 hover:underline hover:underline-offset-4 focus-visible:after:outline-2 focus-visible:after:outline-offset-2" href={href}>{text}</a> : text}
                </dd>
              </div>
            ))}
          </dl>
        </section>
      </main>

      <footer className={`${wrap} pt-6 pb-3`}>
        <div className="flex flex-wrap justify-between gap-x-6 gap-y-2 border-t border-line pt-5 font-normal-face text-[13px] leading-[18px] text-muted">
          <p>© {new Date().getFullYear()} Anthony Anthony Akpan</p>
          <p>Founder · AI Builder · Researcher</p>
        </div>
      </footer>

      <dialog
        ref={dialog}
        aria-labelledby="detail-title"
        onClick={(event) => { if (event.target === event.currentTarget) event.currentTarget.close() }}
        onClose={() => { setDetail(null); opener.current?.focus() }}
        className="m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-[560px] overflow-y-auto rounded-lg border border-line bg-paper p-0 text-ink shadow-xl backdrop:bg-dark/70"
      >
        {detail && (
          <div className="flex flex-col items-start gap-4 p-6 sm:p-9">
            <p className="font-medium-face text-sm font-medium text-[#a13e25]">{detail.label}</p>
            <h2 id="detail-title" className="font-display text-[28px] leading-tight font-bold tracking-[-.02em]">{detail.title}</h2>
            <p className="font-normal-face text-[16px] leading-7 text-copy">{detail.summary}</p>
            <p className="font-normal-face text-[16px] leading-7 text-copy">{detail.detail}</p>
            {detail.stage && <p className="font-medium-face text-sm font-medium text-copy">{detail.stage}</p>}
            <button type="button" autoFocus className={`${cta} mt-2 cursor-pointer bg-ink text-white hover:bg-[#383835]`} onClick={() => dialog.current?.close()}>Close</button>
          </div>
        )}
      </dialog>
    </div>
  )
}
