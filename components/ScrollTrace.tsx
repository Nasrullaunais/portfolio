'use client'

import { type RefObject, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { useMotionValue, useReducedMotion, useSpring } from 'framer-motion'
import styles from './ScrollTrace.module.css'

interface ScrollTraceProps {
  containerRef: RefObject<HTMLElement>
}

interface Box {
  left: number
  right: number
  top: number
  bottom: number
  width: number
  height: number
  centerX: number
  centerY: number
}

interface Waypoint {
  x: number
  y: number
  r?: number
}

interface TraceNode {
  id: string
  x: number
  y: number
  tone: 'cobalt' | 'emerald'
  kind: 'origin' | 'waypoint' | 'commit' | 'merge' | 'dock'
}

interface SpanPath {
  d: string
  startY: number
  endY: number
}

interface TraceGeometry {
  width: number
  height: number
  mainD: string
  busPath: SpanPath | null
  branchPath: SpanPath | null
  nodes: TraceNode[]
  ossStopRatio: number
}

interface PathSample {
  len: number
  x: number
  y: number
  triggerY: number
}

interface PathMetrics {
  totalLength: number
  samples: PathSample[]
  startY: number
  endY: number
  busLength: number
  branchLength: number
  branchSamples: { len: number; x: number; y: number }[]
  nodeLengths: Map<string, number>
}

const MAIN_SAMPLE_COUNT = 380
const BRANCH_SAMPLE_COUNT = 100

function measureBox(el: Element | null, mainEl: HTMLElement): Box | null {
  if (!(el instanceof HTMLElement)) return null
  let left = 0
  let top = 0
  let node: HTMLElement | null = el
  let reachedMain = false

  while (node && node !== mainEl) {
    left += node.offsetLeft
    top += node.offsetTop
    const parent: Element | null = node.offsetParent
    if (!(parent instanceof HTMLElement)) break
    if (parent === mainEl) {
      reachedMain = true
      break
    }
    node = parent
  }

  if (!reachedMain && node !== mainEl) {
    const mainRect = mainEl.getBoundingClientRect()
    const rect = el.getBoundingClientRect()
    const scaleX = mainEl.offsetWidth > 0 && mainRect.width > 0 ? mainRect.width / mainEl.offsetWidth : 1
    const scaleY = mainEl.offsetHeight > 0 && mainRect.height > 0 ? mainRect.height / mainEl.offsetHeight : 1
    left = (rect.left - mainRect.left) / scaleX
    top = (rect.top - mainRect.top) / scaleY
  }

  const width = el.offsetWidth
  const height = el.offsetHeight

  return {
    left,
    right: left + width,
    top,
    bottom: top + height,
    width,
    height,
    centerX: left + width / 2,
    centerY: top + height / 2,
  }
}

function cleanWaypoints(raw: Waypoint[]): Waypoint[] {
  const deduped: Waypoint[] = []
  for (const pt of raw) {
    const prev = deduped[deduped.length - 1]
    if (!prev || Math.hypot(pt.x - prev.x, pt.y - prev.y) > 1.5) {
      deduped.push({ x: Math.round(pt.x * 10) / 10, y: Math.round(pt.y * 10) / 10, r: pt.r })
    }
  }

  const simplified: Waypoint[] = []
  for (let i = 0; i < deduped.length; i++) {
    const curr = deduped[i]
    if (i === 0 || i === deduped.length - 1) {
      simplified.push(curr)
      continue
    }
    const prev = simplified[simplified.length - 1]
    const next = deduped[i + 1]
    const dx1 = curr.x - prev.x
    const dy1 = curr.y - prev.y
    const dx2 = next.x - curr.x
    const dy2 = next.y - curr.y
    const cross = Math.abs(dx1 * dy2 - dy1 * dx2)
    const dot = dx1 * dx2 + dy1 * dy2
    if (cross < 0.5 && dot > 0) {
      continue
    }
    simplified.push(curr)
  }

  return simplified
}

function buildRoundedPath(rawPoints: Waypoint[], defaultRadius: number): string {
  const points = cleanWaypoints(rawPoints)
  if (points.length < 2) return ''

  let d = `M ${points[0].x} ${points[0].y}`

  for (let i = 1; i < points.length - 1; i++) {
    const prev = points[i - 1]
    const curr = points[i]
    const next = points[i + 1]

    const vx1 = prev.x - curr.x
    const vy1 = prev.y - curr.y
    const len1 = Math.hypot(vx1, vy1)

    const vx2 = next.x - curr.x
    const vy2 = next.y - curr.y
    const len2 = Math.hypot(vx2, vy2)

    if (len1 < 1 || len2 < 1) {
      d += ` L ${curr.x} ${curr.y}`
      continue
    }

    const r = Math.min(curr.r ?? defaultRadius, len1 * 0.45, len2 * 0.45)
    const sx = curr.x + (vx1 / len1) * r
    const sy = curr.y + (vy1 / len1) * r
    const ex = curr.x + (vx2 / len2) * r
    const ey = curr.y + (vy2 / len2) * r

    d += ` L ${sx.toFixed(1)} ${sy.toFixed(1)} Q ${curr.x.toFixed(1)} ${curr.y.toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)}`
  }

  const last = points[points.length - 1]
  d += ` L ${last.x} ${last.y}`
  return d
}

function buildGitBranchPath(mainX: number, branchX: number, yFork: number, yMerge: number): string {
  const span = Math.max(40, yMerge - yFork)
  const curveH = Math.min(46, span * 0.28)
  const yEnter = yFork + curveH
  const yExit = yMerge - curveH
  return [
    `M ${mainX.toFixed(1)} ${yFork.toFixed(1)}`,
    `C ${mainX.toFixed(1)} ${(yFork + curveH * 0.58).toFixed(1)}`,
    `${branchX.toFixed(1)} ${(yEnter - curveH * 0.58).toFixed(1)}`,
    `${branchX.toFixed(1)} ${yEnter.toFixed(1)}`,
    `L ${branchX.toFixed(1)} ${yExit.toFixed(1)}`,
    `C ${branchX.toFixed(1)} ${(yExit + curveH * 0.58).toFixed(1)}`,
    `${mainX.toFixed(1)} ${(yMerge - curveH * 0.58).toFixed(1)}`,
    `${mainX.toFixed(1)} ${yMerge.toFixed(1)}`,
  ].join(' ')
}

function buildTraceGeometry(mainEl: HTMLElement): TraceGeometry | null {
  const width = mainEl.offsetWidth
  const height = mainEl.offsetHeight
  if (width < 280 || height < 400) return null

  const ledger = measureBox(mainEl.querySelector('[data-trace="ledger"]'), mainEl)
  const experienceHeader = measureBox(mainEl.querySelector('[data-trace="experience-header"]'), mainEl)
  const workHeader = measureBox(mainEl.querySelector('[data-trace="work-header"]'), mainEl)
  const flagships = Array.from(mainEl.querySelectorAll('[data-trace="flagship"]'))
    .map((el) => measureBox(el, mainEl))
    .filter((b): b is Box => b !== null)
  const secondary = measureBox(mainEl.querySelector('[data-trace="secondary"]'), mainEl)
  const stackHeader = measureBox(mainEl.querySelector('[data-trace="stack-header"]'), mainEl)
  const stackCol = measureBox(mainEl.querySelector('[data-trace="stack-col"]'), mainEl)
  const eduCol = measureBox(mainEl.querySelector('[data-trace="edu-col"]'), mainEl)
  const ossHeader = measureBox(mainEl.querySelector('[data-trace="oss-header"]'), mainEl)
  const ossLedger = measureBox(mainEl.querySelector('[data-trace="oss-ledger"]'), mainEl)
  const ossRows = Array.from(mainEl.querySelectorAll('[data-trace="oss-row"]'))
    .map((el) => measureBox(el, mainEl))
    .filter((b): b is Box => b !== null)
  const contactCard = measureBox(mainEl.querySelector('[data-trace="contact-card"]'), mainEl)

  if (!ledger || !contactCard) return null

  const isMobile = width < 760
  const nodes: TraceNode[] = []
  let busPath: SpanPath | null = null
  let branchPath: SpanPath | null = null

  if (isMobile) {
    const railX = Math.max(8, Math.round(ledger.left * 0.5))
    const startY = Math.max(24, ledger.top - 32)
    const dockX = contactCard.centerX
    const dockY = contactCard.top - 2
    const bridgeY = Math.max(startY + 60, contactCard.top - 26)

    const points: Waypoint[] = [
      { x: railX, y: startY },
      { x: railX, y: bridgeY, r: 16 },
      { x: dockX, y: bridgeY, r: 16 },
      { x: dockX, y: dockY },
    ]

    nodes.push({ id: 'origin', x: railX, y: startY, tone: 'cobalt', kind: 'origin' })
    if (experienceHeader) {
      nodes.push({ id: 'experience', x: railX, y: experienceHeader.top + 16, tone: 'cobalt', kind: 'waypoint' })
    }
    if (workHeader) {
      nodes.push({ id: 'work', x: railX, y: workHeader.top + 16, tone: 'cobalt', kind: 'waypoint' })
    }
    if (stackHeader) {
      nodes.push({ id: 'stack', x: railX, y: stackHeader.top + 16, tone: 'cobalt', kind: 'waypoint' })
    }
    if (ossLedger && ossRows.length > 0) {
      const yFork = Math.max(ossLedger.top - 10, (ossHeader?.bottom ?? ossLedger.top) + 4)
      const yMerge = ossLedger.bottom + 10
      const hasBranchRoom = ledger.left >= 36
      const branchX = hasBranchRoom ? Math.max(6, railX - 10) : railX
      if (hasBranchRoom) {
        branchPath = {
          d: buildGitBranchPath(railX, branchX, yFork, yMerge),
          startY: yFork,
          endY: yMerge,
        }
      }
      nodes.push({ id: 'oss-fork', x: railX, y: yFork, tone: 'cobalt', kind: 'waypoint' })
      ossRows.forEach((row, idx) => {
        const cy = Math.min(yMerge - 18, Math.max(yFork + 18, row.top + 24))
        nodes.push({
          id: `oss-commit-${idx}`,
          x: branchX,
          y: cy,
          tone: 'emerald',
          kind: hasBranchRoom ? 'commit' : 'waypoint',
        })
      })
      nodes.push({ id: 'oss-merge', x: railX, y: yMerge, tone: 'cobalt', kind: 'merge' })
    }
    const dockRingY = contactCard.top - 10
    points[points.length - 1] = { x: dockX, y: contactCard.top + 2 }
    nodes.push({ id: 'contact-dock', x: dockX, y: dockRingY, tone: 'cobalt', kind: 'dock' })

    return {
      width,
      height,
      mainD: buildRoundedPath(points, 14),
      busPath: null,
      branchPath,
      nodes,
      ossStopRatio: ossLedger ? Math.min(0.92, Math.max(0.55, ossLedger.centerY / height)) : 0.78,
    }
  }

  const leftMargin = ledger.left
  const railOffset = leftMargin >= 56 ? 26 : Math.max(11, Math.round(leftMargin * 0.5))
  const xLeft = Math.max(12, ledger.left - railOffset)
  const xRight = Math.min(width - 12, ledger.right + railOffset)
  const xCenter = contactCard.centerX

  const originX = Math.round(ledger.left + ledger.width * 0.16)
  const originY = Math.max(36, ledger.top - 48)
  const ledgerTopY = ledger.top - 16
  const ledgerBottomY = ledger.bottom + 20

  const points: Waypoint[] = [
    { x: originX, y: originY },
    { x: originX, y: ledgerTopY, r: 16 },
    { x: xRight, y: ledgerTopY, r: 22 },
    { x: xRight, y: ledgerBottomY, r: 22 },
    { x: xLeft, y: ledgerBottomY, r: 22 },
  ]

  nodes.push({ id: 'origin', x: originX, y: originY, tone: 'cobalt', kind: 'origin' })

  if (experienceHeader) {
    nodes.push({ id: 'experience-entry', x: xLeft, y: experienceHeader.top + 22, tone: 'cobalt', kind: 'waypoint' })
  }

  if (workHeader) {
    nodes.push({ id: 'work-entry', x: xLeft, y: workHeader.top + 22, tone: 'cobalt', kind: 'waypoint' })
  }

  let currentX = xLeft

  if (flagships.length > 0) {
    for (let i = 0; i < flagships.length - 1; i++) {
      const currCard = flagships[i]
      const nextCard = flagships[i + 1]
      const gapY = (currCard.bottom + nextCard.top) / 2
      const nextX = i % 2 === 0 ? xRight : xLeft
      const cornerR = Math.min(13, Math.max(8, (nextCard.top - currCard.bottom) * 0.46))

      points.push({ x: currentX, y: gapY, r: cornerR })
      points.push({ x: nextX, y: gapY, r: cornerR })

      nodes.push({
        id: `work-turn-${i}`,
        x: Math.round((currentX + nextX) / 2),
        y: gapY,
        tone: 'cobalt',
        kind: 'waypoint',
      })

      currentX = nextX
    }

    const workTailBox = secondary ?? flagships[flagships.length - 1]
    const afterWorkY = workTailBox.bottom + 36
    points.push({ x: currentX, y: afterWorkY, r: 22 })
  }

  const hasTwoStackCols = Boolean(stackCol && eduCol && eduCol.left > stackCol.right + 8)

  if (stackHeader && stackCol) {
    if (hasTwoStackCols && eduCol) {
      const stackGridTop = Math.min(stackCol.top, eduCol.top)
      const turnIntoSeamY = (stackHeader.bottom + stackGridTop) / 2
      const stackX = (stackCol.right + eduCol.left) / 2
      const turnRadius = Math.min(14, Math.max(8, (stackGridTop - stackHeader.bottom) * 0.42))

      points.push({ x: currentX, y: turnIntoSeamY, r: turnRadius })
      points.push({ x: stackX, y: turnIntoSeamY, r: turnRadius })
      nodes.push({ id: 'stack-entry', x: stackX, y: turnIntoSeamY, tone: 'cobalt', kind: 'waypoint' })

      const seamTop = Math.max(stackCol.top, eduCol.top) + 22
      const seamBottom = Math.min(stackCol.bottom, eduCol.bottom) - 22
      if (seamBottom - seamTop > 120) {
        const busX = stackX + 7
        const busPoints: Waypoint[] = [
          { x: stackX, y: seamTop },
          { x: busX, y: seamTop + 14, r: 6 },
          { x: busX, y: seamBottom - 14, r: 6 },
          { x: stackX, y: seamBottom },
        ]
        busPath = {
          d: buildRoundedPath(busPoints, 6),
          startY: seamTop,
          endY: seamBottom,
        }
        nodes.push({
          id: 'stack-mid',
          x: stackX,
          y: Math.round((seamTop + seamBottom) / 2),
          tone: 'cobalt',
          kind: 'waypoint',
        })
      }

      const stackBottomY = Math.max(stackCol.bottom, eduCol.bottom) + 36
      points.push({ x: stackX, y: stackBottomY, r: 22 })
      currentX = stackX
    } else {
      const stackEntryY = stackHeader.top - 32
      points.push({ x: currentX, y: stackEntryY, r: 22 })
      points.push({ x: xRight, y: stackEntryY, r: 22 })
      nodes.push({ id: 'stack-entry', x: xRight, y: stackHeader.top + 18, tone: 'cobalt', kind: 'waypoint' })
      const stackBottomY = Math.max(stackCol.bottom, eduCol?.bottom ?? stackCol.bottom) + 36
      points.push({ x: xRight, y: stackBottomY, r: 22 })
      currentX = xRight
    }
  }

  if (ossHeader && ossLedger) {
    const ossEntryY = ossHeader.top - 36
    points.push({ x: currentX, y: ossEntryY, r: 22 })
    points.push({ x: xLeft, y: ossEntryY, r: 22 })
    currentX = xLeft

    const yFork = ossLedger.top + 6
    const yMerge = ossLedger.bottom - 6
    const canBranchOuter = xLeft >= 40
    const branchX = canBranchOuter ? xLeft - 24 : Math.max(6, xLeft - 10)

    if (yMerge - yFork > 80) {
      branchPath = {
        d: buildGitBranchPath(xLeft, branchX, yFork, yMerge),
        startY: yFork,
        endY: yMerge,
      }
      nodes.push({ id: 'oss-fork', x: xLeft, y: yFork, tone: 'cobalt', kind: 'waypoint' })
      ossRows.forEach((row, idx) => {
        const cy = Math.min(yMerge - 24, Math.max(yFork + 26, row.top + 30))
        nodes.push({
          id: `oss-commit-${idx}`,
          x: branchX,
          y: cy,
          tone: 'emerald',
          kind: 'commit',
        })
      })
      nodes.push({ id: 'oss-merge', x: xLeft, y: yMerge, tone: 'cobalt', kind: 'merge' })
    }
  }

  const dockY = contactCard.top + 2
  const dockRingY = contactCard.top - 11
  const dockBridgeY = Math.max((ossLedger?.bottom ?? ledger.bottom) + 28, contactCard.top - 42)

  points.push({ x: currentX, y: dockBridgeY, r: 22 })
  points.push({ x: xCenter, y: dockBridgeY, r: 20 })
  points.push({ x: xCenter, y: dockY })

  nodes.push({ id: 'contact-dock', x: xCenter, y: dockRingY, tone: 'cobalt', kind: 'dock' })

  const ossStopRatio = ossLedger
    ? Math.min(0.92, Math.max(0.55, ossLedger.centerY / height))
    : 0.78

  return {
    width,
    height,
    mainD: buildRoundedPath(points, 20),
    busPath,
    branchPath,
    nodes,
    ossStopRatio,
  }
}

function buildPathMetrics(
  mainPathEl: SVGPathElement,
  busPathEl: SVGPathElement | null,
  branchPathEl: SVGPathElement | null,
  nodes: TraceNode[],
): PathMetrics {
  const totalLength = mainPathEl.getTotalLength()
  const samples: PathSample[] = []

  for (let i = 0; i <= MAIN_SAMPLE_COUNT; i++) {
    const len = (i / MAIN_SAMPLE_COUNT) * totalLength
    const pt = mainPathEl.getPointAtLength(len)
    samples.push({ len, x: pt.x, y: pt.y, triggerY: pt.y })
  }

  let runStart = -1
  for (let i = 1; i < samples.length; i++) {
    const isFlat = Math.abs(samples[i].y - samples[i - 1].y) < 0.8
    if (isFlat && runStart === -1) {
      runStart = i - 1
    } else if (!isFlat && runStart !== -1) {
      const runEnd = i - 1
      if (runEnd - runStart >= 3) {
        const yMid = (samples[runStart].y + samples[runEnd].y) / 2
        const runLen = samples[runEnd].len - samples[runStart].len
        const band = Math.min(34, Math.max(10, runLen * 0.032))
        for (let k = runStart; k <= runEnd; k++) {
          const t = (k - runStart) / (runEnd - runStart)
          samples[k].triggerY = yMid - band + t * (band * 2)
        }
      }
      runStart = -1
    }
  }

  for (let i = 1; i < samples.length; i++) {
    if (samples[i].triggerY <= samples[i - 1].triggerY + 0.25) {
      samples[i].triggerY = samples[i - 1].triggerY + 0.25
    }
  }

  const busLength = busPathEl ? busPathEl.getTotalLength() : 0
  const branchLength = branchPathEl ? branchPathEl.getTotalLength() : 0
  const branchSamples: { len: number; x: number; y: number }[] = []

  if (branchPathEl && branchLength > 0) {
    for (let i = 0; i <= BRANCH_SAMPLE_COUNT; i++) {
      const len = (i / BRANCH_SAMPLE_COUNT) * branchLength
      const pt = branchPathEl.getPointAtLength(len)
      branchSamples.push({ len, x: pt.x, y: pt.y })
    }
  }

  const nodeLengths = new Map<string, number>()
  for (const node of nodes) {
    if (node.kind === 'commit') continue
    let bestLen = 0
    let bestDist = Infinity
    for (const s of samples) {
      const dist = Math.hypot(s.x - node.x, s.y - node.y)
      if (dist < bestDist) {
        bestDist = dist
        bestLen = s.len
      }
    }
    nodeLengths.set(node.id, bestLen)
  }

  return {
    totalLength,
    samples,
    startY: samples[0]?.y ?? 0,
    endY: samples[samples.length - 1]?.y ?? 0,
    busLength,
    branchLength,
    branchSamples,
    nodeLengths,
  }
}

function lookupLengthForY(samples: PathSample[], targetY: number): number {
  const last = samples.length - 1
  if (last <= 0) return 0
  if (targetY <= samples[0].triggerY) return 0
  if (targetY >= samples[last].triggerY) return samples[last].len

  let lo = 0
  let hi = last
  while (lo + 1 < hi) {
    const mid = (lo + hi) >> 1
    if (samples[mid].triggerY <= targetY) {
      lo = mid
    } else {
      hi = mid
    }
  }

  const a = samples[lo]
  const b = samples[hi]
  const span = b.triggerY - a.triggerY
  const t = span > 0 ? (targetY - a.triggerY) / span : 0
  return a.len + (b.len - a.len) * t
}

function interpolatePointAtLength(
  samples: { len: number; x: number; y: number }[],
  targetLen: number,
): { x: number; y: number } {
  const last = samples.length - 1
  if (last <= 0) return { x: 0, y: 0 }
  if (targetLen <= 0) return { x: samples[0].x, y: samples[0].y }
  if (targetLen >= samples[last].len) return { x: samples[last].x, y: samples[last].y }

  const frac = (targetLen / samples[last].len) * last
  const idx = Math.min(last - 1, Math.floor(frac))
  const t = frac - idx
  const a = samples[idx]
  const b = samples[idx + 1]
  return {
    x: a.x + (b.x - a.x) * t,
    y: a.y + (b.y - a.y) * t,
  }
}

export function ScrollTrace({ containerRef }: ScrollTraceProps) {
  const prefersReducedMotion = useReducedMotion()
  const [geometry, setGeometry] = useState<TraceGeometry | null>(null)

  const mainPathRef = useRef<SVGPathElement>(null)
  const busPathRef = useRef<SVGPathElement>(null)
  const branchPathRef = useRef<SVGPathElement>(null)
  const headGroupRef = useRef<SVGGElement>(null)
  const branchHeadRef = useRef<SVGGElement>(null)
  const nodeRefs = useRef<Map<string, SVGGElement>>(new Map())
  const metricsRef = useRef<PathMetrics | null>(null)
  const geometryRef = useRef<TraceGeometry | null>(null)

  const targetLength = useMotionValue(0)
  const smoothLength = useSpring(targetLength, {
    stiffness: 210,
    damping: 30,
    mass: 0.32,
    restDelta: 0.5,
  })

  geometryRef.current = geometry

  useEffect(() => {
    const mainEl = containerRef.current
    if (!mainEl) return

    let rafId = 0
    let settleTimer: ReturnType<typeof setTimeout> | null = null

    const computeNow = () => {
      const next = buildTraceGeometry(mainEl)
      if (!next) return
      setGeometry((prev) => {
        if (
          prev &&
          prev.width === next.width &&
          prev.height === next.height &&
          prev.mainD === next.mainD &&
          prev.busPath?.d === next.busPath?.d &&
          prev.branchPath?.d === next.branchPath?.d &&
          prev.nodes.length === next.nodes.length
        ) {
          return prev
        }
        return next
      })
    }

    const scheduleMeasure = () => {
      cancelAnimationFrame(rafId)
      rafId = requestAnimationFrame(computeNow)
      if (settleTimer) clearTimeout(settleTimer)
      settleTimer = setTimeout(computeNow, 420)
    }

    scheduleMeasure()

    const resizeObserver = new ResizeObserver(scheduleMeasure)
    resizeObserver.observe(mainEl)

    const mutationObserver = new MutationObserver(scheduleMeasure)
    mutationObserver.observe(mainEl, { childList: true, subtree: true })

    window.addEventListener('resize', scheduleMeasure, { passive: true })

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(scheduleMeasure).catch(() => {})
    }

    return () => {
      cancelAnimationFrame(rafId)
      if (settleTimer) clearTimeout(settleTimer)
      resizeObserver.disconnect()
      mutationObserver.disconnect()
      window.removeEventListener('resize', scheduleMeasure)
    }
  }, [containerRef])

  useLayoutEffect(() => {
    if (prefersReducedMotion || !geometry || !mainPathRef.current) return

    const metrics = buildPathMetrics(
      mainPathRef.current,
      busPathRef.current,
      branchPathRef.current,
      geometry.nodes,
    )
    metricsRef.current = metrics

    mainPathRef.current.style.strokeDasharray = `${metrics.totalLength}`
    if (busPathRef.current && metrics.busLength > 0) {
      busPathRef.current.style.strokeDasharray = `${metrics.busLength}`
    }
    if (branchPathRef.current && metrics.branchLength > 0) {
      branchPathRef.current.style.strokeDasharray = `${metrics.branchLength}`
    }

    const applyAtLength = (len: number) => {
      const m = metricsRef.current
      const g = geometryRef.current
      if (!m || !g || !mainPathRef.current) return

      const clampedLen = Math.min(m.totalLength, Math.max(0, len))
      mainPathRef.current.style.strokeDashoffset = `${m.totalLength - clampedLen}`

      const headPt = interpolatePointAtLength(m.samples, clampedLen)
      let branchHeadY = -Infinity

      if (headGroupRef.current) {
        headGroupRef.current.setAttribute(
          'transform',
          `translate(${headPt.x.toFixed(1)} ${headPt.y.toFixed(1)})`,
        )
        const nearEnd = clampedLen >= m.totalLength - 6
        headGroupRef.current.classList.toggle(styles.headVisible, !nearEnd)
      }

      if (g.busPath && busPathRef.current && m.busLength > 0) {
        const busSpan = Math.max(1, g.busPath.endY - g.busPath.startY)
        const busProgress = Math.min(1, Math.max(0, (headPt.y - g.busPath.startY) / busSpan))
        busPathRef.current.style.strokeDashoffset = `${m.busLength * (1 - busProgress)}`
      }

      if (g.branchPath && branchPathRef.current && m.branchLength > 0) {
        const branchSpan = Math.max(1, g.branchPath.endY - g.branchPath.startY)
        const branchProgress = Math.min(
          1,
          Math.max(0, (headPt.y - g.branchPath.startY) / branchSpan),
        )
        branchPathRef.current.style.strokeDashoffset = `${m.branchLength * (1 - branchProgress)}`

        if (m.branchSamples.length > 0) {
          const bPt = interpolatePointAtLength(
            m.branchSamples,
            branchProgress * m.branchLength,
          )
          branchHeadY = branchProgress > 0 ? bPt.y : -Infinity
          if (branchHeadRef.current) {
            branchHeadRef.current.setAttribute(
              'transform',
              `translate(${bPt.x.toFixed(1)} ${bPt.y.toFixed(1)})`,
            )
            const showBranchHead = branchProgress > 0.02 && branchProgress < 0.985
            branchHeadRef.current.classList.toggle(styles.headVisible, showBranchHead)
          }
        }
      }

      for (const node of g.nodes) {
        const el = nodeRefs.current.get(node.id)
        if (!el) continue
        let isActive = false
        if (node.kind === 'origin') {
          isActive = true
        } else if (node.kind === 'dock') {
          isActive = clampedLen >= m.totalLength - 14
        } else if (node.kind === 'commit') {
          isActive = branchHeadY >= node.y - 4
        } else {
          const nodeLen = m.nodeLengths.get(node.id) ?? Infinity
          isActive = clampedLen >= nodeLen - 6
        }
        if (el.dataset.active !== String(isActive)) {
          el.dataset.active = String(isActive)
        }
      }
    }

    const syncScrollTarget = (jumpImmediately = false) => {
      const m = metricsRef.current
      if (!m) return
      const docHeight = document.documentElement.scrollHeight
      const maxScroll = Math.max(1, docHeight - window.innerHeight)
      const scrollProgress = Math.min(1, Math.max(0, window.scrollY / maxScroll))
      const startTriggerY = m.samples[0]?.triggerY ?? m.startY
      const endTriggerY = m.samples[m.samples.length - 1]?.triggerY ?? m.endY
      const focusY = startTriggerY + scrollProgress * Math.max(1, endTriggerY - startTriggerY)
      const desiredLen = lookupLengthForY(m.samples, focusY)

      if (jumpImmediately) {
        targetLength.jump(desiredLen)
        smoothLength.jump(desiredLen)
        applyAtLength(desiredLen)
      } else {
        targetLength.set(desiredLen)
      }
    }

    syncScrollTarget(true)

    const unsubSpring = smoothLength.on('change', applyAtLength)
    const onScroll = () => syncScrollTarget(false)

    window.addEventListener('scroll', onScroll, { passive: true })

    return () => {
      unsubSpring()
      window.removeEventListener('scroll', onScroll)
    }
  }, [geometry, prefersReducedMotion, smoothLength, targetLength])

  if (!geometry) return null

  return (
    <div className={styles.overlay} aria-hidden="true">
      <svg
        className={styles.svg}
        width={geometry.width}
        height={geometry.height}
        viewBox={`0 0 ${geometry.width} ${geometry.height}`}
        fill="none"
      >
        <defs>
          <linearGradient
            id="scrollTraceMainGrad"
            gradientUnits="userSpaceOnUse"
            x1="0"
            y1="0"
            x2="0"
            y2={geometry.height}
          >
            <stop offset="0%" stopColor="#1b49d6" />
            <stop offset="48%" stopColor="#2b5ef0" />
            <stop offset={`${Math.round(geometry.ossStopRatio * 100)}%`} stopColor="#1660b8" />
            <stop offset="100%" stopColor="#1b49d6" />
          </linearGradient>

          <filter id="scrollTraceHeadGlow" x="-120%" y="-120%" width="340%" height="340%">
            <feGaussianBlur stdDeviation="3.2" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {prefersReducedMotion ? (
          <>
            <path d={geometry.mainD} className={styles.reducedMain} />
            {geometry.busPath && (
              <path d={geometry.busPath.d} className={styles.reducedBus} />
            )}
            {geometry.branchPath && (
              <path d={geometry.branchPath.d} className={styles.reducedBranch} />
            )}
            {geometry.nodes.map((node) => (
              <g
                key={node.id}
                className={`${styles.nodeGroup} ${
                  node.tone === 'emerald' ? styles.nodeEmerald : ''
                }`}
                data-active="true"
              >
                <circle cx={node.x} cy={node.y} r={node.kind === 'dock' ? 6 : 4.5} className={styles.nodeOuter} />
                <circle cx={node.x} cy={node.y} r={node.kind === 'dock' ? 2.5 : 2} className={styles.nodeInner} />
              </g>
            ))}
          </>
        ) : (
          <>
            <path d={geometry.mainD} className={styles.guideMain} />
            {geometry.busPath && (
              <path d={geometry.busPath.d} className={styles.guideBus} />
            )}
            {geometry.branchPath && (
              <path d={geometry.branchPath.d} className={styles.guideBranch} />
            )}

            <path ref={mainPathRef} d={geometry.mainD} className={styles.activeMain} />
            {geometry.busPath && (
              <path ref={busPathRef} d={geometry.busPath.d} className={styles.activeBus} />
            )}
            {geometry.branchPath && (
              <path ref={branchPathRef} d={geometry.branchPath.d} className={styles.activeBranch} />
            )}

            {geometry.nodes.map((node) => {
              const outerRadius =
                node.kind === 'dock' || node.kind === 'merge'
                  ? 6.5
                  : node.kind === 'origin'
                    ? 5.5
                    : 4.5
              const innerRadius = node.kind === 'dock' || node.kind === 'merge' ? 2.8 : 2.1
              return (
                <g
                  key={node.id}
                  ref={(el) => {
                    if (el) {
                      nodeRefs.current.set(node.id, el)
                    } else {
                      nodeRefs.current.delete(node.id)
                    }
                  }}
                  className={`${styles.nodeGroup} ${
                    node.tone === 'emerald' ? styles.nodeEmerald : ''
                  } ${node.kind === 'dock' ? styles.nodeDock : ''}`}
                  data-active="false"
                >
                  <circle cx={node.x} cy={node.y} r={outerRadius + 1} className={styles.nodeRipple} />
                  <circle cx={node.x} cy={node.y} r={outerRadius} className={styles.nodeOuter} />
                  <circle cx={node.x} cy={node.y} r={innerRadius} className={styles.nodeInner} />
                </g>
              )
            })}

            {geometry.branchPath && (
              <g ref={branchHeadRef} className={styles.headGroup}>
                <circle cx="0" cy="0" r="8" className={styles.branchHeadHalo} />
                <circle cx="0" cy="0" r="3.6" className={styles.branchHeadCore} />
              </g>
            )}

            <g ref={headGroupRef} className={styles.headGroup} filter="url(#scrollTraceHeadGlow)">
              <circle cx="0" cy="0" r="11" className={styles.headHalo} />
              <circle cx="0" cy="0" r="5" className={styles.headRing} />
              <circle cx="0" cy="0" r="2.4" className={styles.headCore} />
            </g>
          </>
        )}
      </svg>
    </div>
  )
}
