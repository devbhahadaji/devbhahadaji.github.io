import { useState } from 'react'
import { m, useReducedMotion } from 'motion/react'
import { site } from '../../data'
import { Section } from '../ui/Section'

export function ContactForm() {
  const reduceMotion = useReducedMotion()
  const [status, setStatus] = useState('idle')
  const [error, setError] = useState('')

  async function handleSubmit(event) {
    event.preventDefault()
    setStatus('loading')
    setError('')
    const form = event.currentTarget

    try {
      const response = await fetch(site.contact.formAction, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' },
      })
      if (!response.ok) throw new Error('The message could not be sent. Please email me directly.')
      form.reset()
      setStatus('success')
    } catch (submissionError) {
      setStatus('error')
      setError(submissionError.message || 'The message could not be sent. Please email me directly.')
    }
  }

  return (
    <Section id="contact" className="contact-section">
      <div className="contact-stage">
        <m.div
          className="contact-stage__intro"
          initial={reduceMotion ? false : { x: '-6vw', opacity: 0.35 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.82, ease: [0.16, 1, 0.3, 1] }}
        >
          <h2>Let&apos;s build the next useful thing.</h2>
          <p>{site.contact.message}</p>
          <a href={`mailto:${site.contact.email}`} className="contact-email focus-ring">
            {site.contact.email}
          </a>
          <div className="contact-social">
            {site.social.map((item) => (
              <a key={item.name} href={item.url} target="_blank" rel="noreferrer" className="focus-ring">
                {item.name}
              </a>
            ))}
          </div>
        </m.div>

        <m.form
          onSubmit={handleSubmit}
          className="contact-form"
          initial={reduceMotion ? false : { y: 52, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.32 }}
          transition={{ duration: 0.78, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
        >
          <input type="hidden" name="_subject" value="Portfolio contact" />
          <label>
            <span>Name</span>
            <input name="name" required autoComplete="name" placeholder="Your name" />
          </label>
          <label>
            <span>Email</span>
            <input name="email" type="email" required autoComplete="email" placeholder="you@example.com" />
          </label>
          <label>
            <span>Message</span>
            <textarea name="message" required rows={4} placeholder="Tell me about the work" />
          </label>
          <m.button
            type="submit"
            disabled={status === 'loading'}
            whileTap={{ scale: 0.98 }}
            className="focus-ring"
          >
            {status === 'loading' ? 'Sending…' : 'Send message'}
          </m.button>
          <div className="contact-form__status" aria-live="polite">
            {status === 'success' ? <p>Message sent. I&apos;ll get back to you soon.</p> : null}
            {status === 'error' ? <p className="is-error">{error}</p> : null}
          </div>
        </m.form>
      </div>
    </Section>
  )
}
