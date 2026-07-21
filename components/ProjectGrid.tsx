'use client'

import { motion, useReducedMotion } from 'framer-motion'
import Image from 'next/image'
import { gridProjects } from '@/data/projects'
import type { Project } from '@/data/projects'
import styles from './ProjectGrid.module.css'

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const prefersReducedMotion = useReducedMotion()
  const num = String(index + 1).padStart(2, '0')
  const thumbnailPath = `/media/${project.slug}/thumbnail.jpg`

  const hasGithub = Boolean(project.links.github)
  const hasDemo = Boolean(project.links.demo || project.links.playStore)
  const demoLink = project.links.demo || project.links.playStore

  return (
    <motion.article
      className={styles.card}
      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
      whileInView={prefersReducedMotion ? {} : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1], delay: index * 0.06 }}
    >
      <div className={styles.thumb}>
        <div className={styles.thumbChrome}>
          <span /><span /><span />
          <span className={styles.thumbUrl}>{project.slug}</span>
        </div>
        <div className={styles.thumbBody}>
          <Image
            src={thumbnailPath}
            alt={`${project.title} thumbnail`}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className={styles.thumbImg}
            onError={() => {}}
          />
          <div className={styles.thumbFallback}>
            <span className={styles.thumbNum}>{num}</span>
            <span className={styles.thumbLabel}>{project.title}</span>
          </div>
        </div>
      </div>

      <div className={styles.body}>
        <div className={styles.head}>
          <span className={styles.num}>{num}</span>
          <h3 className={styles.title}>{project.title}</h3>
        </div>
        <p className={styles.summary}>{project.summary}</p>
        <div className={styles.tags}>
          {project.tags.map(tag => (
            <span key={tag} className="tag">{tag}</span>
          ))}
        </div>
        <div className={styles.links}>
          {hasGithub ? (
            <a
              href={project.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.linkIcon}
              aria-label={`${project.title} GitHub`}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
              </svg>
              <span>Code</span>
            </a>
          ) : null}
          {hasDemo && demoLink ? (
            <a
              href={demoLink}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.linkIcon}
              aria-label={`${project.title} Demo`}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                <polyline points="15 3 21 3 21 9" />
                <line x1="10" y1="14" x2="21" y2="3" />
              </svg>
              <span>Demo</span>
            </a>
          ) : null}
        </div>
      </div>
    </motion.article>
  )
}

export function ProjectGrid() {
  return (
    <section className={styles.grid}>
      {gridProjects.map((project, index) => (
        <ProjectCard key={project.id} project={project} index={index} />
      ))}
    </section>
  )
}
