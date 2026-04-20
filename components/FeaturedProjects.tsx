'use client'

import { useRef, useState, useCallback } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { featuredProjects } from '@/data/projects'
import styles from './FeaturedProjects.module.css'

interface MediaGalleryProps {
  mediaPath: string
  projectId: string
}

function MediaGallery({ mediaPath, projectId }: MediaGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0)
  const scrollRef = useRef<HTMLDivElement>(null)

  const media = [
    { type: 'image' as const, src: `${mediaPath}/1.png` },
    { type: 'image' as const, src: `${mediaPath}/2.png` },
    { type: 'image' as const, src: `${mediaPath}/3.png` },
  ]

  const scrollTo = useCallback((index: number) => {
    const container = scrollRef.current
    if (!container) return
    const slide = container.children[index] as HTMLElement
    if (slide) {
      slide.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'start' })
    }
    setActiveIndex(index)
  }, [])

  const prev = useCallback(() => {
    const newIndex = Math.max(0, activeIndex - 1)
    scrollTo(newIndex)
  }, [activeIndex, scrollTo])

  const next = useCallback(() => {
    const newIndex = Math.min(media.length - 1, activeIndex + 1)
    scrollTo(newIndex)
  }, [activeIndex, media.length, scrollTo])

  const handleScroll = useCallback(() => {
    const container = scrollRef.current
    if (!container) return
    const slideWidth = container.offsetWidth
    const newIndex = Math.round(container.scrollLeft / slideWidth)
    setActiveIndex(newIndex)
  }, [])

  if (media.length === 0) {
    const initials = projectId.slice(0, 2).toUpperCase()
    return (
      <div className={styles.placeholder}>
        <span className={styles.placeholderText}>{initials}</span>
      </div>
    )
  }

  return (
    <div className={styles.mediaSection}>
      <div className={styles.galleryContainer}>
        <div
          ref={scrollRef}
          className={styles.gallery}
          onScroll={handleScroll}
        >
          {media.map((item, index) => (
            <div key={index} className={styles.slide}>
              {item.type === 'image' ? (
                <>
                  <a href={`#img-${projectId}-${index}`}>
                    <img
                      src={item.src}
                      alt={`${projectId} screenshot ${index + 1}`}
                      loading="lazy"
                    />
                  </a>
                  <div
                    id={`img-${projectId}-${index}`}
                    className={styles.lightbox}
                  >
                    <a href="#" className={styles.lightboxClose}>
                      ×
                    </a>
                    <img src={item.src} alt={`${projectId} screenshot ${index + 1}`} />
                  </div>
                </>
              ) : (
                <video controls>
                  <source src={item.src} />
                </video>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className={styles.controls}>
        <div className={styles.arrows}>
          <button
            className={styles.arrow}
            onClick={prev}
            disabled={activeIndex === 0}
            aria-label="Previous"
          >
            ‹
          </button>
          <button
            className={styles.arrow}
            onClick={next}
            disabled={activeIndex === media.length - 1}
            aria-label="Next"
          >
            ›
          </button>
        </div>

        <div className={styles.dots}>
          {media.map((_, index) => (
            <button
              key={index}
              className={`${styles.dot}${index === activeIndex ? ` ${styles.active}` : ''}`}
              onClick={() => scrollTo(index)}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

function FeaturedCard({ project }: { project: typeof featuredProjects[number] }) {
  const prefersReducedMotion = useReducedMotion()

  return (
    <motion.article
      className={styles.card}
      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 30 }}
      whileInView={prefersReducedMotion ? {} : { opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
    >
      <div className={styles.cardInner}>
        <div className={styles.cardContent}>
          <div className={styles.cardHeader}>
            <h2 className={styles.cardTitle}>{project.title}</h2>
          </div>

          <div className={styles.tags}>
            {project.tags.map(tag => (
              <span key={tag} className="tag">{tag}</span>
            ))}
          </div>

          <p className={styles.summary}>{project.summary}</p>

          <ul className={styles.bullets}>
            {project.bullets.map((bullet, index) => (
              <li key={index}>{bullet}</li>
            ))}
          </ul>

          <div className={styles.links}>
            {project.links.github && (
              <a
                href={project.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.link}
              >
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
                </svg>
                GitHub
              </a>
            )}
            {project.links.demo && (
              <a
                href={project.links.demo}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.link}
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                  <polyline points="15 3 21 3 21 9" />
                  <line x1="10" y1="14" x2="21" y2="3" />
                </svg>
                Demo
              </a>
            )}
            {project.links.playStore && (
              <a
                href={project.links.playStore}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.link}
              >
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M3 20.5v-17c0-.59.34-1.11.84-1.35L13.69 12l-9.85 10.35c-.5-.24-.84-.76-.84-1.35zm13.81-5.38L6.05 21.34l8.49-8.49 2.27 2.27zm3.35-4.31c.34.27.59.69.59 1.19s-.22.9-.57 1.18l-2.29 1.32-2.5-2.5 2.5-2.5 2.27 1.31zM6.05 2.66l10.76 6.22-2.27 2.27L6.05 2.66z" />
                </svg>
                Play Store
              </a>
            )}
          </div>
        </div>

        <MediaGallery mediaPath={project.mediaPath} projectId={project.id} />
      </div>
    </motion.article>
  )
}

export default function FeaturedProjects() {
  return (
    <section className={styles.featuredProjects}>
      {featuredProjects.map(project => (
        <FeaturedCard key={project.id} project={project} />
      ))}
    </section>
  )
}
