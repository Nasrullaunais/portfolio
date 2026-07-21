'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { ossEntries } from '@/data/oss'
import styles from './OpenSource.module.css'

const STATUS_LABEL: Record<string, string> = {
  merged: '✓ merged',
  open: 'open',
  released: 'shipping',
}

function StatusDot({ status }: { status: string }) {
  return <span className={`${styles.dot} ${styles[`dot_${status}`]}`} aria-hidden="true" />
}

export default function OpenSource() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <section id="open-source" className={styles.section}>
      <header className={styles.header}>
        <span className="eyebrow eyebrow--accent">OPEN SOURCE · CONTRIBUTIONS</span>
        <h2 className={styles.heading}>
          Building in public, merging upstream
        </h2>
        <p className={styles.lede}>
          Code I&apos;ve shipped into projects I don&apos;t own. The PR list is short on purpose.
        </p>
      </header>

      <div className={styles.timeline}>
        <div className={styles.rail} aria-hidden="true" />
        <div className={styles.entries}>
          {ossEntries.map((entry, i) => (
            <motion.article
              key={entry.id}
              className={styles.entry}
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, x: -12 }}
              whileInView={prefersReducedMotion ? {} : { opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1], delay: i * 0.08 }}
            >
              <div className={styles.entryMarker} aria-hidden="true">
                <StatusDot status={entry.status} />
              </div>

              <div className={styles.entryBody}>
                <div className={styles.entryMeta}>
                  <span className={styles.entryDate}>{entry.date}</span>
                  <span className={styles.entrySep}>/</span>
                  <a
                    href={entry.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.entryRepo}
                  >
                    {entry.repo}
                  </a>
                  {entry.ref && (
                    <>
                      <span className={styles.entrySep}>·</span>
                      <code className={styles.entryRef}>{entry.ref}</code>
                    </>
                  )}
                  <span className={`${styles.entryStatus} ${styles[`status_${entry.status}`]}`}>
                    {STATUS_LABEL[entry.status]}
                  </span>
                </div>

                <h3 className={styles.entryTitle}>{entry.title}</h3>
                <p className={styles.entryDesc}>{entry.description}</p>
              </div>
            </motion.article>
          ))}
        </div>

        <div className={styles.tail}>
          <div className={styles.tailMarker} aria-hidden="true" />
          <a
            href="https://github.com/Nasrullaunais?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.tailLink}
          >
            See more on GitHub
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  )
}
