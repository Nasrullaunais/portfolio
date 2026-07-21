'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { skillGroups } from '@/data/skills'
import styles from './Skills.module.css'

export function Skills() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <section id="skills" className={styles.section}>
      <header className={styles.header}>
        <span className="eyebrow eyebrow--accent">STACK · WHAT I BUILD WITH</span>
        <h2 className={styles.heading}>
          Tools I reach for, not tools I&apos;ve tried once
        </h2>
        <p className={styles.lede}>
          The ones with the lime dot are where I&apos;ve shipped production code. The rest are in my toolbelt and ready.
        </p>
      </header>

      <div className={styles.matrix}>
        {skillGroups.map((group, gi) => (
          <motion.div
            key={group.id}
            className={styles.group}
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
            whileInView={prefersReducedMotion ? {} : { opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1], delay: gi * 0.05 }}
          >
            <div className={styles.groupHeader}>
              <span className={styles.groupIndex}>{String(gi + 1).padStart(2, '0')}</span>
              <h3 className={styles.groupTitle}>{group.title}</h3>
            </div>
            <div className={styles.chips}>
              {group.items.map((item, i) => (
                <span
                  key={item}
                  className={`${styles.chip} ${i < (group.primaryCount ?? 0) ? styles.chipPrimary : ''}`}
                >
                  {i < (group.primaryCount ?? 0) && (
                    <span className={styles.chipDot} aria-hidden="true" />
                  )}
                  {item}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
