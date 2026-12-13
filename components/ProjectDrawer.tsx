'use client'

import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { projects } from '@/data/projects'
import type { Project } from '@/data/projects'
import styles from './ProjectDrawer.module.css'

interface ProjectDrawerProps {
  projectId: string | null
  onClose: () => void
  onSelectProject: (projectId: string) => void
}

type MediaTab = 'screens' | 'video'
type BallerinaTraceMode = 'book' | 'holiday' | 'workers'

const EASE = [0.16, 1, 0.3, 1] as const

export function ProjectDrawer({
  projectId,
  onClose,
  onSelectProject,
}: ProjectDrawerProps) {
  const prefersReducedMotion = useReducedMotion()
  const [activeScreenIdx, setActiveScreenIdx] = useState(0)
  const [mediaTab, setMediaTab] = useState<MediaTab>('screens')
  const [selectedArchStep, setSelectedArchStep] = useState(0)
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null)
  const [drawerRaceRun, setDrawerRaceRun] = useState(false)
  const [drawerDispatchApproved, setDrawerDispatchApproved] = useState(false)
  const [drawerOffline, setDrawerOffline] = useState(false)
  const [balTraceMode, setBalTraceMode] = useState<BallerinaTraceMode>('book')

  const currentIndex = projectId ? projects.findIndex((p) => p.id === projectId) : -1
  const project: Project | null = currentIndex >= 0 ? projects[currentIndex] : null

  const prevProject =
    currentIndex >= 0 ? projects[(currentIndex - 1 + projects.length) % projects.length] : null
  const nextProject =
    currentIndex >= 0 ? projects[(currentIndex + 1) % projects.length] : null

  useEffect(() => {
    setActiveScreenIdx(0)
    setMediaTab('screens')
    setSelectedArchStep(0)
    setLightboxIdx(null)
    setDrawerRaceRun(false)
    setDrawerDispatchApproved(false)
    setDrawerOffline(false)
    setBalTraceMode('book')
  }, [projectId])

  useEffect(() => {
    if (!project) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (lightboxIdx !== null) {
          setLightboxIdx(null)
        } else {
          onClose()
        }
        return
      }

      if (lightboxIdx !== null && project.screenshots.length > 0) {
        if (e.key === 'ArrowRight') {
          setLightboxIdx((prev) =>
            prev === null ? 0 : (prev + 1) % project.screenshots.length,
          )
        }
        if (e.key === 'ArrowLeft') {
          setLightboxIdx((prev) =>
            prev === null
              ? 0
              : (prev - 1 + project.screenshots.length) % project.screenshots.length,
          )
        }
        return
      }

      if (e.key === 'ArrowRight' && nextProject) {
        onSelectProject(nextProject.id)
      }
      if (e.key === 'ArrowLeft' && prevProject) {
        onSelectProject(prevProject.id)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [project, lightboxIdx, onClose, nextProject, prevProject, onSelectProject])

  return (
    <AnimatePresence>
      {project && (
        <div className={styles.portal} role="dialog" aria-modal="true" aria-label={project.title}>
          <motion.div
            className={styles.backdrop}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
          />

          <motion.aside
            className={styles.panel}
            initial={prefersReducedMotion ? { opacity: 0 } : { x: '100%' }}
            animate={prefersReducedMotion ? { opacity: 1 } : { x: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { x: '100%' }}
            transition={{ duration: 0.44, ease: EASE }}
          >
            <div className={styles.topBar}>
              <div className={styles.topMeta}>
                <span className={styles.statusPill}>{project.status}</span>
                <span className={styles.year}>{project.year}</span>
              </div>

              <div className={styles.topActions}>
                <a
                  href={project.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.repoBtn}
                >
                  View on GitHub
                </a>
                <button
                  type="button"
                  className={styles.closeBtn}
                  onClick={onClose}
                  aria-label="Close project details"
                >
                  Close
                </button>
              </div>
            </div>

            <div className={styles.scrollArea}>
              <AnimatePresence mode="wait">
                <motion.div
                  key={project.id}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.28, ease: EASE }}
                >
                  <div className={styles.heroBlock}>
                    <h2 className={styles.title}>{project.title}</h2>
                    <p className={styles.subtitle}>{project.subtitle}</p>
                    <p className={styles.summary}>{project.summary}</p>
                  </div>

                  {(project.screenshots.length > 0 || project.video) && (
                    <div className={styles.mediaSection}>
                      {project.video && (
                        <div className={styles.mediaTabs}>
                          <button
                            type="button"
                            className={`${styles.mediaTabBtn} ${
                              mediaTab === 'screens' ? styles.mediaTabActive : ''
                            }`}
                            onClick={() => setMediaTab('screens')}
                          >
                            Screenshots ({project.screenshots.length})
                          </button>
                          <button
                            type="button"
                            className={`${styles.mediaTabBtn} ${
                              mediaTab === 'video' ? styles.mediaTabActive : ''
                            }`}
                            onClick={() => setMediaTab('video')}
                          >
                            Walkthrough video
                          </button>
                        </div>
                      )}

                      {mediaTab === 'video' && project.video ? (
                        <div className={styles.videoFrame}>
                          <video
                            src={project.video.src}
                            controls
                            preload="metadata"
                            className={styles.videoPlayer}
                          />
                          <p className={styles.mediaCaption}>{project.video.caption}</p>
                        </div>
                      ) : (
                        project.screenshots[activeScreenIdx] && (
                          <div className={styles.galleryBlock}>
                            <button
                              type="button"
                              className={`${styles.mainShotBtn} ${
                                project.screenshots[activeScreenIdx].aspect === 'portrait'
                                  ? styles.mainShotPortrait
                                  : styles.mainShotLandscape
                              }`}
                              onClick={() => setLightboxIdx(activeScreenIdx)}
                              aria-label="Open full-size screenshot"
                            >
                              {/* eslint-disable-next-line @next/next/no-img-element */}
                              <img
                                src={project.screenshots[activeScreenIdx].src}
                                alt={project.screenshots[activeScreenIdx].caption}
                                className={styles.mainShotImg}
                              />
                              <span className={styles.zoomHint}>Click to enlarge</span>
                            </button>

                            <p className={styles.mediaCaption}>
                              {project.screenshots[activeScreenIdx].caption}
                            </p>

                            {project.screenshots.length > 1 && (
                              <div className={styles.thumbStrip}>
                                {project.screenshots.map((shot, idx) => (
                                  <button
                                    key={shot.src}
                                    type="button"
                                    className={`${styles.thumbBtn} ${
                                      idx === activeScreenIdx ? styles.thumbBtnActive : ''
                                    }`}
                                    onClick={() => setActiveScreenIdx(idx)}
                                    aria-label={`View screenshot ${idx + 1}`}
                                  >
                                    {/* eslint-disable-next-line @next/next/no-img-element */}
                                    <img
                                      src={shot.src}
                                      alt={shot.caption}
                                      className={styles.thumbImg}
                                    />
                                  </button>
                                ))}
                              </div>
                            )}
                          </div>
                        )
                      )}
                    </div>
                  )}

                  <div className={styles.archSection}>
                    <div className={styles.archHeader}>
                      <h3 className={styles.sectionLabel}>System architecture</h3>
                      <span className={styles.archTitle}>{project.architectureTitle}</span>
                    </div>

                    <div className={styles.archSteps}>
                      {project.architectureSteps.map((step, idx) => {
                        const selected = selectedArchStep === idx
                        return (
                          <button
                            key={step.label}
                            type="button"
                            className={`${styles.archNode} ${selected ? styles.archNodeActive : ''}`}
                            onClick={() => setSelectedArchStep(idx)}
                          >
                            <span className={styles.archBadge}>{step.tag}</span>
                            <span className={styles.archNodeTitle}>{step.label}</span>
                            <span className={styles.archNodeDetail}>{step.detail}</span>
                          </button>
                        )
                      })}
                    </div>

                    {project.id === 'turftap' && (
                      <div className={styles.sandboxBox}>
                        <div className={styles.sandboxHeader}>
                          <span>Live optimistic locking trace</span>
                          <button
                            type="button"
                            className={styles.sandboxBtn}
                            onClick={() => setDrawerRaceRun((prev) => !prev)}
                          >
                            {drawerRaceRun ? 'Reset trace' : 'Run concurrent write'}
                          </button>
                        </div>
                        <div className={styles.sandboxCode}>
                          <code>UPDATE court_slots SET status = &apos;HOLD&apos;, version = 5</code>
                          <code>WHERE venue_id = 4 AND slot = &apos;18:00&apos; AND version = 4;</code>
                          {drawerRaceRun && (
                            <>
                              <code className={styles.traceOk}>
                                [tx-A] rows_affected = 1 -&gt; 200 OK -&gt; PayHere webhook confirmed
                              </code>
                              <code className={styles.traceWarn}>
                                [tx-B] rows_affected = 0 -&gt; 409 Conflict -&gt; double booking blocked
                              </code>
                            </>
                          )}
                        </div>
                      </div>
                    )}

                    {project.id === 'carelanka' && (
                      <div className={styles.sandboxBox}>
                        <div className={styles.sandboxHeader}>
                          <span>Human-in-the-loop dispatch trace</span>
                          <button
                            type="button"
                            className={styles.sandboxBtn}
                            onClick={() => setDrawerDispatchApproved((prev) => !prev)}
                          >
                            {drawerDispatchApproved ? 'Reset proposal' : 'Approve AMB-04'}
                          </button>
                        </div>
                        <div className={styles.sandboxCode}>
                          <code>[gemini-agent] read-only lookup -&gt; AMB-04 (4m), AMB-02 (7m), AMB-07 (busy)</code>
                          <code>[rules] verified AMB-04 idle; blocked AMB-07 (already on patient)</code>
                          {drawerDispatchApproved ? (
                            <code className={styles.traceOk}>
                              [api/.NET 8] re-checked rules + concurrency lock -&gt; AMB-04 dispatched, audit saved
                            </code>
                          ) : (
                            <code className={styles.traceMeta}>
                              [pending] proposal queued in React console; waiting for duty manager sign-off
                            </code>
                          )}
                        </div>
                      </div>
                    )}

                    {project.id === 'study-room-booking' && (
                      <div className={styles.sandboxBox}>
                        <div className={styles.sandboxHeader}>
                          <span>Live Ballerina request trace</span>
                          <div className={styles.sandboxBtnGroup}>
                            {(
                              [
                                { id: 'book', label: 'Book slot' },
                                { id: 'holiday', label: 'Holiday' },
                                { id: 'workers', label: 'No-show + workers' },
                              ] as const
                            ).map((mode) => (
                              <button
                                key={mode.id}
                                type="button"
                                className={`${styles.sandboxBtn} ${
                                  balTraceMode === mode.id ? styles.sandboxBtnActive : styles.sandboxBtnMuted
                                }`}
                                onClick={() => setBalTraceMode(mode.id)}
                              >
                                {mode.label}
                              </button>
                            ))}
                          </div>
                        </div>

                        <div className={styles.sandboxCode}>
                          {balTraceMode === 'book' && (
                            <>
                              <code>[auth.bal] POST /api/auth/token (alice) -&gt; OpenLDAP :1389 bind -&gt; 1h RSA JWT</code>
                              <code>[store.bal] lock &#123; checkBookingLimit(max=2) + findOverlap(room=1) -&gt; MySQL INSERT &#125;</code>
                              <code className={styles.traceOk}>
                                [ws.bal] 200 OK -&gt; WS :9096 BOOKED + async Mailpit SMTP confirmation
                              </code>
                            </>
                          )}
                          {balTraceMode === 'holiday' && (
                            <>
                              <code>[holidays.bal] GET Nager.Date (24h cache) -&gt; 2026-12-25 Christmas Day</code>
                              <code className={styles.traceWarn}>
                                [errors.bal] 400 Bad Request -&gt; &#123;&quot;message&quot;: &quot;Rooms can&apos;t be booked on a public holiday&quot;&#125;
                              </code>
                              <code>[fallback] timeout + retry -&gt; fail-open if Nager.Date is unreachable</code>
                            </>
                          )}
                          {balTraceMode === 'workers' && (
                            <>
                              <code>[jobs.bal] NoShowJob (every 300s) -&gt; marks missed +15m check-ins as NO_SHOW</code>
                              <code>[reports.bal] wait &#123; rooms: roomStatsWorker, summary: summaryWorker &#125;</code>
                              <code className={styles.traceOk}>
                                [ws.bal] WS :9096 NO_SHOW broadcast + parallel room hours and no-show rate
                              </code>
                            </>
                          )}
                          <code className={styles.traceMeta}>
                            [bal test --code-coverage] 62 passed, 0 failed | 81.7% line coverage on study_room_booking (H2)
                          </code>
                        </div>
                      </div>
                    )}

                    {project.id === 'linkLanka' && (
                      <div className={styles.sandboxBox}>
                        <div className={styles.sandboxHeader}>
                          <span>Offline WebSocket queue simulation</span>
                          <button
                            type="button"
                            className={styles.sandboxBtn}
                            onClick={() => setDrawerOffline((prev) => !prev)}
                          >
                            {drawerOffline ? 'Reconnect WebSocket' : 'Drop connection'}
                          </button>
                        </div>
                        <div className={styles.sandboxCode}>
                          <code>
                            {drawerOffline
                              ? '[client] socket offline -> queued 2 messages in local store'
                              : '[client] socket connected -> flushed queue -> NestJS -> LLM -> EN/SI/TA audio'}
                          </code>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className={styles.notesGrid}>
                    <div className={styles.noteBox}>
                      <h3 className={styles.sectionLabel}>Problem</h3>
                      <p className={styles.noteText}>{project.problem}</p>
                    </div>
                    <div className={styles.noteBox}>
                      <h3 className={styles.sectionLabel}>Approach</h3>
                      <p className={styles.noteText}>{project.approach}</p>
                    </div>
                  </div>

                  <div className={styles.highlightsBlock}>
                    <h3 className={styles.sectionLabel}>Engineering highlights</h3>
                    <ul className={styles.highlightList}>
                      {project.highlights.map((item) => (
                        <li key={item} className={styles.highlightItem}>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className={styles.stackBlock}>
                    <h3 className={styles.sectionLabel}>Built with</h3>
                    <div className={styles.tags}>
                      {project.tags.map((tag) => (
                        <span key={tag} className="tag tagSurface">
                          {tag}
                        </span>
                      ))}
                    </div>

                    {project.links.upstream && (
                      <a
                        href={project.links.upstream}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.upstreamLink}
                      >
                        Upstream repository: Thanish-Ahmed/prayer-times-lk
                      </a>
                    )}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {prevProject && nextProject && (
              <div className={styles.bottomNav}>
                <button
                  type="button"
                  className={styles.switchBtn}
                  onClick={() => onSelectProject(prevProject.id)}
                >
                  <span className={styles.switchDir}>Previous</span>
                  <span className={styles.switchTitle}>{prevProject.title}</span>
                </button>
                <button
                  type="button"
                  className={`${styles.switchBtn} ${styles.switchBtnRight}`}
                  onClick={() => onSelectProject(nextProject.id)}
                >
                  <span className={styles.switchDir}>Next</span>
                  <span className={styles.switchTitle}>{nextProject.title}</span>
                </button>
              </div>
            )}
          </motion.aside>

          <AnimatePresence>
            {lightboxIdx !== null && project.screenshots[lightboxIdx] && (
              <motion.div
                className={styles.lightbox}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setLightboxIdx(null)}
              >
                <div
                  className={styles.lightboxInner}
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className={styles.lightboxTop}>
                    <span className={styles.lightboxCaption}>
                      {project.screenshots[lightboxIdx].caption}
                    </span>
                    <button
                      type="button"
                      className={styles.lightboxClose}
                      onClick={() => setLightboxIdx(null)}
                    >
                      Close
                    </button>
                  </div>

                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={project.screenshots[lightboxIdx].src}
                    alt={project.screenshots[lightboxIdx].caption}
                    className={styles.lightboxImg}
                  />

                  {project.screenshots.length > 1 && (
                    <div className={styles.lightboxControls}>
                      <button
                        type="button"
                        className={styles.lightboxNavBtn}
                        onClick={() =>
                          setLightboxIdx(
                            (lightboxIdx - 1 + project.screenshots.length) %
                              project.screenshots.length,
                          )
                        }
                      >
                        Previous screen
                      </button>
                      <span className={styles.lightboxCounter}>
                        {lightboxIdx + 1} / {project.screenshots.length}
                      </span>
                      <button
                        type="button"
                        className={styles.lightboxNavBtn}
                        onClick={() =>
                          setLightboxIdx((lightboxIdx + 1) % project.screenshots.length)
                        }
                      >
                        Next screen
                      </button>
                    </div>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}
    </AnimatePresence>
  )
}
