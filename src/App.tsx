import { useEffect, useRef, useState } from 'react'
import AppFooter from './components/AppFooter'
import AppHeader from './components/AppHeader'
import MediaPro2 from './images/MediaPro.png'
import fyp from './images/fyp.png'
import icon from './images/icon.jpeg'
import miniChashitsu from './images/mini-chashitsu.png'
import upcomingImage from './images/upcoming.svg'

const workExperiences = [
  {
    company: 'Metricell Limited (UK)',
    role: 'Junior Software Developer',
    period: '02/2025 - Present',
    highlights: [
      'Build and support four production telecom analytics applications. Work with the project manager and international stakeholders to define requirements, diagnose production issues, and deliver tested releases.',
      'Created and improved 20+ SQL Server stored procedures for data processing, reporting, and application features.',
      'Standardised deployments and health checks with GitLab CI/CD, replacing manual release steps.',
      'Survey Analyser — Building an AI-assisted SmartTool V4 feature with .NET 10 and MCP to generate survey summaries and charts. The target is to cut time spent finding and plotting data by up to 80%.',
      'ANI Live Feed — Delivered an on-air reporting system in six weeks, giving engineers updated field-test results for download, upload, ping, and signal metrics.',
      'SmartBoard — Moved from hourly or daily data updates to 15-minute refreshes. Added expandable widgets and corrected display values.',
      'SmartNetwork — Built 10+ Survey and Aptus visualisation layers for datasets exceeding 100 million records, with legend controls for filtering categories and statuses.',
    ],
    technologies: 'C#, .NET, React, TypeScript, SQL Server, ClickHouse, domain-driven design, GitLab CI/CD, MCP',
  },
  {
    company: 'The Hongkong Electric Co. Ltd.',
    role: 'Solutions Analyst',
    period: '06/2021 - 08/2024',
    highlights: [
      'Designed and maintained REST APIs and full-stack features for enterprise web and mobile applications.',
      'Integrated WeChat Pay and Alipay into a shared backend payment service for Account-On-Line and the Corporate Mobile Application.',
      'Improved customer workflows, APIs, mobile features, and website performance. Coordinated testing and releases with business teams and vendors.',
    ],
    technologies: 'C#, .NET, React, SQL Server',
  },
  {
    company: 'The Hongkong Electric Co. Ltd.',
    role: 'Placement Trainee',
    period: '09/2019 - 05/2020',
    highlights: [
      'Built a React Native app and OCR automation for teams replacing conventional meters with smart meters. This reduced paperwork and manual data entry, and made records available to other departments sooner.',
    ],
    technologies: 'React Native, OCR',
  },
]

const skillGroups = [
  { title: 'Languages', skills: ['C#', 'TypeScript', 'JavaScript', 'SQL'] },
  { title: 'Web and mobile', skills: ['.NET', 'React', 'Redux', 'REST APIs', 'Domain-driven design', 'React Native', 'AngularJS'] },
  { title: 'Data and delivery', skills: ['ClickHouse', 'SQL Server', 'GitLab', 'Azure DevOps', 'CI/CD', 'TDD'] },
  { title: 'AI-assisted engineering', skills: ['MCP', 'Codex'] },
  { title: 'Tools', skills: ['Jira', 'Visual Studio', 'VS Code'] },
]

type Project = {
  title: string
  brief: string
  detail: string
  coverImage: string
  images: string[]
  link?: { href: string; label: string }
}

const projects: Project[] = [
  {
    title: 'Mini Chashitsu',
    brief: 'Japanese tea room prototype for Windows and Android.',
    detail:
      'Prepare and whisk matcha at your own pace, learn about tea ceremony tools, and relax in a tea room with watercolour visuals, ambient sound, and seasonal scenery.',
    coverImage: miniChashitsu,
    images: [],
    link: { href: 'https://kelvin0v0.itch.io/mini-chashitsu', label: 'View on itch.io' },
  },
  {
    title: 'Media Processor',
    brief: 'An application for handling images and videos.',
    detail:
      'Image and Video processing application with features like format conversion, resizing, and metadata extraction. Built with a React frontend and .NET backend, it provides a user-friendly interface for managing media files efficiently.',
    coverImage: MediaPro2,
    images: [],
  },
  {
    title: 'VibPay',
    brief: 'Mobile Peer-to-Peer Payment System based on Vibration.',
    detail:
      'The built-in vibrator and accelerometer on the phone are used to send and receive the information. The communication ensures the payment is conducted at a close distance.',
    coverImage: fyp,
    link: { href: 'https://ieeexplore.ieee.org/document/9589526', label: 'Read the IEEE paper' },
    images: [],
  },
  {
    title: 'MyAdventures',
    brief: 'Travel management and blog website',
    detail:
      'Upcoming project to build a travel management and blog website using React and .NET. The platform will allow users to share their travel experiences, manage itineraries, and connect with fellow travelers.',
    coverImage: upcomingImage,
    images: [],
  },
]

export default function App() {
  const [started, setStarted] = useState(false)
  const [activeExperience, setActiveExperience] = useState<number | null>(null)
  const contentRef = useRef<HTMLElement | null>(null)
  const experienceRefs = useRef<Array<HTMLLIElement | null>>([])

  useEffect(() => {
    const container = contentRef.current
    if (!container) return

    const updateActiveByPosition = () => {
      const containerRect = container.getBoundingClientRect()
      const triggerY = containerRect.top + container.clientHeight * 0.38
      let nextActive: number | null = null
      let bestDistance = Number.POSITIVE_INFINITY

      experienceRefs.current.forEach((element, index) => {
        if (!element) return
        const rect = element.getBoundingClientRect()
        const distance = Math.abs(rect.top - triggerY)

        if (distance < bestDistance) {
          bestDistance = distance
          nextActive = index
        }
      })

      setActiveExperience((prev) => (prev === nextActive ? prev : nextActive))
    }

    container.addEventListener('scroll', updateActiveByPosition, { passive: true })
    window.addEventListener('resize', updateActiveByPosition)
    updateActiveByPosition()

    return () => {
      container.removeEventListener('scroll', updateActiveByPosition)
      window.removeEventListener('resize', updateActiveByPosition)
    }
  }, [])

  useEffect(() => {
    if (!started) return
    const container = contentRef.current
    if (!container) return
    const timer = window.setTimeout(() => {
      container.dispatchEvent(new Event('scroll'))
    }, 220)
    return () => window.clearTimeout(timer)
  }, [started])

  return (
    <div className="relative h-screen w-full overflow-hidden bg-base-100 text-base-content">
      <section
        className="hero min-h-screen bg-gradient-to-br from-base-200 via-base-100 to-base-300"
        aria-hidden={started}
      >
        <div className="hero-content text-center">
          <div className="max-w-2xl space-y-6">
            <h1 className="text-5xl font-black leading-tight md:text-7xl">
              Hello, I&apos;m Kelvin.
              <br />
              Software Engineer
            </h1>
            <p className="text-lg opacity-80">
              I build production web, mobile, and data-driven applications with .NET, React, and TypeScript.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <button className="btn btn-primary btn-lg min-w-40" onClick={() => setStarted(true)}>
                My Portfolio
              </button>
              <a
                className="btn btn-outline btn-lg min-w-40"
                href="/Resume_Kelvin.pdf"
                download="Kelvin_Lau_Resume.pdf"
              >
                My Resume
              </a>
            </div>
          </div>
        </div>
      </section>

      <section
        ref={contentRef}
        className={`absolute left-0 top-full h-screen w-full overflow-y-auto bg-base-100 transition-transform duration-700 ease-in-out ${
          started ? '-translate-y-full' : 'translate-y-0'
        }`}
      >
        <AppHeader />

        <main className="mx-auto w-full max-w-6xl space-y-16 px-6 py-12 md:px-10">
          <section id="about" className="scroll-mt-24 grid items-start gap-6 md:grid-cols-2">
            <article className="card bg-base-200 shadow-md">
              <div className="avatar m-6">
                <div className="w-32 rounded-full">
                  <img src={icon} alt="Kelvin Lau" />
                </div>
              </div>
              <div className="card-body">
                <h2 className="card-title text-3xl">About Me</h2>
                <p>
                  I have 5+ years of software engineering experience across telecom monitoring and customer-facing platforms.
                  My work spans full-stack development, data platforms, CI/CD, and AI-assisted engineering.
                </p>
                <p>Eligible to work in the UK without visa sponsorship.</p>
              </div>
            </article>
            <article className="card bg-base-200 shadow-md">
              <div className="card-body gap-4">
                <h2 className="card-title text-3xl">Skills</h2>

                {skillGroups.map(({ title, skills }) => (
                  <div key={title}>
                    <h3 className="mb-2 font-semibold">{title}</h3>
                    <ul className="flex flex-wrap gap-2">
                      {skills.map((skill) => (
                        <li key={skill} className="badge badge-outline">{skill}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </article>
          </section>
          <section id="workExperience" className="scroll-mt-24">
            <h2 className="mb-6 text-3xl font-bold">Work Experience</h2>
            <div className="rounded-2xl border border-base-300 bg-base-200/70 p-4 md:p-6">
              <ul className="timeline timeline-snap-icon timeline-compact timeline-vertical w-full">
                {workExperiences.map((item, index) => {
                  const isExpanded = activeExperience === index
                  const isFirst = index === 0
                  const isLast = index === workExperiences.length - 1
                  return (
                    <li
                      key={`${item.company}-${item.period}`}
                      ref={(element) => {
                        experienceRefs.current[index] = element
                      }}
                      data-exp-index={index}
                      className="w-full"
                    >
                      {!isFirst ? <hr /> : null}
                      <div className="timeline-start text-xs font-semibold uppercase tracking-wide opacity-70">
                        {item.period}
                      </div>
                      <div className="timeline-middle">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 20 20"
                          fill="currentColor"
                          className={`h-5 w-5 ${
                            isExpanded ? 'text-primary' : 'text-base-content/40'
                          }`}
                        >
                          <path
                            fillRule="evenodd"
                            d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </div>
                      <div
                        className={`timeline-end timeline-box my-4 w-full rounded-xl border p-4 text-left transition-all ${
                          isExpanded
                            ? 'border-primary/40 bg-base-100 shadow-md'
                            : 'border-base-300 bg-base-100/70'
                        }`}
                        onClick={() => setActiveExperience(index)}
                      >
                        <p className="text-xs font-semibold uppercase tracking-wide opacity-70">
                          {item.period}
                        </p>
                        <h3 className="mt-1 text-lg font-semibold">{item.role}</h3>
                        <p className="text-sm opacity-80">{item.company}</p>

                        <div
                          className={`grid overflow-hidden transition-all duration-500 ease-in-out ${
                            isExpanded
                              ? 'mt-4 grid-rows-[1fr] border-t border-base-300 pt-4 opacity-100'
                              : 'grid-rows-[0fr] opacity-0'
                          }`}
                        >
                          <div className="space-y-3 overflow-hidden">
                            <ul className="list-disc space-y-2 pl-5 text-sm md:text-base">
                              {item.highlights.map((highlight) => (
                                <li key={highlight}>{highlight}</li>
                              ))}
                            </ul>
                             <div className="rounded-lg border border-base-300 bg-base-200/60 p-3">
                              <p className="text-sm font-semibold">Tech Stack</p>
                              <p className="text-sm opacity-80">{item.technologies}</p>
                            </div>
                            {/* <div className="grid gap-3 md:grid-cols-2">
                              {item.images.map((image, imageIndex) => (
                                <img
                                  key={`${item.role}-image-${imageIndex + 1}`}
                                  src={image}
                                  alt={`${item.role} screenshot ${imageIndex + 1}`}
                                  className={`h-56 w-full rounded-xl object-cover ${
                                    image === hke1Image ? 'object-[50%_82%]' : ''
                                  }`}
                                />
                              ))}
                            </div> */}
                           
                          </div>
                        </div>
                        {!isExpanded ? (
                          <p className="mt-3 text-sm text-primary">Expands at scroll position</p>
                        ) : null}
                      </div>
                      {!isLast ? <hr /> : null}
                    </li>
                  )
                })}
              </ul>
            </div>
          </section>
          <section id="projects" className="scroll-mt-24">
            <h2 className="mb-6 text-3xl font-bold">Featured Projects</h2>
            <div className="space-y-5">
              {projects.map((project) => {
                return (
                  <article
                    key={project.title}
                    className="card bg-base-200 shadow-md"
                  >
                    <div className="card-body">
                      <div className="flex flex-col gap-4 md:flex-row">
                        <img
                          src={project.coverImage}
                          alt={`${project.title} preview`}
                          className="h-48 w-full rounded-xl object-cover md:h-40 md:w-64"
                        />
                        <div className="flex-1">
                          <h3 className="card-title">{project.title}</h3>
                          <p className="mt-1 text-sm opacity-80">{project.brief}</p>
                          <div className="mt-3 space-y-3">
                            <p className="text-sm">{project.detail}</p>
                            {project.link && (
                              <a
                                className="btn btn-primary btn-sm"
                                href={project.link.href}
                                target="_blank"
                                rel="noreferrer"
                              >
                                {project.link.label}
                              </a>
                            )}
                            <div className="grid gap-3 sm:grid-cols-2">
                              {project.images.map((image, imageIndex) => (
                                <img
                                  key={`${project.title}-detail-${imageIndex + 1}`}
                                  src={image}
                                  alt={`${project.title} detail ${imageIndex + 1}`}
                                  className="h-40 w-full rounded-lg object-cover"
                                />
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </article>
                )
              })}
            </div>
          </section>

          <section id="education" className="scroll-mt-24">
            <h2 className="mb-6 text-3xl font-bold">Education</h2>
            <article className="card bg-base-200 shadow-md">
              <div className="card-body">
                <h3 className="card-title">City University of Hong Kong</h3>
                <p>Bachelor of Computer Science, Second Class Honours (Upper Division), July 2021</p>
                <p>Final-year project published by IEEE: Mobile Proximity Channel Using Vibration.</p>
                <p>Cantonese (native), Mandarin (fluent), and English (fluent).</p>
              </div>
            </article>
          </section>

          <section id="contact" className="scroll-mt-24 card bg-primary text-primary-content shadow-md">
            <div className="card-body">
              <h2 className="card-title text-3xl">Let&apos;s Work Together</h2>
              <p>
               Open to software engineering opportunities. I’m interested in full-time roles, freelance work, and collaborative projects. Let’s connect and build something impactful.
              </p>
              <div className="card-actions">
                <a className="btn" href="mailto:k@psi.tv">
                  Contact Me
                </a>
                <a className="btn" href="/Resume_Kelvin.pdf" download="Kelvin_Lau_Resume.pdf">
                  Download Resume
                </a>
              </div>
               
            </div>
          </section>
        </main>

        <AppFooter />
      </section>
      {/* <ChatWidget /> */}
    </div>
  )
}
