'use client'

import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { education, profile } from '@/data/profile'
import { projects } from '@/data/projects'
import { skillGroups, skillProjectMap } from '@/data/skills'
import styles from './Skills.module.css'

interface SkillsProps {
  onSelectProject: (projectId: string) => void
}

const EASE = [0.16, 1, 0.3, 1] as const

export function Skills({ onSelectProject }: SkillsProps) {
  const prefersReducedMotion = useReducedMotion()
  const [selectedSkill, setSelectedSkill] = useState<string | null>('Spring Boot')

  const matchedProjects = selectedSkill
    ? (skillProjectMap[selectedSkill] ?? [])
        .map((id) => projects.find((project) => project.id === id))
        .filter((project): project is NonNullable<typeof project> => Boolean(project))
    : []

  return (
    <section id="stack" className={styles.section}>
      <div className="container">
        <div className={styles.header} data-trace="stack-header">
          <h2 className={styles.heading}>Technical stack and background</h2>
          <p className={styles.lede}>
            Tools I build and ship with across backend services, frontend apps, monitoring, cloud setup, and AI workflows. Select any highlighted skill to jump to the projects that use it.
          </p>
        </div>

        <div className={styles.grid}>
          <div className={styles.stackColumn} data-trace="stack-col">
            <AnimatePresence mode="wait">
              {selectedSkill && matchedProjects.length > 0 && (
                <motion.div
                  key={selectedSkill}
                  className={styles.proofRibbon}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
                  transition={{ duration: 0.24, ease: EASE }}
                >
                  <div className={styles.proofRibbonText}>
                    <span className={styles.proofSkillName}>{selectedSkill}</span>
                    <span className={styles.proofSkillMeta}>used in shipped work</span>
                  </div>
                  <div className={styles.proofProjectButtons}>
                    {matchedProjects.map((project) => (
                      <button
                        key={project.id}
                        type="button"
                        className={styles.proofProjectBtn}
                        onClick={() => onSelectProject(project.id)}
                      >
                        Open {project.title}
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className={styles.groupGrid}>
              {skillGroups.map((group, idx) => (
                <motion.div
                  key={group.id}
                  className={styles.groupCard}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.42, ease: EASE, delay: idx * 0.04 }}
                >
                  <h3 className={styles.groupTitle}>{group.title}</h3>
                  <div className={styles.chipWrap}>
                    {group.items.map((item) => {
                      const hasProjects = Boolean(skillProjectMap[item]?.length)
                      const isSelected = selectedSkill === item
                      if (!hasProjects) {
                        return (
                          <span key={item} className={styles.chipStatic}>
                            {item}
                          </span>
                        )
                      }
                      return (
                        <button
                          key={item}
                          type="button"
                          className={`${styles.chipInteractive} ${
                            isSelected ? styles.chipSelected : ''
                          }`}
                          onClick={() => setSelectedSkill(isSelected ? null : item)}
                          aria-pressed={isSelected}
                        >
                          <span className={styles.chipDot} aria-hidden="true" />
                          <span>{item}</span>
                        </button>
                      )
                    })}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <aside className={styles.educationColumn} data-trace="edu-col">
            <div className={styles.profileCard}>
              <div className={styles.portraitStage}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={profile.photoUrl}
                  alt={`${profile.name} portrait`}
                  className={styles.portraitImg}
                  loading="lazy"
                />
                <span className={styles.portraitBadge}>{profile.location}</span>
              </div>
              <div className={styles.gpaStrip}>
                <div className={styles.gpaHead}>
                  <span className={styles.gpaValue}>3.92 / 4.00</span>
                  <span className={styles.gpaPill}>Dean&apos;s List</span>
                </div>
                <span className={styles.gpaTitle}>Cumulative GPA, High Distinction at SLIIT</span>
              </div>
            </div>

            <div className={styles.eduList}>
              {education.map((item) => (
                <div key={item.institution} className={styles.eduCard}>
                  <div className={styles.eduTop}>
                    <span className={styles.eduPeriod}>{item.period}</span>
                    <span className={styles.eduLocation}>{item.location}</span>
                  </div>
                  <h3 className={styles.eduInstitution}>{item.institution}</h3>
                  <p className={styles.eduProgram}>{item.program}</p>
                  <ul className={styles.eduHighlights}>
                    {item.highlights.map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}
