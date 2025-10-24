'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'

import {
  CONTACT_LINKS,
  DIRECTORY_LISTING,
  FOCUS_LINES,
  GITHUB_LINKS,
  PROJECT_LINES,
  STACK_LINES,
  WHOAMI_LINES,
} from './terminal-content'

export type TerminalEntry = {
  prompt: string
  command?: string
  output?: Array<React.ReactNode>
}

type TerminalShellProps = {
  initialHistory?: TerminalEntry[]
  variant?: 'full' | 'compact'
  showHelpOnLoad?: boolean
}

type CommandResult = {
  lines?: Array<React.ReactNode>
  suppressHistory?: boolean
}

const TOP_COMMANDS: Array<{ command: string; description: string }> = [
  { command: 'help', description: 'List the top commands with usage hints.' },
  { command: 'whoami', description: 'Learn about Nabil and current work.' },
  { command: 'stack', description: 'Show the current engineering stack.' },
  { command: 'focus', description: 'Reveal 2025 exploration themes.' },
  { command: 'projects', description: 'Review highlighted case studies.' },
  { command: 'contact', description: 'Open communication channels.' },
  { command: 'ls', description: 'List available directories.' },
  { command: 'pwd', description: 'Print the current location.' },
  { command: 'cd <dir>', description: 'Navigate to home, projects, or contact.' },
]

const ROUTE_ALIASES: Record<string, string> = {
  '/': '/',
  home: '/',
  '~': '/',
  projects: '/projects',
  contact: '/contact',
}

function formatPrompt(pathname: string) {
  if (pathname === '/' || pathname.length === 0) {
    return 'nabil@portfolio:~$'
  }
  const cleaned = pathname.replace(/^\//, '')
  return `nabil@portfolio:~/${cleaned}$`
}

function resolveDirectory(target: string, pathname: string): string | null {
  if (!target || target === '/' || target === '~') {
    return '/'
  }

  if (target === '..') {
    if (pathname === '/' || pathname === '') {
      return '/'
    }
    const segments = pathname.split('/').filter(Boolean)
    segments.pop()
    return segments.length ? `/${segments.join('/')}` : '/'
  }

  const normalized = target.replace(/^\//, '').toLowerCase()
  return ROUTE_ALIASES[normalized] ?? null
}

function makeHelpLines() {
  const heading = 'Top commands (type one and press Enter):'
  const lines = TOP_COMMANDS.map((entry) => (
    <span key={entry.command}>
      <span className="terminal__command-token">{entry.command}</span> - {entry.description}
    </span>
  ))
  return [heading, ...lines]
}

const LAST_LOGIN = 'Last login: Thu Oct 23 2025 - from 127.0.0.1'

export default function TerminalShell({ initialHistory = [], variant = 'full', showHelpOnLoad = false }: TerminalShellProps) {
  const router = useRouter()
  const pathname = usePathname()
  const prompt = formatPrompt(pathname)
  const [history, setHistory] = useState<TerminalEntry[]>(() => (initialHistory.length > 0 ? [...initialHistory] : []))
  const [input, setInput] = useState('')
  const inputRef = useRef<HTMLInputElement | null>(null)
  const endRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    if (variant === 'full') {
      inputRef.current?.focus()
    }
  }, [variant])

  useEffect(() => {
    if (variant === 'full') {
      endRef.current?.scrollIntoView({ behavior: 'smooth' })
    }
  }, [history, variant])

  const helpLines = useMemo(() => makeHelpLines(), [])

  const runCommand = useCallback(
    (raw: string): CommandResult => {
      const trimmed = raw.trim()
      if (!trimmed) {
        return { lines: [] }
      }

      let normalized = trimmed.toLowerCase()
      if (normalized === 'who am i') {
        normalized = 'whoami'
      }
      if (normalized === 'commands') {
        normalized = 'help'
      }

      const [primary, ...rest] = normalized.split(/\s+/)

      switch (primary) {
        case 'clear':
          return { suppressHistory: true }
        case 'help':
          return { lines: helpLines }
        case 'whoami':
          return { lines: WHOAMI_LINES }
        case 'stack':
          return { lines: STACK_LINES }
        case 'focus':
          return { lines: FOCUS_LINES }
        case 'projects':
          return {
            lines: [
              ...PROJECT_LINES,
              <span key="projects-tip">
                More builds? Type <span className="terminal__command-token">cd projects</span> to open the projects directory.
              </span>,
            ],
          }
        case 'github':
          return {
            lines: [
              ...GITHUB_LINKS.map((link) => (
                <a key={link.label} href={link.href} className="terminal__link" target="_blank" rel="noreferrer">
                  {link.label}
                </a>
              )),
            ],
          }
        case 'contact':
          return {
            lines: [
              <span key="contact-page">
                Need to collaborate? Hop to <Link href="/contact" className="terminal__link">/contact</Link> or use the direct links below.
              </span>,
              ...CONTACT_LINKS.map((link) => (
                <a key={link.label} href={link.href} className="terminal__link" target="_blank" rel="noreferrer">
                  {link.label}
                </a>
              )),
            ],
          }
        case 'ls':
          return { lines: [DIRECTORY_LISTING.join('  ')] }
        case 'pwd': {
          const displayPath = pathname === '/' ? '/' : pathname
          return { lines: [displayPath] }
        }
        case 'cd': {
          const targetRaw = rest.join(' ')
          const resolved = resolveDirectory(targetRaw, pathname)
          if (!resolved) {
            return { lines: [`cd: no such file or directory: ${targetRaw || ''}`] }
          }
          if (resolved !== pathname) {
            router.push(resolved)
          }
          return { lines: [`Navigating to ${resolved || '/'}`] }
        }
        case 'home': {
          if (pathname !== '/') {
            router.push('/')
          }
          return { lines: ['Navigating to /'] }
        }
        default: {
          if (normalized.startsWith('focus')) {
            return { lines: FOCUS_LINES }
          }
          if (normalized.startsWith('stack')) {
            return { lines: STACK_LINES }
          }
          if (normalized.startsWith('projects')) {
            return { lines: PROJECT_LINES }
          }
          if (normalized.startsWith('github')) {
            return {
              lines: [
                ...GITHUB_LINKS.map((link) => (
                  <a key={link.label} href={link.href} className="terminal__link" target="_blank" rel="noreferrer">
                    {link.label}
                  </a>
                )),
              ],
            }
          }
          if (normalized.startsWith('contact')) {
            return {
              lines: [
                <span key="contact-page-inline">
                  Need to collaborate? Hop to <Link href="/contact" className="terminal__link">/contact</Link> or use the direct links below.
                </span>,
                ...CONTACT_LINKS.map((link) => (
                  <a key={link.label} href={link.href} className="terminal__link" target="_blank" rel="noreferrer">
                    {link.label}
                  </a>
                )),
              ],
            }
          }
          return {
            lines: [`Command not found: ${trimmed}. Type help to list the top commands.`],
          }
        }
      }
    },
    [helpLines, pathname, router]
  )

  useEffect(() => {
    if (!showHelpOnLoad) {
      return
    }
    if (history.length > 0) {
      return
    }
    const result = runCommand('help')
    setHistory([{ prompt, command: 'help', output: result.lines ?? [] }])
  }, [history.length, prompt, runCommand, showHelpOnLoad])

  const handleSubmit = useCallback(
    (event: React.FormEvent<HTMLFormElement>) => {
      event.preventDefault()
      const currentInput = input.trim()
      if (!currentInput) {
        return
      }
      const result = runCommand(currentInput)
      setInput('')

      if (result?.suppressHistory) {
        setHistory([])
        return
      }

      const lines = result?.lines ?? []
      setHistory((prev) => [...prev, { prompt, command: currentInput, output: lines }])
    },
    [input, prompt, runCommand]
  )

  const renderHistoryEntry = useCallback(
    (entry: TerminalEntry, index: number) => (
      <article key={`${entry.command ?? 'output'}-${index}`} className="terminal__block">
        <div className="terminal__input">
          <span className="terminal__prompt">{entry.prompt}</span>
          {entry.command && <span className="terminal__command">{entry.command}</span>}
        </div>
        {entry.output && entry.output.length > 0 && (
          <div className="terminal__output" role="status">
            {entry.output.map((line, lineIndex) => (
              <div key={lineIndex} className="terminal__output-line">
                {line}
              </div>
            ))}
          </div>
        )}
      </article>
    ),
    []
  )

  if (variant === 'compact') {
    const compactHistory = history.length > 0 ? history : []

    return (
      <aside className="command-dock" aria-label="Command interface">
        <div className="command-dock__history" role="log" aria-live="polite">
          {compactHistory.length === 0 ? (
            <div className="command-dock__placeholder">
              Type <span className="terminal__command-token">help</span> to list commands or <span className="terminal__command-token">cd /</span> to return home.
            </div>
          ) : (
            compactHistory.slice(-5).map((entry, index) => (
              <div key={`${entry.command ?? 'entry'}-${index}`} className="command-dock__entry">
                <div className="command-dock__line">
                  <span className="command-dock__prompt">{entry.prompt}</span>
                  {entry.command && <span className="command-dock__command">{entry.command}</span>}
                </div>
                {entry.output && entry.output.length > 0 && (
                  <div className="command-dock__output">
                    {entry.output.map((line, lineIndex) => (
                      <div key={lineIndex} className="command-dock__output-line">
                        {line}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))
          )}
        </div>

        <form className="command-dock__form" onSubmit={handleSubmit}>
          <label htmlFor="command-dock-input" className="sr-only">
            Command input
          </label>
          <span className="command-dock__prompt">{prompt}</span>
          <input
            id="command-dock-input"
            ref={inputRef}
            value={input}
            onChange={(event) => setInput(event.target.value)}
            className="command-dock__input"
            placeholder="Type a command, e.g. cd projects"
            autoComplete="off"
          />
        </form>
      </aside>
    )
  }

  return (
    <div className="terminal">
      <header className="terminal__header">
        <div className="terminal__actions">
          <span className="terminal__dot terminal__dot--red" aria-hidden />
          <span className="terminal__dot terminal__dot--amber" aria-hidden />
          <span className="terminal__dot terminal__dot--green" aria-hidden />
        </div>
        <span className="terminal__title">portfolio | terminal</span>
        <span className="terminal__title terminal__title--ghost" aria-hidden>
          portfolio | terminal
        </span>
      </header>

      <section className="terminal__screen" aria-label="Terminal window">
        <div className="terminal__hint-group">
          <p className="terminal__hint">{LAST_LOGIN}</p>
          <p className="terminal__hint">
            Type <span className="terminal__command-token">help</span> for the top commands or{' '}
            <span className="terminal__command-token">cd projects</span> to change directories.
          </p>
        </div>

        <div className="terminal__history" role="log" aria-live="polite">
          {history.map((entry, index) => renderHistoryEntry(entry, index))}
          <div ref={endRef} />
        </div>

        <form className="terminal__form" onSubmit={handleSubmit}>
          <label htmlFor="terminal-input" className="sr-only">
            Command input
          </label>
          <span className="terminal__prompt">{prompt}</span>
          <input
            id="terminal-input"
            ref={inputRef}
            value={input}
            onChange={(event) => setInput(event.target.value)}
            className="terminal__textfield"
            placeholder="Type a command, e.g. help"
            autoComplete="off"
          />
        </form>
      </section>
    </div>
  )
}
