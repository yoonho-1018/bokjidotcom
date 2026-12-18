import { useState } from 'react'
import { content } from '../content.js'

const storageKey = 'bokjidotcom-waitlist'
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function readWaitlist() {
  try {
    const stored = window.localStorage.getItem(storageKey)
    const parsed = stored === null ? [] : JSON.parse(stored)

    if (!Array.isArray(parsed)) {
      return { emails: [], hasError: true }
    }

    const emails = [
      ...new Set(
        parsed
          .filter((email) => typeof email === 'string')
          .map((email) => email.trim().toLowerCase())
          .filter(Boolean),
      ),
    ]

    return { emails, hasError: false }
  } catch {
    return { emails: [], hasError: true }
  }
}

function Waitlist() {
  const { waitlist } = content
  const [initialState] = useState(readWaitlist)
  const [emails, setEmails] = useState(initialState.emails)
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState(
    initialState.hasError
      ? { type: 'error', text: waitlist.storageError }
      : { type: '', text: '' },
  )

  function handleSubmit(event) {
    event.preventDefault()
    const normalizedEmail = email.trim().toLowerCase()

    if (!emailPattern.test(normalizedEmail)) {
      setMessage({ type: 'error', text: waitlist.error })
      return
    }

    if (emails.includes(normalizedEmail)) {
      setMessage({ type: 'error', text: waitlist.duplicate })
      return
    }

    const nextEmails = [...emails, normalizedEmail]

    try {
      window.localStorage.setItem(storageKey, JSON.stringify(nextEmails))
      setEmails(nextEmails)
      setEmail('')
      setMessage({ type: 'success', text: waitlist.done })
    } catch {
      setMessage({ type: 'error', text: waitlist.storageError })
    }
  }

  return (
    <section className="content-section waitlist-section" id="waitlist">
      <div className="page-container">
        <div className="waitlist-panel">
          <div className="waitlist-heading">
            <p className="eyebrow">{waitlist.eyebrow}</p>
            <h2>{waitlist.title}</h2>
            <p>{waitlist.description}</p>
          </div>
          <form className="waitlist-form" onSubmit={handleSubmit} noValidate>
            <label htmlFor="waitlist-email">{waitlist.emailLabel}</label>
            <div className="waitlist-controls">
              <input
                autoComplete="email"
                id="waitlist-email"
                inputMode="email"
                name="email"
                onChange={(event) => setEmail(event.target.value)}
                placeholder={waitlist.placeholder}
                type="email"
                value={email}
              />
              <button className="button" type="submit">
                {waitlist.submit}
              </button>
            </div>
            <p
              aria-live="polite"
              className={`waitlist-message${message.type ? ` is-${message.type}` : ''}`}
              role={message.type === 'error' ? 'alert' : 'status'}
            >
              {message.text}
            </p>
          </form>
          <p className="waitlist-count">
            {waitlist.count.replace('{count}', String(emails.length))}
          </p>
        </div>
      </div>
    </section>
  )
}

export default Waitlist
