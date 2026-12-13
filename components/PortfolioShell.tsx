'use client'

import { useEffect, useRef, useState } from 'react'
import { Nav } from './Nav'
import { Hero } from './Hero'
import { FactLedger } from './FactLedger'
import { Experience } from './Experience'
import { WorkShowcase } from './WorkShowcase'
import { Skills } from './Skills'
import { OpenSource } from './OpenSource'
import { Footer } from './Footer'
import { ProjectDrawer } from './ProjectDrawer'
import { CommandPalette } from './CommandPalette'
import { ScrollTrace } from './ScrollTrace'

export function PortfolioShell() {
  const mainRef = useRef<HTMLElement>(null)
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null)
  const [commandOpen, setCommandOpen] = useState(false)

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setCommandOpen((prev) => !prev)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  return (
    <>
      <div className={`pageShell ${selectedProjectId ? 'pageShellDimmed' : ''}`}>
        <Nav onOpenCommand={() => setCommandOpen(true)} />
        <main ref={mainRef} className="mainStage">
          <ScrollTrace containerRef={mainRef} />
          <Hero onSelectProject={setSelectedProjectId} />
          <FactLedger />
          <Experience />
          <WorkShowcase onSelectProject={setSelectedProjectId} />
          <Skills onSelectProject={setSelectedProjectId} />
          <OpenSource />
          <Footer />
        </main>
      </div>

      <ProjectDrawer
        projectId={selectedProjectId}
        onClose={() => setSelectedProjectId(null)}
        onSelectProject={setSelectedProjectId}
      />

      <CommandPalette
        open={commandOpen}
        onClose={() => setCommandOpen(false)}
        onSelectProject={setSelectedProjectId}
      />
    </>
  )
}

