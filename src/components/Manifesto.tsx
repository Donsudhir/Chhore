import { useRef, useState } from 'react'
import {
  motion,
  useScroll,
  useTransform,
  useMotionValueEvent,
  type MotionValue,
} from 'motion/react'
import { MANIFESTO_LINES } from '../copy'

export function Manifesto() {
  const trackRef = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end end'],
  })

  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    const idx = Math.min(
      MANIFESTO_LINES.length - 1,
      Math.max(0, Math.floor(v * MANIFESTO_LINES.length)),
    )
    setActive(idx)
  })

  return (
    <section id="manifesto" className="manifesto" aria-label="Manifesto">
      <div className="manifesto__track" ref={trackRef}>
        <div className="manifesto__sticky">
          <div className="manifesto__bg" aria-hidden="true">
            <img
              src="/images/fabric-texture.png"
              alt=""
              width={1600}
              height={1200}
              sizes="100vw"
              loading="lazy"
              decoding="async"
            />
          </div>

          <div className="manifesto__stage">
            {MANIFESTO_LINES.map((line, i) => (
              <ManifestoLine
                key={line}
                line={line}
                index={i}
                total={MANIFESTO_LINES.length}
                progress={scrollYProgress}
                isActive={active === i}
              />
            ))}
          </div>

          <div className="manifesto__progress" aria-hidden="true">
            {MANIFESTO_LINES.map((line, i) => (
              <span
                key={line}
                className={`manifesto__dot${active === i ? ' is-active' : ''}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function ManifestoLine({
  line,
  index,
  total,
  progress,
  isActive,
}: {
  line: string
  index: number
  total: number
  progress: MotionValue<number>
  isActive: boolean
}) {
  const start = index / total
  const mid = (index + 0.45) / total
  const end = (index + 1) / total

  const opacity = useTransform(progress, [start, mid, end], [0, 1, 0])
  const y = useTransform(progress, [start, mid, end], [36, 0, -36])

  return (
    <motion.p
      className="manifesto__line"
      style={{ opacity, y }}
      aria-hidden={!isActive}
    >
      {line}
    </motion.p>
  )
}
