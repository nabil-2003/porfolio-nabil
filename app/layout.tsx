import CommandDock from '@/components/command-dock'
import type { Metadata } from 'next'
import { JetBrains_Mono } from 'next/font/google'
import React from 'react'

import './globals.css'

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Nabil • Terminal Portfolio',
  description: 'A terminal-inspired portfolio showcasing work, skills, and contact details.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={jetbrainsMono.className}>
        {children}
        <CommandDock />
      </body>
    </html>
  )
}
