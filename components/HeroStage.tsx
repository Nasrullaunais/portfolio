'use client'

import { useEffect, useRef, useState } from 'react'
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion'
import { projects } from '@/data/projects'
import styles from './HeroStage.module.css'

type StageId = 'prayer-times-lk' | 'study-room-booking' | 'turftap' | 'linkLanka'
type RacePhase = 'idle' | 'racing' | 'resolved'
type LanguageKey = 'en' | 'si' | 'ta'
type BallerinaScenarioId = 'book' | 'holiday' | 'noshow'

interface HeroStageProps {
  onSelectProject: (projectId: string) => void
}

const STAGE_TABS: { id: StageId; label: string }[] = [
  { id: 'prayer-times-lk', label: 'Prayer Times' },
  { id: 'study-room-booking', label: 'Room API' },
  { id: 'turftap', label: 'TurfTap' },
  { id: 'linkLanka', label: 'LinkLanka' },
]

const BALLERINA_SCENARIOS: {
  id: BallerinaScenarioId
  label: string
  endpoint: string
  status: string
  tone: 'ok' | 'warn' | 'info'
  steps: { tag: string; detail: string }[]
}[] = [
  {
    id: 'book',
    label: 'Book room',
    endpoint: 'POST /api/bookings',
    status: '200 Created',
    tone: 'ok',
    steps: [
      { tag: 'LDAP -> JWT', detail: 'OpenLDAP :1389 bind once, 1h RSA JWT verified locally' },
      { tag: 'bal persist', detail: 'isolated lock checks overlaps and 2-booking student cap' },
      { tag: 'WS + SMTP', detail: 'Broadcasts BOOKED on :9096 and queues Mailpit email' },
    ],
  },
  {
    id: 'holiday',
    label: 'Holiday guard',
    endpoint: 'POST /api/bookings',
    status: '400 Blocked',
    tone: 'warn',
    steps: [
      { tag: 'Nager.Date', detail: '24h in-memory cache matches 2026-12-25 public holiday' },
      { tag: 'Interceptor', detail: 'ErrorBodyInterceptor returns uniform {"message"} error' },
      { tag: 'Fallback', detail: 'Timeout, retries, and fail-open if holiday API is down' },
    ],
  },
  {
    id: 'noshow',
    label: 'No-show sweep',
    endpoint: 'NoShowJob (5m)',
    status: 'WS NO_SHOW',
    tone: 'info',
    steps: [
      { tag: 'Task job', detail: 'ballerina/task frees slots missed past +15m check-in' },
      { tag: 'Live feed', detail: 'Streams NO_SHOW event to clients on WS /availability' },
      { tag: 'Workers', detail: 'GET /api/reports/usage runs room and summary workers' },
    ],
  },
]

const PRAYER_SCREEN_LABELS = ['Timetable', 'Qibla compass', 'Settings']

const LINKLANKA_SAMPLES = [
  {
    id: 'singlish',
    dialect: 'Singlish',
    raw: 'Machan 4ta thibba meeting eka 5ta shift karanna puluwanda?',
    outputs: {
      en: 'Could we move our 4:00 PM meeting to 5:00 PM today?',
      si: 'අද සවස 4ට තිබූ රැස්වීම සවස 5ට කල් දැමිය හැකිද?',
      ta: 'இன்று மாலை 4 மணிக்கு இருந்த கூட்டத்தை 5 மணிக்கு மாற்ற முடியுமா?',
    },
  },
  {
    id: 'tanglish',
    dialect: 'Tanglish',
    raw: 'Bro naalaiku office konjam late aagum, team kitta sollidu',
    outputs: {
      en: 'I will arrive slightly late to the office tomorrow. Please inform the team.',
      si: 'හෙට කාර්යාලයට පැමිණීමට ටිකක් ප්‍රමාද වේ. කරුණාකර කණ්ඩායමට දන්වන්න.',
      ta: 'நாளை அலுவலகத்திற்கு சிறிது தாமதமாக வருவேன். குழுவினருக்குத் தெரிவிக்கவும்.',
    },
  },
]

const LANGUAGE_OPTIONS: { id: LanguageKey; label: string }[] = [
  { id: 'en', label: 'English' },
  { id: 'si', label: 'Sinhala' },
  { id: 'ta', label: 'Tamil' },
]

const WAVE_BARS = [12, 22, 16, 28, 19, 32, 15, 25, 29, 14, 21, 17]

const STAGE_SUBTITLES: Record<StageId, string> = {
  'prayer-times-lk': 'Material 3 Android app, 14+ releases',
  'study-room-booking': 'Ballerina 2201.14.2 backend, 62 tests',
  turftap: 'Multi-tenant sports booking backend',
  linkLanka: 'Multilingual AI translation chat',
}

export function HeroStage({ onSelectProject }: HeroStageProps) {
  const prefersReducedMotion = useReducedMotion()
  const cardRef = useRef<HTMLDivElement>(null)
  const raceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const [activeTab, setActiveTab] = useState<StageId>('prayer-times-lk')
  const [prayerIndex, setPrayerIndex] = useState(0)
  const [balScenarioId, setBalScenarioId] = useState<BallerinaScenarioId>('book')
  const [racePhase, setRacePhase] = useState<RacePhase>('idle')
  const [sampleIndex, setSampleIndex] = useState(0)
  const [lang, setLang] = useState<LanguageKey>('en')

  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const smoothX = useSpring(mouseX, { stiffness: 200, damping: 26 })
  const smoothY = useSpring(mouseY, { stiffness: 200, damping: 26 })
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-4.5, 4.5])
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [4.5, -4.5])

  const prayerProject = projects.find((item) => item.id === 'prayer-times-lk')
  const activeProject = projects.find((item) => item.id === activeTab)

  useEffect(() => {
    return () => {
      if (raceTimerRef.current) clearTimeout(raceTimerRef.current)
    }
  }, [])

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || e.pointerType !== 'mouse' || !cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5
    mouseX.set(x)
    mouseY.set(y)
  }

  const handlePointerLeave = () => {
    mouseX.set(0)
    mouseY.set(0)
  }

  const runConcurrencySimulation = () => {
    if (racePhase === 'resolved') {
      setRacePhase('idle')
      return
    }
    if (racePhase === 'racing') return
    setRacePhase('racing')
    if (raceTimerRef.current) clearTimeout(raceTimerRef.current)
    raceTimerRef.current = setTimeout(() => {
      setRacePhase('resolved')
    }, 520)
  }

  const activeSample = LINKLANKA_SAMPLES[sampleIndex]
  const activeBalScenario =
    BALLERINA_SCENARIOS.find((scenario) => scenario.id === balScenarioId) ?? BALLERINA_SCENARIOS[0]
  const screenshots = prayerProject?.screenshots ?? []
  const secondaryScreenIndex = screenshots.length > 1 ? (prayerIndex + 1) % screenshots.length : 0

  return (
    <div className={styles.perspective}>
      <motion.div
        ref={cardRef}
        className={styles.stageCard}
        style={prefersReducedMotion ? undefined : { rotateX, rotateY }}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
      >
        <div className={styles.stageHeader}>
          <div className={styles.tabGroup} role="tablist" aria-label="Featured project previews">
            {STAGE_TABS.map((tab) => {
              const selected = activeTab === tab.id
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  className={`${styles.tabButton} ${selected ? styles.tabButtonActive : ''}`}
                  onClick={() => setActiveTab(tab.id)}
                >
                  {selected && (
                    <motion.span
                      layoutId="heroStageTab"
                      className={styles.tabIndicator}
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    />
                  )}
                  <span className={styles.tabText}>{tab.label}</span>
                </button>
              )
            })}
          </div>
        </div>

        <div className={styles.viewport}>
          <AnimatePresence mode="wait">
            {activeTab === 'prayer-times-lk' && (
              <motion.div
                key="prayer-times-lk"
                className={styles.prayerCanvas}
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className={styles.phoneStack}>
                  {screenshots[secondaryScreenIndex] && (
                    <motion.div
                      key={`back-${secondaryScreenIndex}`}
                      className={styles.phoneBack}
                      initial={prefersReducedMotion ? false : { opacity: 0.4, x: 12, rotate: 9 }}
                      animate={{ opacity: 0.92, x: 0, rotate: 6 }}
                      transition={{ type: 'spring', stiffness: 260, damping: 24 }}
                      onClick={() => setPrayerIndex(secondaryScreenIndex)}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={screenshots[secondaryScreenIndex].src}
                        alt={screenshots[secondaryScreenIndex].caption}
                        className={styles.phoneScreenImg}
                      />
                    </motion.div>
                  )}

                  {screenshots[prayerIndex] && (
                    <motion.div
                      key={`front-${prayerIndex}`}
                      className={styles.phoneFront}
                      initial={prefersReducedMotion ? false : { opacity: 0.6, scale: 0.96, y: 8 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={screenshots[prayerIndex].src}
                        alt={screenshots[prayerIndex].caption}
                        className={styles.phoneScreenImg}
                      />
                    </motion.div>
                  )}
                </div>

                <div className={styles.screenSelector}>
                  {PRAYER_SCREEN_LABELS.map((label, idx) => (
                    <button
                      key={label}
                      type="button"
                      className={`${styles.screenChip} ${prayerIndex === idx ? styles.screenChipActive : ''}`}
                      onClick={() => setPrayerIndex(idx)}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {activeTab === 'study-room-booking' && (
              <motion.div
                key="study-room-booking"
                className={styles.simCanvas}
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className={styles.simTopRow}>
                  <div>
                    <div className={styles.simTitle}>Ballerina booking runtime</div>
                    <div className={styles.simSub}>OpenLDAP, MySQL 8.4, and live WebSockets</div>
                  </div>
                  <code className={styles.versionBadge}>81.7% cov</code>
                </div>

                <div className={styles.langSwitch}>
                  {BALLERINA_SCENARIOS.map((scenario) => (
                    <button
                      key={scenario.id}
                      type="button"
                      className={`${styles.langBtn} ${
                        balScenarioId === scenario.id ? styles.langBtnActive : ''
                      }`}
                      onClick={() => setBalScenarioId(scenario.id)}
                    >
                      {scenario.label}
                    </button>
                  ))}
                </div>

                <motion.div
                  key={activeBalScenario.id}
                  className={styles.balTerminal}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.24 }}
                >
                  <div className={styles.balTermHead}>
                    <code className={styles.balEndpoint}>{activeBalScenario.endpoint}</code>
                    <span
                      className={`${styles.balStatusPill} ${
                        activeBalScenario.tone === 'ok'
                          ? styles.balStatusOk
                          : activeBalScenario.tone === 'warn'
                            ? styles.balStatusWarn
                            : styles.balStatusInfo
                      }`}
                    >
                      {activeBalScenario.status}
                    </span>
                  </div>

                  <div className={styles.balSteps}>
                    {activeBalScenario.steps.map((step) => (
                      <div key={step.tag} className={styles.balStepRow}>
                        <span className={styles.balStepTag}>{step.tag}</span>
                        <span className={styles.balStepDetail}>{step.detail}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>

                <div className={styles.balFootStrip}>
                  <span>62 Testerina tests on H2</span>
                  <code>REST :9090 | WS :9096</code>
                </div>
              </motion.div>
            )}

            {activeTab === 'turftap' && (
              <motion.div
                key="turftap"
                className={styles.simCanvas}
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className={styles.simTopRow}>
                  <div>
                    <div className={styles.simTitle}>Indoor Court A, 18:00</div>
                    <div className={styles.simSub}>Optimistic lock simulator</div>
                  </div>
                  <code className={styles.versionBadge}>
                    {racePhase === 'resolved' ? 'version = 5' : 'version = 4'}
                  </code>
                </div>

                <div className={styles.raceStack}>
                  <div
                    className={`${styles.raceRow} ${
                      racePhase === 'resolved' ? styles.raceRowWin : ''
                    } ${racePhase === 'racing' ? styles.raceRowActive : ''}`}
                  >
                    <div className={styles.raceUser}>
                      <span className={styles.raceAvatar}>A</span>
                      <div>
                        <div className={styles.raceName}>Player A</div>
                        <code className={styles.raceCmd}>PUT /book (v4)</code>
                      </div>
                    </div>
                    <span className={styles.raceBadge}>
                      {racePhase === 'idle' && 'Ready'}
                      {racePhase === 'racing' && 'Checking v4...'}
                      {racePhase === 'resolved' && '200 Confirmed'}
                    </span>
                  </div>

                  <div
                    className={`${styles.raceRow} ${
                      racePhase === 'resolved' ? styles.raceRowReject : ''
                    } ${racePhase === 'racing' ? styles.raceRowActive : ''}`}
                  >
                    <div className={styles.raceUser}>
                      <span className={styles.raceAvatar}>B</span>
                      <div>
                        <div className={styles.raceName}>Player B</div>
                        <code className={styles.raceCmd}>PUT /book (v4)</code>
                      </div>
                    </div>
                    <span className={styles.raceBadge}>
                      {racePhase === 'idle' && 'Ready'}
                      {racePhase === 'racing' && 'Checking v4...'}
                      {racePhase === 'resolved' && '409 Blocked'}
                    </span>
                  </div>
                </div>

                <div className={styles.simOutcome}>
                  <span className={styles.simOutcomeText}>
                    {racePhase === 'idle' &&
                      'Test what happens when two users tap Book at the exact same millisecond.'}
                    {racePhase === 'racing' && 'Spring Boot validates row version inside PostgreSQL transaction...'}
                    {racePhase === 'resolved' &&
                      'Player A locked v5 and cleared PayHere webhook. Double booking prevented.'}
                  </span>
                </div>

                <button
                  type="button"
                  className={styles.simAction}
                  onClick={runConcurrencySimulation}
                >
                  {racePhase === 'idle' && 'Simulate simultaneous booking'}
                  {racePhase === 'racing' && 'Validating transaction...'}
                  {racePhase === 'resolved' && 'Reset court slot'}
                </button>
              </motion.div>
            )}

            {activeTab === 'linkLanka' && (
              <motion.div
                key="linkLanka"
                className={styles.simCanvas}
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className={styles.simTopRow}>
                  <div>
                    <div className={styles.simTitle}>Intent translation preview</div>
                    <div className={styles.simSub}>Code-mixed slang to formal output</div>
                  </div>
                  <div className={styles.miniSwitch}>
                    {LINKLANKA_SAMPLES.map((sample, idx) => (
                      <button
                        key={sample.id}
                        type="button"
                        className={`${styles.miniBtn} ${sampleIndex === idx ? styles.miniBtnActive : ''}`}
                        onClick={() => setSampleIndex(idx)}
                      >
                        {sample.dialect}
                      </button>
                    ))}
                  </div>
                </div>

                <div className={styles.bubbleIn}>
                  <span className={styles.bubbleLabel}>Incoming {activeSample.dialect}</span>
                  <p className={styles.bubbleCopy}>{activeSample.raw}</p>
                </div>

                <div className={styles.langSwitch}>
                  {LANGUAGE_OPTIONS.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      className={`${styles.langBtn} ${lang === item.id ? styles.langBtnActive : ''}`}
                      onClick={() => setLang(item.id)}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>

                <motion.div
                  key={`${activeSample.id}-${lang}`}
                  className={styles.bubbleOut}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25 }}
                >
                  <div className={styles.bubbleOutHead}>
                    <span className={styles.bubbleLabelAccent}>Formal {LANGUAGE_OPTIONS.find((l) => l.id === lang)?.label}</span>
                    <div className={styles.wave} aria-hidden="true">
                      {WAVE_BARS.map((height, idx) => (
                        <motion.span
                          key={idx}
                          className={styles.waveBar}
                          style={{ height: `${Math.max(5, Math.round(height * 0.45))}px` }}
                          animate={
                            prefersReducedMotion
                              ? undefined
                              : {
                                  scaleY: [0.55, 1.35, 0.7, 1.15, 0.55],
                                }
                          }
                          transition={{
                            duration: 1.6,
                            repeat: Infinity,
                            delay: idx * 0.08,
                            ease: 'easeInOut',
                          }}
                        />
                      ))}
                    </div>
                  </div>
                  <p className={styles.bubbleOutCopy}>{activeSample.outputs[lang]}</p>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className={styles.stageFooter}>
          <div className={styles.stageMeta}>
            <span className={styles.stageStatus}>{activeProject?.status}</span>
            <span className={styles.stageSubtitle}>{STAGE_SUBTITLES[activeTab]}</span>
          </div>
          <button
            type="button"
            className={styles.inspectButton}
            onClick={() => onSelectProject(activeTab)}
          >
            Inspect build
          </button>
        </div>
      </motion.div>
    </div>
  )
}
