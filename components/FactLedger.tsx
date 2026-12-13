'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { profileFacts } from '@/data/profile'
import styles from './FactLedger.module.css'

export function FactLedger() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <section className={styles.section} aria-label="Key milestones">
      <div className="container">
        <div className={styles.ledger} data-trace="ledger">
          {profileFacts.map((fact, idx) => (
            <motion.div
              key={fact.label}
              className={styles.cell}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1], delay: idx * 0.06 }}
            >
              <span className={styles.value}>{fact.value}</span>
              <span className={styles.label}>{fact.label}</span>
              <span className={styles.detail}>{fact.detail}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
