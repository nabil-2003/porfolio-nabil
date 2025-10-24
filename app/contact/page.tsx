import Link from 'next/link'
import React from 'react'

const availability = [
  'Fractional engineering leadership for early-stage teams.',
  'Hands-on build sprints for product-market-fit experiments.',
  'Advisory sessions on developer experience or observability.',
]

const responseWindow = [
  { label: 'Timezone', value: 'UTC+1 (Rabat, Morocco)' },
  { label: 'Response', value: 'Within 48 hours on weekdays' },
  { label: 'Preferred', value: 'Context-rich briefs or loom walkthroughs' },
]

const socialLinks = [
  { label: 'Email', href: 'mailto:filalinabil010@gmail.com' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/nabil-filali-766681321' },
  { label: 'GitHub', href: 'https://github.com/nabil-2003' },
]

export default function ContactPage() {
  return (
    <main className="contact-terminal">
      <div className="contact-terminal__wrapper">
        <div className="terminal terminal--contact" aria-labelledby="contact-title">
          <header className="terminal__header">
            <div className="terminal__actions" aria-hidden>
              <span className="terminal__dot terminal__dot--red" />
              <span className="terminal__dot terminal__dot--amber" />
              <span className="terminal__dot terminal__dot--green" />
            </div>
            <span className="terminal__title">contact | session</span>
            <span className="terminal__title terminal__title--ghost" aria-hidden>
              contact | session
            </span>
          </header>

          <section className="terminal__screen contact-terminal__screen">
            <div className="terminal__hint-group">
              <p className="terminal__hint">Last login: Thu Oct 23 2025 - from 10.0.0.7</p>
              <p className="terminal__hint">
                Use the controls below to initiate contact or run{' '}
                <span className="terminal__command-token">cd /</span> to return home.
              </p>
            </div>

            <header className="contact-terminal__intro">
              <p className="contact-terminal__eyebrow">command // contact</p>
              <h1 id="contact-title" className="contact-terminal__title">
                Open a new session
              </h1>
              <p className="contact-terminal__lede">
                Supply context, timelines, and access needs. Hop back to{' '}
                <Link href="/projects" className="contact-terminal__link">
                  projects
                </Link>{' '}
                or{' '}
                <a
                  href="https://github.com/nabil-2003"
                  className="contact-terminal__link"
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub
                </a>{' '}
                if you need additional reference points before reaching out.
              </p>
              <div className="contact-terminal__socials" role="list">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    className="contact-terminal__social-link"
                    target={social.href.startsWith('http') ? '_blank' : undefined}
                    rel={social.href.startsWith('http') ? 'noreferrer' : undefined}
                  >
                    {social.label}
                  </a>
                ))}
              </div>
            </header>

            <div className="contact-terminal__grid">
              <section className="contact-terminal__panel" aria-labelledby="contact-availability">
                <h2 id="contact-availability">How we can collaborate</h2>
                <ul className="contact-terminal__list">
                  {availability.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>

              <section className="contact-terminal__panel" aria-labelledby="contact-response">
                <h2 id="contact-response">Response playbook</h2>
                <dl className="contact-terminal__details">
                  {responseWindow.map((item) => (
                    <div key={item.label} className="contact-terminal__detail">
                      <dt>{item.label}</dt>
                      <dd>{item.value}</dd>
                    </div>
                  ))}
                </dl>
              </section>
            </div>

            <form
              className="contact-terminal__form"
              action="mailto:filalinabil010@gmail.com"
              method="post"
              encType="text/plain"
            >
              <label htmlFor="contact-message" className="contact-terminal__label">
                Contact field
              </label>
              <textarea
                id="contact-message"
                name="message"
                className="contact-terminal__textarea"
                placeholder="Draft your brief here — goals, team size, timeline, and links."
                rows={6}
              />
              <div className="contact-terminal__form-actions">
                <button type="submit" className="contact-terminal__button">
                  Send via email client
                </button>
              </div>
            </form>
          </section>
        </div>
      </div>
    </main>
  )
}
