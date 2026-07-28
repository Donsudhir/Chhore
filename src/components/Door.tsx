import { useEffect, useState, type FormEvent } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { COPY, WAITLIST_SEED } from '../copy'
import { getWaitlistCount, joinWaitlist } from '../lib/waitlist'

type Status = 'idle' | 'loading' | 'success' | 'error'

export function Door() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<Status>('idle')
  const [error, setError] = useState('')
  const [count, setCount] = useState(WAITLIST_SEED)

  useEffect(() => {
    setCount(getWaitlistCount(WAITLIST_SEED))
  }, [])

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    setError('')
    setStatus('loading')
    try {
      const result = await joinWaitlist(email, WAITLIST_SEED)
      setCount(result.count)
      setStatus('success')
      setEmail('')
    } catch (err) {
      setStatus('error')
      setError(
        err instanceof Error && err.message === 'invalid'
          ? COPY.errorInvalid
          : COPY.errorGeneric,
      )
    }
  }

  return (
    <section id="join" className="door" aria-label="Join the free">
      <div className="door__media" aria-hidden="true">
        <img
          src="/images/silhouette-edge.png"
          alt=""
          width={1200}
          height={1600}
          sizes="100vw"
          loading="lazy"
          decoding="async"
        />
      </div>
      <div className="door__scrim" aria-hidden="true" />

      <motion.div
        className="door__inner"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      >
        <p className="door__coming">{COPY.coming}</p>
        <h2 className="door__turn">{COPY.turn}</h2>
        <p className="door__filter">{COPY.filter}</p>
        <p className="door__counter">
          <strong>{count.toLocaleString('en-IN')}</strong> {COPY.counterSuffix}
        </p>

        <AnimatePresence mode="wait">
          {status === 'success' ? (
            <motion.div
              key="success"
              className="success"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              role="status"
            >
              <img
                className="success__logo"
                src="/images/logo-red.png"
                alt=""
                width={394}
                height={609}
                aria-hidden="true"
              />
              <p className="success__title">{COPY.successTitle}</p>
              <p className="success__serial">
                Number <strong>#{count.toLocaleString('en-IN')}</strong> {COPY.successSerialSuffix}
              </p>
              <p className="success__body">{COPY.successBody}</p>
            </motion.div>
          ) : (
            <motion.form
              key="form"
              className="waitlist"
              onSubmit={onSubmit}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              noValidate
            >
              <label className="waitlist__label" htmlFor="waitlist-email">
                {COPY.emailLabel}
              </label>
              <div className="waitlist__row">
                <input
                  id="waitlist-email"
                  className="waitlist__input"
                  type="email"
                  name="email"
                  autoComplete="email"
                  inputMode="email"
                  placeholder={COPY.emailPlaceholder}
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value)
                    if (status === 'error') setStatus('idle')
                  }}
                  required
                  disabled={status === 'loading'}
                  aria-invalid={status === 'error'}
                  aria-describedby={status === 'error' ? 'waitlist-error' : undefined}
                />
                <button
                  className="waitlist__submit"
                  type="submit"
                  disabled={status === 'loading'}
                >
                  {status === 'loading' ? COPY.submitLoading : COPY.submitIdle}
                </button>
              </div>
              {status === 'error' && (
                <p id="waitlist-error" className="waitlist__error" role="alert">
                  {error}
                </p>
              )}
            </motion.form>
          )}
        </AnimatePresence>

        <a
          className="door__ig"
          href={COPY.igHref}
          target="_blank"
          rel="noopener noreferrer"
        >
          {COPY.igLabel}
          <span>{COPY.igHandle}</span>
        </a>

        <p className="door__footer">{COPY.footer}</p>
      </motion.div>
    </section>
  )
}
