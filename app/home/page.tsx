import TerminalShell from '@/components/terminal-shell'
import React from 'react'

export default function HomePage() {
  return (
    <main className="home">
      <TerminalShell showHelpOnLoad />
    </main>
  )
}
