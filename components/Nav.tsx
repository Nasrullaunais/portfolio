'use client'

import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from 'framer-motion'
import { profile } from '@/data/profile'
import styles from './Nav.module.css'

const NAV_ITEMS = [
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'work', label: 'Work', href: '#work' },
  { id: 'stack', label: 'Stack', href: '#stack' },
  { id: 'open-source', label: 'Open source', href: '#open-source' },
  { id: 'contact', label: 'Contact', href: '#contact' },
]

interface NavProps {
  onOpenCommand: () => void
}

export function Nav({ onOpenCommand }: NavProps) {
  const prefersReducedMotion = useReducedMotion()
  const [scrolled, setScrolled] = useState(false)
  const [activeId, setActiveId] = useState<string>('experience')
  const [mobileOpen, setMobileOpen] = useState(false)

  const { scrollYProgress } = useScroll()
  const progressScale = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  })

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 18)

      const nearBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 48
      if (nearBottom) {
        setActiveId('contact')
        return
      }

      const offset = window.scrollY + 220
      let current = 'experience'
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id)
        if (el && el.offsetTop <= offset) {
          current = item.id
        }
      }
      setActiveId(current)
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`${styles.header} ${scrolled ? styles.headerScrolled : ''}`}>
      <motion.div
        className={styles.progressBar}
        style={{ scaleX: prefersReducedMotion ? scrollYProgress : progressScale }}
        aria-hidden="true"
      />

      <div className={`container ${styles.inner}`}>
        <a
          href="#top"
          className={styles.brand}
          onClick={() => setMobileOpen(false)}
        >
          <span className={styles.brandMark} aria-hidden="true" />
          <span className={styles.brandName}>{profile.name}</span>
        </a>

        <nav className={styles.desktopNav} aria-label="Primary navigation">
          <ul className={styles.navList}>
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id
              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className={`${styles.navLink} ${isActive ? styles.navLinkActive : ''}`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="activeNavPill"
                        className={styles.activePill}
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      />
                    )}
                    <span className={styles.navLinkText}>{item.label}</span>
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className={styles.actions}>
          <button
            type="button"
            className={styles.commandBtn}
            onClick={onOpenCommand}
            aria-label="Open quick search"
          >
            <span>Quick jump</span>
            <kbd className={styles.kbd}>K</kbd>
          </button>

          <a
            href={profile.cvUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.resumeLink}
          >
            Resume PDF
          </a>

          <button
            type="button"
            className={`${styles.menuButton} ${mobileOpen ? styles.menuButtonOpen : ''}`}
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            <span />
            <span />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className={styles.mobileSheet}
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
          >
            <nav className="container" aria-label="Mobile navigation">
              <ul className={styles.mobileList}>
                {NAV_ITEMS.map((item) => (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      className={styles.mobileLink}
                      onClick={() => setMobileOpen(false)}
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href={profile.cvUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.mobileResume}
                    onClick={() => setMobileOpen(false)}
                  >
                    Download CV (PDF)
                  </a>
                </li>
              </ul>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
