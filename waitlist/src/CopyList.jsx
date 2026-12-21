import { useState } from 'react'
import './MealPlannerList.css'

// A Copy list button that falls back to a text box when the browser blocks the clipboard.
const COPY_MESSAGES = {
  done: 'Copied. Paste it into your notes or a message.',
  blocked: 'Your browser blocked copying. Select the text below and copy it yourself.',
}

export default function CopyList({ text }) {
  // Remembers which list was copied, so the message goes away when the list changes.
  const [copy, setCopy] = useState({ text: '', result: '' })
  const result = copy.text === text ? copy.result : ''

  async function copyList() {
    setCopy({ text, result: '' })
    try {
      await navigator.clipboard.writeText(text)
      setCopy({ text, result: 'done' })
    } catch {
      setCopy({ text, result: 'blocked' })
    }
  }

  return (
    <>
      <button type="button" className="planner-cta dinners-copy" onClick={copyList}>
        Copy list
      </button>
      <p className="dinners-status" role="status">
        {COPY_MESSAGES[result]}
      </p>
      {result === 'blocked' && (
        <textarea
          className="dinners-text"
          aria-label="Your shopping list as text"
          readOnly
          value={text}
          onFocus={(e) => e.target.select()}
        />
      )}
    </>
  )
}
