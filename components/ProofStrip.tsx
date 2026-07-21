'use client'

import { motion, useInView, useReducedMotion, useMotionValue, useTransform, animate } from 'framer-motion'
import { useEffect, useRef } from 'react'
import styles from './ProofStrip.module.css'

interface Stat {
  value: number
  suffix?: string
  prefix?: string
  label: string
  caption: string
}

const stats: Stat[] = [
  { value: 14, suffix: '+', label: 'Production releases', caption: 'Android, Play Store' },
  { value: 3, label: 'Merged upstream PRs', caption: 'Hyprland ecosystem' },
  { value: 6, label: 'Languages in code', caption: 'Java · Kotlin · TS · JS · SQL · Bash' },
  { value: 4, suffix: ' yrs', label: 'Building software', caption: 'First line at 14' },
  { value: 2027, label: 'Graduation', caption: 'BSc Software Eng., SLIIT' },
]

function CountUp({ value, suffix, prefix }: { value: number; suffix?: string; prefix?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const prefersReducedMotion = useReducedMotion()
  const motionValue = useMotionValue(0)
  const rounded = useTransform(motionValue, (v) => Math.round(v).toLocaleString())

  useEffect(() => {
    if (!inView) return
    if (prefersReducedMotion) {
      motionValue.set(value)
      return
    }
    const controls = animate(motionValue, value, {
      duration: 1.2,
      ease: [0.16, 1, 0.3, 1],
    })
    return () => controls.stop()
  }, [inView, value, motionValue, prefersReducedMotion])

  return (
    <span ref={ref} className={`num ${styles.num}`}>
      {prefix}
      <motion.span>{rounded}</motion.span>
      {suffix}
    </span>
  )
}

export default function ProofStrip() {
  return (
    <section className={styles.strip} aria-label="Credentials at a glance">
      <div className={styles.inner}>
        <div className={styles.label}>
          <span className={styles.labelDot} aria-hidden="true" />
          <span className={styles.labelText}>AT A GLANCE</span>
        </div>
        <div className={styles.grid}>
          {stats.map((stat, i) => (
            <div key={i} className={styles.cell}>
              <CountUp value={stat.value} suffix={stat.suffix} prefix={stat.prefix} />
              <span className={styles.cellLabel}>{stat.label}</span>
              <span className={styles.cellCaption}>{stat.caption}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
