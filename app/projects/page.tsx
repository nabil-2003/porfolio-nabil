import Link from 'next/link'
import ProjectGallery from '@/components/project-gallery'
import React from 'react'

type Project = {
  id: string
  title: string
  description: string
  tech: string[]
  repo: string
  gallery: Array<{
    src: string
    alt: string
  }>
}

const projects: Project[] = [
  {
    id: '01',
    title: 'Project Manager',
    description: `A cross-platform workspace that aligns distributed teams with real-time project visibility.
Task management, communication, and resource planning ship together so squads stay synchronized across devices.`,
    tech: ['React', 'React Native', 'Express.js', 'Redux Toolkit', 'MongoDB', 'Node.js', 'Socket.IO', 'RESTful API'],
    repo: 'https://github.com/nabil-2003/projectmanager',
    gallery: [
      { src: '/media/manager1.png', alt: 'Project Manager dashboard overview' },
      { src: '/media/manager2.png', alt: 'Project Manager kanban workflow' },
      { src: '/media/manager3.png', alt: 'Project Manager roadmap view' },
      { src: '/media/manager4.png', alt: 'Project Manager onboarding sequence' },
      { src: '/media/manager5.png', alt: 'Project Manager analytics timeline' },
    ],
  },
  {
    id: '02',
    title: 'BuildYourBody',
    description: `An AI-powered fitness companion that personalizes macros, sessions, and accountability loops.
Members receive dynamic workout plans, video form cues, and progress recaps that adapt every week.`,
    tech: ['React', 'Node.js', 'MongoDB', 'Express.js'],
    repo: 'https://github.com/nabil-2003/buildYourBodyFinal',
    gallery: [
      { src: '/media/b1.png', alt: 'BuildYourBody onboarding flow' },
      { src: '/media/b2.png', alt: 'BuildYourBody workout library' },
      { src: '/media/b3.png', alt: 'BuildYourBody progress analytics' },
      { src: '/media/b4.png', alt: 'BuildYourBody AI coaching chat' },
      { src: '/media/b5.png', alt: 'BuildYourBody nutrition planner' },
      { src: '/media/b6.png', alt: 'BuildYourBody member dashboard' },
    ],
  },
  {
    id: '03',
    title: 'Smart Agriculture Monitoring & Alert System',
    description: `An IoT control plane for farm operators that monitors soil, weather, and irrigation health around the clock.
Alerting, forecasting, and mobile dashboards help teams react before yields are impacted.`,
  tech: ['FastAPI', 'Spring Boot', 'Java RMI', 'SOAP Services', 'RESTful API', 'MySQL', 'React Native'],
  repo: '#',
    gallery: [
      { src: '/media/t1.png', alt: 'Smart agriculture telemetry dashboard' },
      { src: '/media/t2.png', alt: 'Smart agriculture alert center' },
      { src: '/media/t3.png', alt: 'Smart agriculture device status board' },
    ],
  },
  {
    id: '04',
    title: 'Clothing Store',
    description: `A modern e-commerce experience for boutique retailers with curated product collections and secure checkout.
Customers browse adaptive storefronts, manage wishlists, and track orders in real time.`,
    tech: ['FastAPI', 'Spring Boot', 'Next.js', 'Tailwind CSS', 'MySQL'],
    repo: '#',
    gallery: [
      { src: '/media/s1.png', alt: 'Clothing Store landing hero' },
      { src: '/media/s2.png', alt: 'Clothing Store product grid' },
      { src: '/media/s3.png', alt: 'Clothing Store product detail modal' },
      { src: '/media/s4.png', alt: 'Clothing Store authentication flow' },
      { src: '/media/s5.png', alt: 'Clothing Store cart summary' },
    ],
  },

  {
    id: '05',
    title: 'Planless Dashboard',
    description: `An operational analytics hub that surfaces squad throughput, roadmap drift, and workload risk in one place.
Insights sync directly from delivery tools so leadership can rebalance work in minutes.`,
    tech: ['Next.js', 'Redux Toolkit', 'Tailwind CSS', 'TypeScript'],
    repo: 'https://github.com/nabil-2003/planless',
    gallery: [
  { src: '/media/p1.png', alt: 'Planless Dashboard portfolio overview' },
  { src: '/media/p2.png', alt: 'Planless Dashboard initiative drilldown' },
  { src: '/media/p3.png', alt: 'Planless Dashboard load distribution' },
  { src: '/media/p4.png', alt: 'Planless Dashboard risk burndown' },
  { src: '/media/p5.png', alt: 'Planless Dashboard sprint summary' },
    ],
  },
]

export default function ProjectsPage() {
  return (
    <main className="projects-page" aria-labelledby="projects-title">
      <header className="projects-hero">
        <p className="projects-hero__eyebrow">command // projects</p>
        <h1 id="projects-title" className="projects-hero__title">
          Case studies in rotation
        </h1>
        <p className="projects-hero__subtitle">
          Explore the build logs behind recent engagements. Use the terminal overlay or run{' '}
          <span className="terminal__command-token">cd /</span> to jump home,{' '}
          <a href="https://github.com/nabil-2003" className="projects-hero__link" target="_blank" rel="noreferrer">
            GitHub
          </a>{' '}
          for source, or{' '}
          <Link href="/contact" className="projects-hero__link">
            contact
          </Link>{' '}
          to open a new session.
        </p>
      </header>

      <section className="projects-grid">
        {projects.map((project) => (
          <article key={project.id} className="project-card">
            <div className="project-meta">
              <header className="project-meta__header">
                <span className="project-meta__badge">#{project.id}</span>
                {project.repo && project.repo !== '#' ? (
                  <a href={project.repo} className="project-meta__cta" target="_blank" rel="noreferrer">
                    Open repository
                  </a>
                ) : (
                  <span className="project-meta__cta project-meta__cta--disabled" aria-disabled="true">
                    Private build
                  </span>
                )}
              </header>
              <div className="project-meta__divider" aria-hidden />
              <div className="project-meta__copy">
                <h2 className="project-meta__title">{project.title}</h2>
                <p className="project-meta__description">{project.description}</p>
              </div>
              <div className="project-meta__tech">
                <span className="project-meta__tech-label">Stack</span>
                <ul className="project-meta__tech-list">
                  {project.tech.map((tool) => (
                    <li key={tool} className="project-meta__tech-chip">
                      {tool}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <ProjectGallery title={project.title} items={project.gallery} />
          </article>
        ))}
      </section>
    </main>
  )
}
