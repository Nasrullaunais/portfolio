'use client'

import { motion, useReducedMotion } from 'framer-motion'
import styles from './Hero.module.css'

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
}

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
}

export default function Hero() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <section id="hero" className={styles.hero}>
      <motion.div
        className={styles.content}
        initial={prefersReducedMotion ? 'visible' : 'hidden'}
        animate="visible"
        variants={prefersReducedMotion ? {} : stagger}
      >
        <motion.h1 className={styles.name} variants={prefersReducedMotion ? {} : fadeUp}>
          Nasrulla Unais
        </motion.h1>
        <motion.p className={styles.tagline} variants={prefersReducedMotion ? {} : fadeUp}>
          Full-stack engineer building products that handle real traffic.
        </motion.p>

        <motion.div className={styles.links} variants={prefersReducedMotion ? {} : fadeUp}>
          <a
            href="https://github.com/Nasrullaunais"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.iconLink}
            aria-label="GitHub"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className={styles.icon}
              aria-hidden="true"
            >
              <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
              <path d="M9 18c-4.51 2-5-2-7-2" />
            </svg>
          </a>

          <a
            href="https://linkedin.com/in/nasrulla-unais"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.iconLink}
            aria-label="LinkedIn"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className={styles.icon}
              aria-hidden="true"
            >
              <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
              <rect width="4" height="12" x="2" y="9" />
              <circle cx="4" cy="4" r="2" />
            </svg>
          </a>
        </motion.div>

        <motion.a href="/cv.pdf" className="btn btn--primary" variants={prefersReducedMotion ? {} : fadeUp}>
          Download CV
        </motion.a>
      </motion.div>
    </section>
  )
}
