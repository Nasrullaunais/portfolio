'use client'

import { useState, useEffect } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { featuredProjects } from '@/data/projects'
import type { Project } from '@/data/projects'
import styles from './FeaturedProjects.module.css'

function ProjectScreens({ project }: { project: Project }) {
  const [zoomedImg, setZoomedImg] = useState<string | null>(null)
  const hasScreens = project.screenshots.length > 0

  useEffect(() => {
    if (!zoomedImg) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setZoomedImg(null)
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [zoomedImg])

  if (!hasScreens) {
    return (
      <div className={styles.screenEmpty}>
        <div className={styles.screenEmptyBrowser}>
          <div className={styles.screenEmptyBar}>
            <span /><span /><span />
          </div>
          <div className={styles.screenEmptyBody}>
            <span className={styles.screenEmptyLabel}>{project.title}</span>
            <span className={styles.screenEmptyHint}>Screenshots in repo</span>
          </div>
        </div>
      </div>
    )
  }

  return (
    <>
      <div className={styles.screenStack}>
        {project.screenshots.slice(0, 4).map((src, i) => (
          <button
            key={i}
            className={styles.screenItem}
            onClick={() => setZoomedImg(src)}
            aria-label={`Open ${project.title} screenshot ${i + 1}`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={src} alt={`${project.title} screenshot ${i + 1}`} loading="lazy" />
          </button>
        ))}
      </div>

      {zoomedImg && (
        <div
          className={styles.lightbox}
          onClick={() => setZoomedImg(null)}
          role="dialog"
          aria-modal="true"
        >
          <button
            className={styles.lightboxClose}
            onClick={() => setZoomedImg(null)}
            aria-label="Close"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={zoomedImg} alt="" className={styles.lightboxImg} />
        </div>
      )}
    </>
  )
}

interface RowProps {
  project: Project
  index: number
}

function ProjectRow({ project, index }: RowProps) {
  const prefersReducedMotion = useReducedMotion()
  const num = String(index + 1).padStart(2, '0')

  return (
    <motion.article
      className={styles.row}
      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
      whileInView={prefersReducedMotion ? {} : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className={styles.rowNumber}>
        <span className={styles.rowNumberText}>{num}</span>
        <span className={styles.rowNumberLine} aria-hidden="true" />
      </div>

      <div className={styles.rowContent}>
        <div className={styles.rowHeader}>
          <div className={styles.rowTitleGroup}>
            <span className={styles.rowEyebrow}>{project.description}</span>
            <h2 className={styles.rowTitle}>{project.title}</h2>
          </div>
          <div className={styles.rowLinks}>
            {project.links.github && (
              <a
                href={project.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.rowLink}
              >
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                </svg>
                <span>Code</span>
              </a>
            )}
            {project.links.demo && (
              <a
                href={project.links.demo}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.rowLink}
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                  <polyline points="15 3 21 3 21 9" />
                  <line x1="10" y1="14" x2="21" y2="3" />
                </svg>
                <span>Demo</span>
              </a>
            )}
            {project.links.playStore && (
              <a
                href={project.links.playStore}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.rowLink}
              >
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M3 20.5v-17c0-.59.34-1.11.84-1.35L13.69 12l-9.85 10.35c-.5-.24-.84-.76-.84-1.35zm13.81-5.38L6.05 21.34l8.49-8.49 2.27 2.27zm3.35-4.31c.34.27.59.69.59 1.19s-.22.9-.57 1.18l-2.29 1.32-2.5-2.5 2.5-2.5 2.27 1.31zM6.05 2.66l10.76 6.22-2.27 2.27L6.05 2.66z" />
                </svg>
                <span>Play Store</span>
              </a>
            )}
          </div>
        </div>

        <p className={styles.rowSummary}>{project.summary}</p>

        <div className={styles.rowTags}>
          {project.tags.map(tag => (
            <span key={tag} className="tag">{tag}</span>
          ))}
        </div>

        {project.bullets.length > 0 && (
          <ul className={styles.rowBullets}>
            {project.bullets.map((bullet, i) => (
              <li key={i}>{bullet}</li>
            ))}
          </ul>
        )}
      </div>

      <div className={styles.rowMedia}>
        <ProjectScreens project={project} />
      </div>
    </motion.article>
  )
}

export default function FeaturedProjects() {
  return (
    <section className={styles.section}>
      <header className={styles.sectionHeader}>
        <span className="eyebrow eyebrow--accent">SELECTED WORK · {featuredProjects.length} PROJECTS</span>
        <h2 className={styles.sectionHeading}>
          Things I've <span className={styles.headingAccent}>shipped</span>
        </h2>
        <p className={styles.sectionLede}>
          Production code that runs in the wild — not tutorials, not class projects.
        </p>
      </header>

      <div className={styles.list}>
        {featuredProjects.map((project, index) => (
          <ProjectRow key={project.id} project={project} index={index} />
        ))}
      </div>
    </section>
  )
}
