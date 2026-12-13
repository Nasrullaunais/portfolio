'use client'

import { useRef } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { profile } from '@/data/profile'
import { HeroStage } from './HeroStage'
import styles from './Hero.module.css'

interface HeroProps {
  onSelectProject: (projectId: string) => void
}

const EASE = [0.16, 1, 0.3, 1] as const

export function Hero({ onSelectProject }: HeroProps) {
  const prefersReducedMotion = useReducedMotion()
  const sectionRef = useRef<HTMLElement>(null)

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (prefersReducedMotion || e.pointerType !== 'mouse' || !sectionRef.current) return
    const rect = sectionRef.current.getBoundingClientRect()
    sectionRef.current.style.setProperty('--mx', `${e.clientX - rect.left}px`)
    sectionRef.current.style.setProperty('--my', `${e.clientY - rect.top}px`)
  }

  return (
    <section
      id="top"
      ref={sectionRef}
      className={styles.hero}
      onPointerMove={handlePointerMove}
    >
      <div className={styles.gridBackdrop} aria-hidden="true" />
      <div className={styles.gridSpotlight} aria-hidden="true" />

      <div className={`container ${styles.layout}`}>
        <div className={styles.copyColumn}>
          <motion.p
            className={styles.contextLine}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.48, ease: EASE }}
          >
            <span>{profile.role}</span>
            <span className={styles.contextDivider} aria-hidden="true" />
            <span>{profile.location}</span>
          </motion.p>

          <div className={styles.titleLockup}>
            <motion.div
              className={styles.portraitWrap}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.62, ease: EASE, delay: 0.06 }}
            >
              <div className={styles.portraitFrame}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={profile.photoUrl}
                  alt={`${profile.name} portrait`}
                  className={styles.portraitImg}
                />
              </div>
            </motion.div>

            <h1 className={styles.title}>
              <span className={styles.lineMask}>
                <motion.span
                  className={styles.lineInner}
                  initial={prefersReducedMotion ? false : { y: '104%' }}
                  animate={{ y: '0%' }}
                  transition={{ duration: 0.7, ease: EASE, delay: 0.05 }}
                >
                  Nasrulla
                </motion.span>
              </span>
              <span className={styles.lineMask}>
                <motion.span
                  className={styles.lineInner}
                  initial={prefersReducedMotion ? false : { y: '104%' }}
                  animate={{ y: '0%' }}
                  transition={{ duration: 0.72, ease: EASE, delay: 0.14 }}
                >
                  Unais
                </motion.span>
              </span>
            </h1>
          </div>

          <motion.p
            className={styles.headline}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.56, ease: EASE, delay: 0.22 }}
          >
            {profile.headline}
          </motion.p>

          <motion.p
            className={styles.bio}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.56, ease: EASE, delay: 0.28 }}
          >
            {profile.bio}
          </motion.p>

          <motion.div
            className={styles.actions}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.52, ease: EASE, delay: 0.34 }}
          >
            <a href="#work" className="btn btnPrimary">
              Explore work
            </a>
            <a
              href={profile.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btnSecondary"
            >
              Download CV
            </a>
          </motion.div>

          <motion.div
            className={styles.socials}
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.42 }}
          >
            <a
              href={profile.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.socialLink}
            >
              GitHub
            </a>
            <a
              href={profile.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.socialLink}
            >
              LinkedIn
            </a>
            <a href={profile.links.email} className={styles.socialLink}>
              {profile.email}
            </a>
          </motion.div>
        </div>

        <motion.div
          className={styles.stageColumn}
          initial={prefersReducedMotion ? false : { opacity: 0, y: 24, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.72, ease: EASE, delay: 0.18 }}
        >
          <HeroStage onSelectProject={onSelectProject} />
        </motion.div>
      </div>
    </section>
  )
}
