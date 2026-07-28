import { motion } from 'motion/react'
import { COPY } from '../copy'

const EASE = [0.22, 1, 0.36, 1] as const

export function Hero() {
  const letters = COPY.brand.split('')

  return (
    <section className="hero" aria-label="Chhore">
      <div className="hero__media">
        <picture>
          <source media="(max-width: 767px)" srcSet="/images/hero-portrait.png" />
          <motion.img
            src="/images/hero-atmosphere.png"
            alt=""
            width={1920}
            height={1080}
            fetchPriority="high"
            sizes="100vw"
            decoding="async"
            initial={{ scale: 1.12 }}
            animate={{ scale: 1.04 }}
            transition={{ duration: 2.4, ease: EASE }}
          />
        </picture>
      </div>
      <div className="hero__scrim" aria-hidden="true" />

      <div className="hero__logo">
        <motion.img
          src="/images/logo-bone.png"
          alt="Chhore mark — a hand holding an open eye"
          width={394}
          height={609}
          fetchPriority="high"
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 0.72, scale: 1 }}
          transition={{ duration: 1.4, delay: 0.1, ease: EASE }}
        />
      </div>

      <div className="hero__content">
        <h1 className="brand-mark" aria-label={COPY.brand}>
          {letters.map((letter, i) => (
            <motion.span
              key={i}
              className="brand-mark__letter"
              aria-hidden="true"
              initial={{ opacity: 0, y: '0.35em' }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.12 + i * 0.07, ease: EASE }}
            >
              {letter}
            </motion.span>
          ))}
        </h1>

        <motion.p
          className="hero__line"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.75, ease: EASE }}
        >
          <span className="pulse-dot" aria-hidden="true" />
          {COPY.heroLine}
        </motion.p>

        <motion.a
          href="#manifesto"
          className="hero__cue"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.85 }}
          transition={{ duration: 0.8, delay: 1.2 }}
        >
          <span className="hero__cue-line" aria-hidden="true" />
          {COPY.scrollCue}
        </motion.a>
      </div>
    </section>
  )
}
