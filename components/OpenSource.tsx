'use client'

import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ossEntries } from '@/data/oss'
import styles from './OpenSource.module.css'

const PATCH_CONTEXT: Record<string, { label: string; lines: string[] }> = {
  'wso2-ballerina-auth-ldap': {
    label: 'RFC 4515 filter escaping in GetGroups.java and LdapUtils.java (#1629, commit b159bcfa)',
    lines: [
      '- Unescaped LDAP user and group filters let "*" match other users\' groups and trailing "\\" crash login.',
      '- Removed unsafe "\\*" to "*" rewrite in LdapUtils so literal backslash-asterisk usernames cannot match wildcards.',
      '+ Unified RFC 4515 escaping in LdapUtils.escapeFilterValue() across user search, posixGroup memberUid, and groupOfNames DNs.',
      '+ Added 9 OpenLDAP regression tests for "*", "\\", unbalanced parentheses ")eve(", and comma-escaped DNs (closed 3 issues).',
    ],
  },
  'hyprland-appsearch': {
    label: 'Root cause and fix in AppSearch.qml',
    lines: [
      '- Multiple .desktop entries rendered duplicate launcher rows on Arch Linux.',
      '+ Added deterministic deduplication pass before exposing results to QML list model.',
      '+ Preserved canonical desktop entry metadata and icon resolution.',
    ],
  },
  'hyprland-flatpak': {
    label: 'Path discovery update for Flatpak apps',
    lines: [
      '- Launcher scanned only default /usr/share/applications paths.',
      '+ Resolved XDG_DATA_DIRS entries to include Flatpak export directories.',
      '+ Native Flatpak apps now appear automatically alongside system packages.',
    ],
  },
  'prayer-times-lk': {
    label: 'Release engineering milestones (v5.4.0)',
    lines: [
      '+ Migrated legacy Android XML Views to Jetpack Compose and Material Design 3.',
      '+ Replaced brittle timers with WorkManager background scheduling + Sensor Fusion Qibla.',
      '+ Shipped 4 interactive Jetpack Glance home-screen widgets across 14+ releases.',
    ],
  },
}

const EASE = [0.16, 1, 0.3, 1] as const

export function OpenSource() {
  const prefersReducedMotion = useReducedMotion()
  const [expandedId, setExpandedId] = useState<string | null>('wso2-ballerina-auth-ldap')

  return (
    <section id="open-source" className={styles.section}>
      <div className="container">
        <div className={styles.header} data-trace="oss-header">
          <div>
            <h2 className={styles.heading}>Open source contributions</h2>
            <p className={styles.lede}>
              Upstream fixes merged into WSO2 Ballerina and community Linux tooling, plus ongoing maintenance of an active open-source Android app.
            </p>
          </div>
          <a
            href="https://github.com/Nasrullaunais"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btnSecondary"
          >
            GitHub profile
          </a>
        </div>

        <div className={styles.ledger} data-trace="oss-ledger">
          {ossEntries.map((entry, idx) => {
            const isOpen = expandedId === entry.id
            const patch = PATCH_CONTEXT[entry.id]

            return (
              <motion.article
                key={entry.id}
                data-trace="oss-row"
                className={`${styles.row} ${isOpen ? styles.rowOpen : ''}`}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{ duration: 0.42, ease: EASE, delay: idx * 0.06 }}
              >
                <div className={styles.rowMain}>
                  <div className={styles.rowMeta}>
                    <span
                      className={`${styles.statusBadge} ${
                        entry.status === 'merged' ? styles.statusMerged : styles.statusMaintainer
                      }`}
                    >
                      {entry.status === 'merged' ? 'Merged upstream' : 'Active maintainer'}
                    </span>
                    <a
                      href={entry.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.repoLink}
                    >
                      {entry.repo}
                    </a>
                    <code className={styles.artifact}>{entry.artifact}</code>
                    <span className={styles.period}>{entry.period}</span>
                  </div>

                  <h3 className={styles.entryTitle}>{entry.title}</h3>
                  <p className={styles.entryDesc}>{entry.description}</p>
                </div>

                <div className={styles.rowActions}>
                  {entry.prUrl && (
                    <a
                      href={entry.prUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.prLinkBtn}
                    >
                      {entry.prLabel ?? 'View PR'}
                    </a>
                  )}
                  <button
                    type="button"
                    className={styles.toggleBtn}
                    onClick={() => setExpandedId(isOpen ? null : entry.id)}
                    aria-expanded={isOpen}
                  >
                    {isOpen ? 'Hide notes' : 'Technical notes'}
                  </button>
                </div>

                <AnimatePresence initial={false}>
                  {isOpen && patch && (
                    <motion.div
                      className={styles.patchWrap}
                      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
                      transition={{ duration: 0.3, ease: EASE }}
                    >
                      <div className={styles.patchBox}>
                        <div className={styles.patchHeader}>{patch.label}</div>
                        <div className={styles.patchCode}>
                          {patch.lines.map((line) => (
                            <code
                              key={line}
                              className={`${styles.patchLine} ${
                                line.startsWith('+') ? styles.patchAdd : styles.patchRemove
                              }`}
                            >
                              {line}
                            </code>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
