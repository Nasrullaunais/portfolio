'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import type { Project } from '@/data/projects'
import styles from './ProjectVisual.module.css'

interface ProjectVisualProps {
  project: Project
  compact?: boolean
}

const BALLERINA_NODES = [
  {
    tag: 'LDAP',
    label: 'OpenLDAP :1389',
    detail: 'Binds once on login for student and admin roles',
    trace: 'POST /api/auth/token -> LDAP bind -> 1h RSA JWT',
  },
  {
    tag: 'JWT',
    label: 'Local RSA verify',
    detail: 'Protected routes verify tokens with zero LDAP calls',
    trace: 'jwtValidatorConfig verifies RSA signature and scopes locally',
  },
  {
    tag: 'MySQL',
    label: 'bal persist store',
    detail: 'isolated lock prevents overlaps and enforces 2-booking cap',
    trace: 'lock { checkBookingLimit() + findOverlap() -> INSERT }',
  },
  {
    tag: 'Cache',
    label: 'Nager.Date guard',
    detail: 'Blocks public holidays with 24h cache and fail-open fallback',
    trace: 'findHolidayName() -> 24h in-memory cache + retry timeout',
  },
  {
    tag: 'Task',
    label: '5m NoShowJob',
    detail: 'Marks missed +15m check-ins as NO_SHOW and frees rooms',
    trace: 'task:scheduleJobRecurByFrequency(NoShowJob, 300s)',
  },
  {
    tag: 'WS',
    label: 'WS /availability',
    detail: 'Streams BOOKED, CANCELLED, and NO_SHOW events live',
    trace: 'ws://:9096/availability -> live broadcast + Mailpit SMTP',
  },
]

const CARELANKA_UNITS = [
  {
    code: 'AMB-04',
    eta: '4 min',
    distance: '1.8 km',
    status: 'Ranked #1',
    detail: 'Nearest idle crew, passes fixed dispatch rules',
  },
  {
    code: 'AMB-02',
    eta: '7 min',
    distance: '3.4 km',
    status: 'Ranked #2',
    detail: 'Standby backup unit near Colombo 07',
  },
  {
    code: 'AMB-07',
    eta: 'On call',
    distance: 'Locked',
    status: 'Rule blocked',
    detail: 'Already reached patient, never pulled away',
  },
]

export function ProjectVisual({ project, compact = false }: ProjectVisualProps) {
  const prefersReducedMotion = useReducedMotion()
  const stageRef = useRef<HTMLDivElement>(null)
  const [hoveredPhone, setHoveredPhone] = useState<number>(1)
  const [offlineMode, setOfflineMode] = useState(false)
  const [dispatchApproved, setDispatchApproved] = useState(false)
  const [activePipeIdx, setActivePipeIdx] = useState(0)
  const [activeBalIdx, setActiveBalIdx] = useState(0)
  const [balPinned, setBalPinned] = useState(false)

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ['start end', 'end start'],
  })
  const centerParallax = useTransform(scrollYProgress, [0, 1], [14, -14])
  const outerParallax = useTransform(scrollYProgress, [0, 1], [-8, 8])

  useEffect(() => {
    if (project.architectureKind !== 'turftap' || prefersReducedMotion) return
    const interval = setInterval(() => {
      setActivePipeIdx((prev) => (prev + 1) % project.architectureSteps.length)
    }, 1500)
    return () => clearInterval(interval)
  }, [project.architectureKind, project.architectureSteps.length, prefersReducedMotion])

  useEffect(() => {
    if (project.architectureKind !== 'study-room-booking' || prefersReducedMotion || balPinned) return
    const interval = setInterval(() => {
      setActiveBalIdx((prev) => (prev + 1) % BALLERINA_NODES.length)
    }, 1800)
    return () => clearInterval(interval)
  }, [project.architectureKind, prefersReducedMotion, balPinned])

  if (project.architectureKind === 'prayer-times-lk') {
    const screens = project.screenshots
    return (
      <div
        ref={stageRef}
        className={`${styles.stage} ${styles.stageCobalt} ${compact ? styles.stageCompact : ''}`}
      >
        <div className={styles.phoneFan}>
          {screens.map((screen, idx) => {
            const isCenter = hoveredPhone === idx
            const restRotate = idx === 0 ? -7 : idx === 2 ? 7 : 0
            const restY = idx === 1 ? 0 : 14
            return (
              <motion.div
                key={screen.src}
                style={
                  prefersReducedMotion
                    ? undefined
                    : { y: idx === 1 ? centerParallax : outerParallax }
                }
                className={`${styles.fanPhone} ${isCenter ? styles.fanPhoneActive : ''}`}
                animate={
                  prefersReducedMotion
                    ? { rotate: restRotate, y: restY }
                    : {
                        rotate: isCenter ? 0 : restRotate,
                        scale: isCenter ? 1.05 : 0.96,
                        zIndex: isCenter ? 5 : idx === 1 ? 3 : 2,
                      }
                }
                transition={{ type: 'spring', stiffness: 320, damping: 26 }}
                onMouseEnter={() => setHoveredPhone(idx)}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={screen.src} alt={screen.caption} className={styles.phoneImg} loading="lazy" />
              </motion.div>
            )
          })}
        </div>
        <span className={styles.stageCaption}>3 live Android screens, hover to focus</span>
      </div>
    )
  }

  if (project.architectureKind === 'study-room-booking') {
    const activeNode = BALLERINA_NODES[activeBalIdx]
    return (
      <div
        className={`${styles.stage} ${styles.stageStudio} ${compact ? styles.stageCompact : ''}`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className={styles.blueprintHeader}>
          <span className={styles.studioTitle}>Ballerina 2201.14.2 runtime</span>
          <code className={styles.studioBadge}>62 tests, 81.7% cov</code>
        </div>

        <div className={styles.studioGrid}>
          {BALLERINA_NODES.map((node, idx) => {
            const isActive = activeBalIdx === idx
            return (
              <button
                key={node.label}
                type="button"
                className={`${styles.studioNode} ${isActive ? styles.studioNodeActive : ''}`}
                onClick={() => {
                  setBalPinned(true)
                  setActiveBalIdx(idx)
                }}
              >
                <div className={styles.pipeNodeTop}>
                  <span className={styles.studioTag}>{node.tag}</span>
                  <span className={styles.studioStepNum}>0{idx + 1}</span>
                </div>
                <span className={styles.studioNodeLabel}>{node.label}</span>
                <span className={styles.studioNodeDetail}>{node.detail}</span>
              </button>
            )
          })}
        </div>

        <div className={styles.studioTraceBar}>
          <span className={styles.studioTraceDot} aria-hidden="true" />
          <code className={styles.studioTraceText}>{activeNode.trace}</code>
        </div>
      </div>
    )
  }

  if (project.architectureKind === 'carelanka') {
    return (
      <div
        className={`${styles.stage} ${styles.stageBlueprint} ${compact ? styles.stageCompact : ''}`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className={styles.blueprintHeader}>
          <span className={styles.blueprintTitle}>Gemini dispatch helper</span>
          <button
            type="button"
            className={`${styles.toggleChip} ${
              dispatchApproved ? styles.toggleChipOnline : styles.toggleChipWarn
            }`}
            onClick={(e) => {
              e.stopPropagation()
              setDispatchApproved((prev) => !prev)
            }}
          >
            <span className={styles.toggleDot} aria-hidden="true" />
            {dispatchApproved ? 'Manager approved AMB-04' : 'Awaiting human approval'}
          </button>
        </div>

        <div className={styles.dispatchList}>
          {CARELANKA_UNITS.map((unit, idx) => {
            const isSelected = idx === 0
            const isBlocked = idx === 2
            return (
              <div
                key={unit.code}
                className={`${styles.dispatchRow} ${
                  isSelected && dispatchApproved ? styles.dispatchRowConfirmed : ''
                } ${isBlocked ? styles.dispatchRowBlocked : ''}`}
              >
                <div className={styles.dispatchUnit}>
                  <code className={styles.dispatchCode}>{unit.code}</code>
                  <div>
                    <div className={styles.dispatchMeta}>
                      <span>{unit.eta}</span>
                      <span>{unit.distance}</span>
                    </div>
                    <div className={styles.dispatchDetail}>{unit.detail}</div>
                  </div>
                </div>
                <span
                  className={`${styles.dispatchBadge} ${
                    isSelected && dispatchApproved
                      ? styles.dispatchBadgeOk
                      : isBlocked
                        ? styles.dispatchBadgeMuted
                        : styles.dispatchBadgeRank
                  }`}
                >
                  {isSelected && dispatchApproved ? 'Dispatched' : unit.status}
                </span>
              </div>
            )
          })}
        </div>

        <div className={styles.blueprintFooter}>
          <span className={styles.statusPillOk}>Read-only AI, human sign-off</span>
          <span className={styles.statusPillNeutral}>k6 load + ZAP security tested</span>
        </div>
      </div>
    )
  }

  if (project.architectureKind === 'turftap') {
    return (
      <div
        className={`${styles.stage} ${styles.stageBlueprint} ${compact ? styles.stageCompact : ''}`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className={styles.blueprintHeader}>
          <span className={styles.blueprintTitle}>Booking and lock pipeline</span>
          <code className={styles.blueprintCode}>@Version optimistic_lock</code>
        </div>

        <div className={styles.pipelineTrack}>
          {project.architectureSteps.map((step, idx) => {
            const isActive = activePipeIdx === idx
            return (
              <button
                key={step.label}
                type="button"
                className={`${styles.pipeNode} ${isActive ? styles.pipeNodeActive : ''}`}
                onClick={() => setActivePipeIdx(idx)}
              >
                <div className={styles.pipeNodeTop}>
                  <span className={styles.pipeTag}>{step.tag}</span>
                  <span className={styles.pipeStepNum}>0{idx + 1}</span>
                </div>
                <span className={styles.pipeLabel}>{step.label}</span>
                <span className={styles.pipeDetail}>{step.detail}</span>
              </button>
            )
          })}
        </div>

        <div className={styles.blueprintFooter}>
          <span className={styles.statusPillOk}>Slot lock verified</span>
          <span className={styles.statusPillNeutral}>PayHere webhook idempotent</span>
        </div>
      </div>
    )
  }

  if (project.architectureKind === 'linklanka') {
    return (
      <div
        className={`${styles.stage} ${styles.stagePaperGrid} ${compact ? styles.stageCompact : ''}`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className={styles.blueprintHeader}>
          <span className={styles.blueprintTitle}>WebSocket + Intent LLM</span>
          <button
            type="button"
            className={`${styles.toggleChip} ${offlineMode ? styles.toggleChipWarn : styles.toggleChipOnline}`}
            onClick={(e) => {
              e.stopPropagation()
              setOfflineMode((prev) => !prev)
            }}
          >
            <span className={styles.toggleDot} aria-hidden="true" />
            {offlineMode ? 'Offline queue active' : 'WebSocket online'}
          </button>
        </div>

        <div className={styles.chatFlow}>
          <div className={styles.chatCard}>
            <span className={styles.chatMeta}>Singlish input</span>
            <p className={styles.chatText}>&ldquo;Ado report eka heta udeta yawanna oni&rdquo;</p>
          </div>

          <div className={styles.queueStrip}>
            <span className={styles.queueLabel}>
              {offlineMode ? 'Queued locally on device (1 pending)' : 'Synced via NestJS WebSocket -> LLM'}
            </span>
            <motion.span
              className={`${styles.queueBar} ${offlineMode ? styles.queueBarPaused : ''}`}
              animate={
                prefersReducedMotion || offlineMode
                  ? { width: offlineMode ? '38%' : '100%' }
                  : { width: ['25%', '100%'] }
              }
              transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
            />
          </div>

          <div className={styles.chatOutputs}>
            <div className={styles.langTile}>
              <span>EN</span>
              <p>We need to send the report tomorrow morning.</p>
            </div>
            <div className={styles.langTile}>
              <span>SI / TA</span>
              <p>Formal Sinhala, Tamil, and audio readout</p>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (project.architectureKind === 'music-store') {
    const primary = project.screenshots[0]
    const secondary = project.screenshots[1]
    return (
      <div className={`${styles.stage} ${styles.stageMedia} ${compact ? styles.stageCompact : ''}`}>
        <div className={styles.desktopMockStack}>
          {primary && (
            <div className={styles.desktopShotMain}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={primary.src} alt={primary.caption} className={styles.desktopImg} loading="lazy" />
            </div>
          )}
          {secondary && (
            <div className={styles.desktopShotInset}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={secondary.src} alt={secondary.caption} className={styles.desktopImg} loading="lazy" />
            </div>
          )}
        </div>
        <span className={styles.mediaPill}>5 screenshots + walkthrough video</span>
      </div>
    )
  }

  if (project.architectureKind === 'prayer-times-gui') {
    const rows = [
      { name: 'Fajr', time: '04:42 AM', active: false },
      { name: 'Dhuhr', time: '12:11 PM', active: true },
      { name: 'Asr', time: '03:22 PM', active: false },
      { name: 'Maghrib', time: '06:20 PM', active: false },
    ]
    return (
      <div className={`${styles.stage} ${styles.stageLinux} ${compact ? styles.stageCompact : ''}`}>
        <div className={styles.trayWindow}>
          <div className={styles.trayBar}>
            <span className={styles.trayTitle}>prayer-times-gui</span>
            <code className={styles.trayPkg}>Tauri / Linux</code>
          </div>
          <div className={styles.trayRows}>
            {rows.map((row) => (
              <div
                key={row.name}
                className={`${styles.trayRow} ${row.active ? styles.trayRowActive : ''}`}
              >
                <span>{row.name}</span>
                <code>{row.time}</code>
              </div>
            ))}
          </div>
          <div className={styles.trayFormats}>
            <span>AppImage</span>
            <span>RPM</span>
            <span>System tray</span>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className={`${styles.stage} ${styles.stageBlueprint} ${compact ? styles.stageCompact : ''}`}>
      <div className={styles.hospitalModules}>
        {project.architectureSteps.map((step, idx) => (
          <div key={step.label} className={styles.hospitalCard}>
            <span className={styles.hospitalStep}>{idx + 1}</span>
            <div>
              <div className={styles.hospitalLabel}>{step.label}</div>
              <div className={styles.hospitalDetail}>{step.detail}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
