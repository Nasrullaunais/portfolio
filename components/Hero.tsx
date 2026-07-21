'use client'

import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import styles from './Hero.module.css'

const PROFILE_IMAGE = '/media/profile.jpg'

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06, delayChildren: 0.05 } },
}

const fadeUp = {
  hidden: { opacity: 0, y: 14 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] } },
}

const photoReveal = {
  hidden: { opacity: 0, scale: 0.96 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] } },
}

export default function Hero() {
  const prefersReducedMotion = useReducedMotion()
  const [imageLoaded, setImageLoaded] = useState(false)
  const [imageFailed, setImageFailed] = useState(false)
  const showPlaceholder = !imageLoaded || imageFailed

  return (
    <section id="hero" className={styles.hero}>
      <motion.div
        className={styles.grid}
        initial={prefersReducedMotion ? 'visible' : 'hidden'}
        animate="visible"
        variants={prefersReducedMotion ? {} : stagger}
      >
        <div className={styles.left}>
          <motion.div className={styles.eyebrow} variants={prefersReducedMotion ? {} : fadeUp}>
            <span className={styles.statusDot} aria-hidden="true" />
            <span>Available for internships · Summer 2026</span>
          </motion.div>

          <motion.h1 className={styles.name} variants={prefersReducedMotion ? {} : fadeUp}>
            <span className={styles.nameFirst}>Nasrulla</span>
            <span className={styles.nameSecond}>
              Unais
              <span className={styles.nameRule} aria-hidden="true" />
            </span>
          </motion.h1>

          <motion.p className={styles.role} variants={prefersReducedMotion ? {} : fadeUp}>
            Full-stack engineer shipping <span className={styles.roleAccent}>backend systems</span>, Android apps, and agentic tooling that handle real traffic.
          </motion.p>

          <motion.p className={styles.meta} variants={prefersReducedMotion ? {} : fadeUp}>
            <span className={styles.metaKey}>CURRENTLY</span>
            <span className={styles.metaVal}>Building booking systems & LLM integrations</span>
          </motion.p>
          <motion.p className={styles.meta} variants={prefersReducedMotion ? {} : fadeUp}>
            <span className={styles.metaKey}>DEGREE</span>
            <span className={styles.metaVal}>BSc (Hons) Software Engineering, SLIIT</span>
          </motion.p>
          <motion.p className={styles.meta} variants={prefersReducedMotion ? {} : fadeUp}>
            <span className={styles.metaKey}>BASED IN</span>
            <span className={styles.metaVal}>Sri Lanka · UTC+5:30</span>
          </motion.p>

          <motion.div className={styles.actions} variants={prefersReducedMotion ? {} : fadeUp}>
            <a href="/cv.pdf" className={`btn btn--primary ${styles.cta}`}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              Download CV
            </a>
            <a href="#projects" className={`btn btn--secondary ${styles.cta}`}>
              See the work
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </a>
          </motion.div>

          <motion.div className={styles.socials} variants={prefersReducedMotion ? {} : fadeUp}>
            <a href="https://github.com/Nasrullaunais" target="_blank" rel="noopener noreferrer" className={styles.socialLink} aria-label="GitHub">
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
              </svg>
              <span>GitHub</span>
            </a>
            <a href="https://linkedin.com/in/nasrulla-unais" target="_blank" rel="noopener noreferrer" className={styles.socialLink} aria-label="LinkedIn">
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.063 2.063 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
              <span>LinkedIn</span>
            </a>
            <a href="mailto:nasrullaunais@gmail.com" className={styles.socialLink} aria-label="Email">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                <polyline points="22,6 12,13 2,6" />
              </svg>
              <span>Email</span>
            </a>
          </motion.div>
        </div>

        <motion.div className={styles.right} variants={prefersReducedMotion ? {} : photoReveal}>
          <div className={styles.portrait}>
            <div className={styles.portraitCorner} aria-hidden="true" />
            <div className={styles.portraitInner}>
              {showPlaceholder && (
                <span className={styles.initials} aria-hidden="true">NU</span>
              )}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={PROFILE_IMAGE}
                alt="Nasrulla Unais"
                className={`${styles.portraitImg} ${imageLoaded ? styles.portraitImgLoaded : ''}`}
                onLoad={() => setImageLoaded(true)}
                onError={() => setImageFailed(true)}
              />
            </div>
            <div className={styles.portraitBadge}>
              <span className={styles.statusDot} aria-hidden="true" />
              Open to work
            </div>
            <div className={styles.portraitMeta}>
              <span className={styles.portraitMetaLabel}>nasrullaunais</span>
              <span className={styles.portraitMetaSep}>/</span>
              <span className={styles.portraitMetaLabel}>backend · android · agentic</span>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}
