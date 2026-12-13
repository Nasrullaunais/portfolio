'use client'

import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { PROJECT_CATEGORIES, projects } from '@/data/projects'
import type { Project, ProjectCategory } from '@/data/projects'
import { ProjectVisual } from './ProjectVisual'
import styles from './WorkShowcase.module.css'

interface WorkShowcaseProps {
  onSelectProject: (projectId: string) => void
}

type FilterId = 'all' | ProjectCategory

const EASE = [0.16, 1, 0.3, 1] as const

export function WorkShowcase({ onSelectProject }: WorkShowcaseProps) {
  const prefersReducedMotion = useReducedMotion()
  const [filter, setFilter] = useState<FilterId>('all')

  const filteredProjects =
    filter === 'all'
      ? projects
      : projects.filter((project) => project.categories.includes(filter))

  const flagshipList = filteredProjects.filter((project) => project.featured)
  const secondaryList = filteredProjects.filter((project) => !project.featured)

  const countFor = (id: FilterId) =>
    id === 'all'
      ? projects.length
      : projects.filter((project) => project.categories.includes(id)).length

  const handleCardPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (prefersReducedMotion || e.pointerType !== 'mouse') return
    const rect = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--cx', `${e.clientX - rect.left}px`)
    e.currentTarget.style.setProperty('--cy', `${e.clientY - rect.top}px`)
  }

  const renderFlagshipCard = (project: Project, index: number) => {
    const isReversed = index % 2 === 1
    return (
      <motion.article
        key={project.id}
        layout
        data-trace="flagship"
        className={`${styles.flagshipCard} ${isReversed ? styles.flagshipReversed : ''}`}
        onPointerMove={handleCardPointerMove}
        initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.98 }}
        transition={{ duration: 0.45, ease: EASE }}
      >
        <div className={styles.flagshipVisual}>
          <ProjectVisual project={project} />
        </div>

        <div className={styles.flagshipCopy}>
          <div className={styles.metaRow}>
            <span className={styles.statusTag}>{project.status}</span>
            <span className={styles.yearTag}>{project.year}</span>
          </div>

          <h3 className={styles.projectTitle}>{project.title}</h3>
          <p className={styles.projectSubtitle}>{project.subtitle}</p>
          <p className={styles.projectSummary}>{project.summary}</p>

          <ul className={styles.proofList}>
            {project.proofPoints.map((point) => (
              <li key={point} className={styles.proofItem}>
                {point}
              </li>
            ))}
          </ul>

          <div className={styles.tagList}>
            {project.tags.map((tag) => (
              <span key={tag} className="tag">
                {tag}
              </span>
            ))}
          </div>

          <div className={styles.cardActions}>
            <button
              type="button"
              className="btn btnPrimary"
              onClick={() => onSelectProject(project.id)}
            >
              Inspect project
            </button>
            <a
              href={project.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btnSecondary"
            >
              Source code
            </a>
          </div>
        </div>
      </motion.article>
    )
  }

  return (
    <section id="work" className={styles.section}>
      <div className="container">
        <div className={styles.header} data-trace="work-header">
          <div>
            <h2 className={styles.heading}>Selected work</h2>
            <p className={styles.lede}>
              Click any project to open full screenshots, recorded walkthroughs, and architecture notes.
            </p>
          </div>

          <div className={styles.filterBar} role="tablist" aria-label="Filter projects by domain">
            {PROJECT_CATEGORIES.map((category) => {
              const active = filter === category.id
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  className={`${styles.filterButton} ${active ? styles.filterButtonActive : ''}`}
                  onClick={() => setFilter(category.id)}
                >
                  {active && (
                    <motion.span
                      layoutId="workFilterPill"
                      className={styles.filterPill}
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    />
                  )}
                  <span className={styles.filterLabel}>
                    {category.label}
                    <span className={styles.filterCount}>{countFor(category.id)}</span>
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        <AnimatePresence mode="popLayout">
          {flagshipList.length > 0 && (
            <div className={styles.flagshipStack}>
              {flagshipList.map((project, index) => renderFlagshipCard(project, index))}
            </div>
          )}
        </AnimatePresence>

        {secondaryList.length > 0 && (
          <div className={styles.secondaryBlock} data-trace="secondary">
            <div className={styles.secondaryHeader}>
              <h3 className={styles.secondaryHeading}>More shipped builds</h3>
              <span className={styles.secondaryHint}>Select a card to inspect media and architecture</span>
            </div>

            <div className={styles.secondaryGrid}>
              <AnimatePresence mode="popLayout">
                {secondaryList.map((project) => (
                  <motion.article
                    key={project.id}
                    layout
                    className={styles.secondaryCard}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97 }}
                    transition={{ duration: 0.4, ease: EASE }}
                  >
                    <button
                      type="button"
                      className={styles.secondaryHitbox}
                      onClick={() => onSelectProject(project.id)}
                      aria-label={`Inspect ${project.title}`}
                    >
                      <ProjectVisual project={project} compact />

                      <div className={styles.secondaryBody}>
                        <div className={styles.metaRow}>
                          <span className={styles.secondaryStatus}>{project.status}</span>
                          <span className={styles.yearTag}>{project.year}</span>
                        </div>

                        <h4 className={styles.secondaryTitle}>{project.title}</h4>
                        <p className={styles.secondarySummary}>{project.summary}</p>

                        <div className={styles.tagList}>
                          {project.tags.slice(0, 4).map((tag) => (
                            <span key={tag} className="tag">
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </button>

                    <div className={styles.secondaryFooter}>
                      <button
                        type="button"
                        className={styles.inspectInline}
                        onClick={() => onSelectProject(project.id)}
                      >
                        Open details
                      </button>
                      <a
                        href={project.links.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.sourceInline}
                      >
                        GitHub
                      </a>
                    </div>
                  </motion.article>
                ))}
              </AnimatePresence>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
