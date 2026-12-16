// Starting values for a form definition's fields (see data/requestForms.js).
export function initialValues(fields) {
  return Object.fromEntries(
    fields.map((f) => [f.name, f.defaultValue ?? (f.type === 'radio' ? f.options[0] : '')]),
  )
}

// Today as YYYY-MM-DD in local time.
export function todayIso() {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}
