'use client'

import { motion, useReducedMotion } from 'framer-motion'
import styles from './Footer.module.css'

const SOCIALS = [
  {
    label: 'GitHub',
    handle: 'Nasrullaunais',
    href: 'https://github.com/Nasrullaunais',
  },
  {
    label: 'LinkedIn',
    handle: 'nasrulla-unais',
    href: 'https://linkedin.com/in/nasrulla-unais',
  },
  {
    label: 'Email',
    handle: 'nasrullaunais@gmail.com',
    href: 'mailto:nasrullaunais@gmail.com',
  },
]

export default function Footer() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <footer id="contact" className={styles.footer}>
      <div className={styles.inner}>
        <motion.div
          className={styles.headline}
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
          whileInView={prefersReducedMotion ? {} : { opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="eyebrow eyebrow--accent">GET IN TOUCH</span>
          <h2 className={styles.title}>
            Looking for an engineer who can <span className={styles.titleAccent}>ship on day one</span>?
          </h2>
          <p className={styles.lede}>
            Internship roles, summer 2026 · open to backend, mobile, or full-stack teams.
          </p>
        </motion.div>

        <div className={styles.grid}>
          <a
            href="mailto:nasrullaunais@gmail.com"
            className={`${styles.card} ${styles.cardPrimary}`}
          >
            <span className={styles.cardLabel}>
              <span className={styles.cardDot} aria-hidden="true" />
              EMAIL · PREFERRED
            </span>
            <span className={styles.cardValue}>nasrullaunais@gmail.com</span>
            <span className={styles.cardAction}>
              Send a message
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </span>
          </a>

          <div className={`${styles.card} ${styles.cardSocials}`}>
            <span className={styles.cardLabel}>
              <span className={styles.cardDot} aria-hidden="true" />
              ELSEWHERE
            </span>
            <div className={styles.socialList}>
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target={s.href.startsWith('http') ? '_blank' : undefined}
                  rel={s.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className={styles.socialRow}
                >
                  <span className={styles.socialLabel}>{s.label}</span>
                  <span className={styles.socialHandle}>{s.handle}</span>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={styles.socialArrow} aria-hidden="true">
                    <line x1="7" y1="17" x2="17" y2="7" />
                    <polyline points="7 7 17 7 17 17" />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          <div className={`${styles.card} ${styles.cardStatus}`}>
            <span className={styles.cardLabel}>
              <span className={styles.cardDot} aria-hidden="true" />
              CURRENTLY
            </span>
            <span className={styles.statusLine}>
              <span className={styles.statusRow}>
                <span className={styles.statusKey}>FOCUS</span>
                <span className={styles.statusVal}>Backend systems, agentic tooling</span>
              </span>
              <span className={styles.statusRow}>
                <span className={styles.statusKey}>GRAD</span>
                <span className={styles.statusVal}>SLIIT · 2027</span>
              </span>
              <span className={styles.statusRow}>
                <span className={styles.statusKey}>LOC</span>
                <span className={styles.statusVal}>Sri Lanka · UTC+5:30</span>
              </span>
            </span>
          </div>
        </div>

        <div className={styles.base}>
          <span className={styles.baseText}>
            © {new Date().getFullYear()} Nasrulla Unais · Built with Next.js, deployed static.
          </span>
          <span className={styles.baseMeta}>
            <span>v2026.07</span>
            <span>·</span>
            <a href="#hero">Back to top ↑</a>
          </span>
        </div>
      </div>
    </footer>
  )
}
