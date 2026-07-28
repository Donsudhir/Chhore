import { useEffect, useMemo, useRef, useState } from 'react'
import {
  motion,
  useMotionValue,
  useTransform,
  useReducedMotion,
  animate,
} from 'motion/react'

const TORN_KEY = 'chhore.torn'
const COMPLETE_AT = 0.55
const DRAG_DISTANCE = 0.42 // fraction of viewport height to fully tear

export function hasTornBefore(): boolean {
  try {
    // ?tear forces the ritual to replay (for demos and sharing)
    if (new URLSearchParams(window.location.search).has('tear')) return false
    return localStorage.getItem(TORN_KEY) === '1'
  } catch {
    return false
  }
}

function rememberTorn() {
  try {
    localStorage.setItem(TORN_KEY, '1')
  } catch {
    /* ignore */
  }
}

/** Jagged cloth edge as a clip-path polygon. Two halves share nothing —
    mismatched fibers read as torn threads. */
function jaggedEdge(seed: number, pointCount: number): number[] {
  const points: number[] = []
  let s = seed
  for (let i = 0; i <= pointCount; i++) {
    s = (s * 9301 + 49297) % 233280
    points.push((s / 233280) * 2 - 1) // -1..1
  }
  return points
}

function topClipPath(jitter: number[]): string {
  const n = jitter.length - 1
  const edgePoints = jitter.map(
    (j, i) => `${((i / n) * 100).toFixed(2)}% ${(95 + j * 3).toFixed(2)}%`,
  )
  return `polygon(0% 0%, 100% 0%, ${edgePoints.reverse().join(', ')}, 0% 0%)`
}

function bottomClipPath(jitter: number[]): string {
  const n = jitter.length - 1
  const edgePoints = jitter.map(
    (j, i) => `${((i / n) * 100).toFixed(2)}% ${(5 + j * 3).toFixed(2)}%`,
  )
  return `polygon(${edgePoints.join(', ')}, 100% 100%, 0% 100%)`
}

type Phase = 'idle' | 'torn' | 'exiting'

export function TearGate({
  onTorn,
  onExited,
}: {
  onTorn: () => void
  onExited: () => void
}) {
  const reduceMotion = useReducedMotion()
  const [phase, setPhase] = useState<Phase>('idle')
  const progress = useMotionValue(0)
  const dragState = useRef<{ startY: number; base: number } | null>(null)

  const clips = useMemo(() => {
    const top = topClipPath(jaggedEdge(7919, 26))
    const bottom = bottomClipPath(jaggedEdge(104729, 26))
    return { top, bottom }
  }, [])

  const topY = useTransform(progress, (p) => `${-p * 112}%`)
  const bottomY = useTransform(progress, (p) => `${p * 112}%`)
  const hintOpacity = useTransform(progress, [0, 0.12], [1, 0])
  const underScale = useTransform(progress, [0, 1], [0.86, 1])
  const underOpacity = useTransform(progress, [0.04, 0.5], [0, 1])

  useEffect(() => {
    const prev = document.documentElement.style.overflow
    document.documentElement.style.overflow = 'hidden'
    return () => {
      document.documentElement.style.overflow = prev
    }
  }, [])

  function complete() {
    if (phase !== 'idle') return
    setPhase('torn')
    rememberTorn()
    if ('vibrate' in navigator) navigator.vibrate?.(12)
    animate(progress, 1, { type: 'spring', stiffness: 120, damping: 20 }).then(
      () => {
        onTorn()
        // hold on the underworld beat, then let the gate dissolve
        setTimeout(() => setPhase('exiting'), 450)
      },
    )
  }

  function snapBack() {
    animate(progress, 0, { type: 'spring', stiffness: 380, damping: 26 })
  }

  function onPointerDown(e: React.PointerEvent<HTMLDivElement>) {
    if (phase !== 'idle' || reduceMotion) return
    dragState.current = { startY: e.clientY, base: progress.get() }
    e.currentTarget.setPointerCapture(e.pointerId)
  }

  function onPointerMove(e: React.PointerEvent<HTMLDivElement>) {
    const drag = dragState.current
    if (!drag || phase !== 'idle') return
    const dy = Math.abs(e.clientY - drag.startY)
    const raw = drag.base + dy / (window.innerHeight * DRAG_DISTANCE)
    // resistance: ordinary fights back at the start
    const eased = raw < 0.18 ? raw * 0.62 : raw - 0.068
    progress.set(Math.min(1, Math.max(0, eased)))
    if (progress.get() >= COMPLETE_AT) {
      dragState.current = null
      complete()
    }
  }

  function onPointerUp() {
    if (!dragState.current) return
    dragState.current = null
    if (phase === 'idle') snapBack()
  }

  function onKeyDown(e: React.KeyboardEvent) {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      complete()
    }
  }

  return (
    <motion.div
      className="tear"
      role="button"
      tabIndex={0}
      aria-label="Tear the ordinary open to enter Chhore"
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      onKeyDown={onKeyDown}
      animate={phase === 'exiting' ? { opacity: 0 } : { opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      onAnimationComplete={() => {
        if (phase === 'exiting') onExited()
      }}
    >
      <motion.div
        className="tear__under"
        style={{ scale: underScale, opacity: underOpacity }}
        aria-hidden="true"
      >
        <img src="/images/logo-red.png" alt="" width={394} height={609} />
        <p>You’re leaving.</p>
      </motion.div>

      <motion.div
        className="tear__half tear__half--top"
        style={{ y: topY, clipPath: clips.top }}
        aria-hidden="true"
      />

      <motion.div
        className="tear__half tear__half--bottom"
        style={{ y: bottomY, clipPath: clips.bottom }}
        aria-hidden="true"
      />

      <motion.div
        className="tear__seam"
        style={{ opacity: hintOpacity }}
        aria-hidden="true"
      >
        <span className="tear__stitch" />
        <span className="tear__pull">{reduceMotion ? 'tap' : 'tear'}</span>
        <span className="tear__stitch" />
      </motion.div>

      {!reduceMotion && (
        <motion.span
          className="tear__drag-cue"
          style={{ opacity: hintOpacity }}
          aria-hidden="true"
        >
          <svg width="14" height="18" viewBox="0 0 14 18" fill="none">
            <path
              d="M7 1v14M2 10.5 7 15.5l5-5"
              stroke="#66666a"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </motion.span>
      )}

      {reduceMotion && phase === 'idle' && (
        <button className="tear__leave-btn" onClick={complete} type="button">
          Tear
        </button>
      )}
    </motion.div>
  )
}
