'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { skillGroups } from '@/data/skills'
import styles from './Skills.module.css'

export function Skills() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <section id="skills" className={styles.section}>
      <div className={styles.container}>
        <h2 className={styles.heading}>Skills</h2>
        <div className={styles.grid}>
          {skillGroups.map((group) => (
            <motion.div
              key={group.id}
              className={styles.group}
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
              whileInView={prefersReducedMotion ? {} : { opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, ease: 'easeOut' }}
            >
              <h3 className={styles.groupTitle}>{group.title}</h3>
              <p className={styles.groupItems}>{group.items.join(', ')}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
