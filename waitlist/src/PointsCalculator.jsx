import { useState } from 'react'

// `explain` turns the typed values into { headline, detail }, or null if they don't make sense.
export default function PointsCalculator({ fields, explain, hint }) {
  const [values, setValues] = useState(() =>
    Object.fromEntries(fields.map(({ name, start }) => [name, start])),
  )
  const result = explain(values)

  return (
    <div className="planner-calc">
      <div className="planner-fields">
        {fields.map(({ name, label, prefix }) => (
          <label key={name}>
            <span>{label}</span>
            <div>
              {prefix}
              <input
                type="number"
                inputMode="numeric"
                min="0"
                name={name}
                value={values[name]}
                onChange={(e) => setValues({ ...values, [name]: e.target.value })}
              />
            </div>
          </label>
        ))}
      </div>
      <output className="planner-result" aria-live="polite">
        {result ? (
          <>
            <strong>{result.headline}</strong>
            <span>{result.detail}</span>
          </>
        ) : (
          <span>{hint}</span>
        )}
      </output>
    </div>
  )
}
