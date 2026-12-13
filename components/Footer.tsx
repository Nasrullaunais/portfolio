'use client'

import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { profile } from '@/data/profile'
import styles from './Footer.module.css'

function formatColomboTime(date: Date): string {
  return new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Colombo',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  }).format(date)
}

export function Footer() {
  const prefersReducedMotion = useReducedMotion()
  const [copied, setCopied] = useState(false)
  const [localTime, setLocalTime] = useState<string>('')

  useEffect(() => {
    setLocalTime(formatColomboTime(new Date()))
    const timer = setInterval(() => {
      setLocalTime(formatColomboTime(new Date()))
    }, 30000)
    return () => clearInterval(timer)
  }, [])

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2200)
    } catch {
      window.location.href = profile.links.email
    }
  }

  return (
    <footer id="contact" className={styles.footer}>
      <div className="container">
        <motion.div
          className={styles.studioCard}
          data-trace="contact-card"
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className={styles.topGrid}>
            <div className={styles.ctaCol}>
              <h2 className={styles.heading}>Let&apos;s build something solid together.</h2>
              <p className={styles.sub}>
                Reach out directly by email for engineering collaborations, projects, or roles.
              </p>

              <div className={styles.actionRow}>
                <a href={profile.links.email} className="btn btnPrimary">
                  Email {profile.email}
                </a>
                <button
                  type="button"
                  className={styles.copyBtn}
                  onClick={copyEmail}
                >
                  {copied ? 'Email copied' : 'Copy email'}
                </button>
                <a
                  href={profile.cvUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.copyBtn}
                >
                  Download CV
                </a>
              </div>
            </div>

            <div className={styles.metaCol}>
              <div className={styles.metaGroup}>
                <span className={styles.metaLabel}>Profiles</span>
                <div className={styles.linkList}>
                  <a
                    href={profile.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.darkLink}
                  >
                    <span>GitHub</span>
                    <span>Nasrullaunais</span>
                  </a>
                  <a
                    href={profile.links.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.darkLink}
                  >
                    <span>LinkedIn</span>
                    <span>nasrulla-unais</span>
                  </a>
                  <a href={profile.links.email} className={styles.darkLink}>
                    <span>Email</span>
                    <span>{profile.email}</span>
                  </a>
                </div>
              </div>

              <div className={styles.clockRow}>
                <div>
                  <span className={styles.metaLabel}>Location</span>
                  <div className={styles.clockVal}>{profile.location}</div>
                </div>
                <div>
                  <span className={styles.metaLabel}>Local time</span>
                  <div className={styles.clockVal}>
                    {localTime ? `${localTime} (UTC+5:30)` : 'UTC+5:30'}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className={styles.bottomBar}>
            <span>{profile.name}, nasrulla.app</span>
            <a href="#top" className={styles.topLink}>
              Back to top
            </a>
          </div>
        </motion.div>
      </div>
    </footer>
  )
}
