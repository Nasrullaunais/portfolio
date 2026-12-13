'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { experience } from '@/data/profile'
import styles from './Experience.module.css'

const EASE = [0.16, 1, 0.3, 1] as const

export function Experience() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <section id="experience" className={styles.section}>
      <div className="container">
        <div className={styles.header} data-trace="experience-header">
          <div>
            <h2 className={styles.heading}>Experience</h2>
            <p className={styles.lede}>
              Production engineering across backend services, frontend apps, deployment pipelines, and monitoring.
            </p>
          </div>
        </div>

        <div className={styles.list}>
          {experience.map((item) => (
            <motion.article
              key={item.id}
              data-trace="experience-card"
              className={styles.card}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.45, ease: EASE }}
            >
              <div className={styles.cardTop}>
                <div className={styles.titleBlock}>
                  <div className={styles.metaRow}>
                    <span className={styles.statusPill}>
                      <span className={styles.statusDot} aria-hidden="true" />
                      {item.status}
                    </span>
                    <span className={styles.period}>{item.period}</span>
                  </div>
                  <h3 className={styles.company}>{item.company}</h3>
                  <p className={styles.role}>{item.role}</p>
                </div>

                <p className={styles.summary}>{item.summary}</p>
              </div>

              <div className={styles.highlightsGrid}>
                {item.highlights.map((highlight, idx) => (
                  <motion.div
                    key={highlight.area}
                    className={styles.highlightCard}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.38, ease: EASE, delay: idx * 0.04 }}
                  >
                    <div className={styles.highlightHead}>
                      <h4 className={styles.highlightArea}>{highlight.area}</h4>
                      <span className={styles.highlightNum}>0{idx + 1}</span>
                    </div>
                    <p className={styles.highlightSummary}>{highlight.summary}</p>
                    <div className={styles.highlightTags}>
                      {highlight.tags.map((tag) => (
                        <code key={tag} className={styles.highlightTag}>
                          {tag}
                        </code>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className={styles.stackStrip}>
                <span className={styles.stackLabel}>Core stack</span>
                <div className={styles.stackList}>
                  {item.stack.map((tech) => (
                    <span key={tech} className="tag tagSurface">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
