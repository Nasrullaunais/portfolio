'use client'

import { motion, useReducedMotion } from 'framer-motion'
import Image from 'next/image'
import { gridProjects } from '@/data/projects'
import type { Project } from '@/data/projects'
import styles from './ProjectGrid.module.css'

const placeholderColors = ['#8b5cf6', '#06b6d4', '#f59e0b']

function getPlaceholderColor(slug: string): string {
  const hash = slug.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0)
  return placeholderColors[hash % placeholderColors.length]
}

function getInitials(title: string): string {
  return title
    .split(' ')
    .map(word => word[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()
}

interface ProjectCardProps {
  project: Project
  index: number
}

function ProjectCard({ project, index }: ProjectCardProps) {
  const prefersReducedMotion = useReducedMotion()
  const thumbnailPath = `/media/${project.slug}/thumbnail.jpg`
  const placeholderColor = getPlaceholderColor(project.slug)
  const initials = getInitials(project.title)

  const hasGithub = Boolean(project.links.github)
  const hasDemo = Boolean(project.links.demo || project.links.playStore)
  const demoLink = project.links.demo || project.links.playStore

  return (
    <motion.article
      className={styles.card}
      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 30 }}
      whileInView={prefersReducedMotion ? {} : { opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
    >
      <div className={styles.thumbnailWrapper}>
        <div
          className={styles.thumbnailPlaceholder}
          style={{ backgroundColor: placeholderColor }}
        >
          <span className={styles.initials}>{initials}</span>
        </div>
        <div className={styles.thumbnailImageWrapper}>
          <Image
            src={thumbnailPath}
            alt={`${project.title} thumbnail`}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className={styles.thumbnailImage}
            onError={() => {}}
          />
        </div>
      </div>

      <div className={styles.content}>
        <h3 className={styles.title}>{project.title}</h3>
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
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
              </svg>
            </a>
          ) : (
            <span className={styles.linkPlaceholder} aria-label="No GitHub link">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
              </svg>
            </span>
          )}

          {hasDemo ? (
            <a
              href={demoLink}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.linkIcon}
              aria-label={`${project.title} Demo`}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
                <polyline points="15 3 21 3 21 9"/>
                <line x1="10" y1="14" x2="21" y2="3"/>
              </svg>
            </a>
          ) : (
            <span className={styles.linkPlaceholder} aria-label="No demo link">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
                <polyline points="15 3 21 3 21 9"/>
                <line x1="10" y1="14" x2="21" y2="3"/>
              </svg>
            </span>
          )}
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