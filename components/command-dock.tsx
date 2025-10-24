'use client'

import { usePathname } from 'next/navigation'
import React from 'react'

import TerminalShell from './terminal-shell'

export default function CommandDock() {
  const pathname = usePathname()

  if (pathname === '/' || pathname === '/home') {
    return null
  }

  return <TerminalShell key={pathname} variant="compact" />
}
