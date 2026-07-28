import { motion } from 'motion/react'
import { COPY } from '../copy'

export function Hero() {
  return (
    <section className="hero" aria-label="Chhore">
      <div className="hero__media">
        <img
          src="/images/hero-atmosphere.png"
          alt=""
          width={1920}
          height={1080}
          fetchPriority="high"
          sizes="100vw"
          decoding="async"
        />
      </div>
      <div className="hero__scrim" aria-hidden="true" />

      <div className="hero__content">
        <motion.h1
          className="brand-mark"
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        >
          {COPY.brand}
        </motion.h1>

        <motion.p
          className="hero__line"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
        >
          {COPY.heroLine}
        </motion.p>

        <motion.a
          href="#manifesto"
          className="hero__cue"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.85 }}
          transition={{ duration: 0.8, delay: 0.85 }}
        >
          <span className="hero__cue-line" aria-hidden="true" />
          {COPY.scrollCue}
        </motion.a>
      </div>
    </section>
  )
}
