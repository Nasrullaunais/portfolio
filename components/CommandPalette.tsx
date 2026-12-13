'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { profile } from '@/data/profile'
import { projects } from '@/data/projects'
import styles from './CommandPalette.module.css'

interface CommandPaletteProps {
  open: boolean
  onClose: () => void
  onSelectProject: (projectId: string) => void
}

interface CommandItem {
  id: string
  group: string
  title: string
  hint: string
  keywords: string
  run: () => void
}

export function CommandPalette({
  open,
  onClose,
  onSelectProject,
}: CommandPaletteProps) {
  const prefersReducedMotion = useReducedMotion()
  const inputRef = useRef<HTMLInputElement>(null)
  const [query, setQuery] = useState('')
  const [activeIdx, setActiveIdx] = useState(0)
  const [copiedNotice, setCopiedNotice] = useState(false)

  const items: CommandItem[] = useMemo(() => {
    const projectItems: CommandItem[] = projects.map((project) => ({
      id: `project-${project.id}`,
      group: 'Projects',
      title: project.title,
      hint: project.subtitle,
      keywords: `${project.title} ${project.subtitle} ${project.tags.join(' ')}`.toLowerCase(),
      run: () => {
        onClose()
        onSelectProject(project.id)
      },
    }))

    const actionItems: CommandItem[] = [
      {
        id: 'action-cv',
        group: 'Actions',
        title: 'Download CV (PDF)',
        hint: 'Open resume in a new tab',
        keywords: 'cv resume pdf download',
        run: () => {
          window.open(profile.cvUrl, '_blank', 'noopener,noreferrer')
          onClose()
        },
      },
      {
        id: 'action-copy-email',
        group: 'Actions',
        title: 'Copy email address',
        hint: profile.email,
        keywords: 'email contact copy mail',
        run: () => {
          navigator.clipboard?.writeText(profile.email).catch(() => {})
          setCopiedNotice(true)
          setTimeout(() => {
            setCopiedNotice(false)
            onClose()
          }, 700)
        },
      },
      {
        id: 'action-github',
        group: 'Actions',
        title: 'Open GitHub profile',
        hint: 'github.com/Nasrullaunais',
        keywords: 'github code repos open source',
        run: () => {
          window.open(profile.links.github, '_blank', 'noopener,noreferrer')
          onClose()
        },
      },
      {
        id: 'action-linkedin',
        group: 'Actions',
        title: 'Open LinkedIn profile',
        hint: 'linkedin.com/in/nasrulla-unais',
        keywords: 'linkedin profile network',
        run: () => {
          window.open(profile.links.linkedin, '_blank', 'noopener,noreferrer')
          onClose()
        },
      },
    ]

    const navItems: CommandItem[] = [
      {
        id: 'nav-experience',
        group: 'Sections',
        title: 'Jump to Experience',
        hint: 'Genexo AI, Contract Software Developer (Aug 2026 - Present)',
        keywords: 'experience work genexo ai angular spring boot react lgtm grafana loki tempo mimir cicd docker nginx',
        run: () => {
          onClose()
          document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' })
        },
      },
      {
        id: 'nav-work',
        group: 'Sections',
        title: 'Jump to Selected work',
        hint: `All ${projects.length} builds and filters`,
        keywords: 'work projects portfolio ballerina carelanka turftap linklanka',
        run: () => {
          onClose()
          document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' })
        },
      },
      {
        id: 'nav-stack',
        group: 'Sections',
        title: 'Jump to Technical stack and education',
        hint: 'Languages, frameworks, LGTM monitoring, databases, SLIIT GPA',
        keywords: 'skills stack tech education gpa sliit aws angular react dotnet flutter rabbitmq liquibase grafana loki tempo mimir ballerina mysql openldap opentelemetry',
        run: () => {
          onClose()
          document.getElementById('stack')?.scrollIntoView({ behavior: 'smooth' })
        },
      },
      {
        id: 'nav-oss',
        group: 'Sections',
        title: 'Jump to Open source contributions',
        hint: 'WSO2 Ballerina PR, Hyprland fixes, and Android app',
        keywords: 'open source wso2 ballerina ldap hyprland linux oss',
        run: () => {
          onClose()
          document.getElementById('open-source')?.scrollIntoView({ behavior: 'smooth' })
        },
      },
      {
        id: 'nav-contact',
        group: 'Sections',
        title: 'Jump to Contact',
        hint: 'Email, CV, profiles',
        keywords: 'contact footer email',
        run: () => {
          onClose()
          document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
        },
      },
    ]

    return [...projectItems, ...actionItems, ...navItems]
  }, [onClose, onSelectProject])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return items
    return items.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.hint.toLowerCase().includes(q) ||
        item.keywords.includes(q),
    )
  }, [items, query])

  useEffect(() => {
    if (!open) return
    setQuery('')
    setActiveIdx(0)
    setCopiedNotice(false)
    const id = requestAnimationFrame(() => inputRef.current?.focus())
    return () => cancelAnimationFrame(id)
  }, [open])

  useEffect(() => {
    setActiveIdx(0)
  }, [query])

  useEffect(() => {
    if (!open) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        onClose()
        return
      }
      if (e.key === 'ArrowDown') {
        e.preventDefault()
        setActiveIdx((prev) => (filtered.length > 0 ? (prev + 1) % filtered.length : 0))
        return
      }
      if (e.key === 'ArrowUp') {
        e.preventDefault()
        setActiveIdx((prev) =>
          filtered.length > 0 ? (prev - 1 + filtered.length) % filtered.length : 0,
        )
        return
      }
      if (e.key === 'Enter' && filtered[activeIdx]) {
        e.preventDefault()
        filtered[activeIdx].run()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open, filtered, activeIdx, onClose])

  return (
    <AnimatePresence>
      {open && (
        <div
          className={styles.overlay}
          role="dialog"
          aria-modal="true"
          aria-label="Quick navigation"
        >
          <motion.div
            className={styles.backdrop}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={onClose}
          />

          <motion.div
            className={styles.dialog}
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className={styles.searchRow}>
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to a project, skill, or action..."
                className={styles.input}
                aria-label="Search portfolio"
              />
              <button type="button" className={styles.escBadge} onClick={onClose}>
                Esc
              </button>
            </div>

            {copiedNotice && (
              <div className={styles.notice}>Email copied to clipboard: {profile.email}</div>
            )}

            <div className={styles.list}>
              {filtered.length === 0 ? (
                <div className={styles.empty}>No matching projects or actions for &ldquo;{query}&rdquo;.</div>
              ) : (
                filtered.map((item, idx) => {
                  const active = idx === activeIdx
                  const showGroup = idx === 0 || filtered[idx - 1].group !== item.group
                  return (
                    <div key={item.id}>
                      {showGroup && <div className={styles.groupLabel}>{item.group}</div>}
                      <button
                        type="button"
                        className={`${styles.item} ${active ? styles.itemActive : ''}`}
                        onMouseEnter={() => setActiveIdx(idx)}
                        onClick={item.run}
                      >
                        <span className={styles.itemTitle}>{item.title}</span>
                        <span className={styles.itemHint}>{item.hint}</span>
                      </button>
                    </div>
                  )
                })
              )}
            </div>

            <div className={styles.footer}>
              <span>Use arrow keys to move, Enter to open</span>
              <span>Cmd/Ctrl + K</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
