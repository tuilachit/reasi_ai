import { useEffect, useRef, useState } from 'react'
import './SignupForm.css'
import { getSource } from './lib/signupSource.js'
import { supabase } from './lib/supabaseClient.js'
import { submitSignup } from './lib/waitlist.js'

const EMPTY = { email: '', weeklySupermarket: '', weeklySuburb: '' }

const FIELDS = [
  { name: 'email', label: 'Email', type: 'email', autoComplete: 'email' },
  { name: 'weeklySupermarket', label: 'Your usual supermarket', type: 'text', autoComplete: 'off' },
  { name: 'weeklySuburb', label: 'Your suburb', type: 'text', autoComplete: 'address-level2' },
]

// The waitlist form at the end of every guide, so readers can join without leaving the page.
export default function SignupForm() {
  const [values, setValues] = useState(EMPTY)
  const [error, setError] = useState('')
  const [status, setStatus] = useState('ready')
  const doneRef = useRef(null)

  // The form disappears once it's sent, so move focus to the message that replaces it.
  useEffect(() => {
    if (status === 'done') doneRef.current?.focus()
  }, [status])

  async function onSubmit(event) {
    event.preventDefault()
    if (status === 'sending') return
    setError('')
    setStatus('sending')
    const result = await submitSignup(supabase, values, getSource())
    if (result.ok) {
      setStatus('done')
    } else {
      setError(result.error)
      setStatus('ready')
    }
  }

  if (status === 'done') {
    return (
      <p className="signup-done" ref={doneRef} tabIndex={-1} role="status">
        <strong>You&apos;re on the list.</strong> Thanks for joining the Reasi waitlist.
      </p>
    )
  }

  return (
    <form className="signup" onSubmit={onSubmit}>
      {FIELDS.map(({ name, label, type, autoComplete }) => (
        <label key={name} className={`signup-${name}`}>
          <span>{label}</span>
          <input
            type={type}
            name={name}
            autoComplete={autoComplete}
            required
            value={values[name]}
            onChange={(e) => {
              setValues({ ...values, [name]: e.target.value })
              setError('')
            }}
          />
        </label>
      ))}
      <button type="submit" className="planner-cta" disabled={status === 'sending'}>
        {status === 'sending' ? 'Joining…' : 'Join the waitlist'}
      </button>
      {error && (
        <p className="signup-error" role="alert">
          {error}
        </p>
      )}
      <p className="planner-fine">
        We also save how you found this site. See our <a href="/privacy">privacy policy</a>. To be
        removed, email support@reasiai.com. Reasi is independent and not affiliated with Coles.
      </p>
    </form>
  )
}
