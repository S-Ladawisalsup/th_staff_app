// Date helpers for Thai display. Dates are ISO strings (YYYY-MM-DD).

function parse(iso) {
  const [y, m, d] = iso.split('-').map(Number)
  return new Date(y, m - 1, d)
}

// "15 มีนาคม 2533" (Buddhist year)
export function formatThaiDate(iso) {
  return parse(iso).toLocaleDateString('th-TH', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

// Whole years and months between `iso` and today.
export function elapsed(iso, now = new Date()) {
  const from = parse(iso)
  let months = (now.getFullYear() - from.getFullYear()) * 12 + (now.getMonth() - from.getMonth())
  if (now.getDate() < from.getDate()) months -= 1
  months = Math.max(0, months) // future dates count as 0
  return { years: Math.floor(months / 12), months: months % 12 }
}

// "10 ปี 6 เดือน"
export function formatElapsed(iso) {
  const { years, months } = elapsed(iso)
  const parts = []
  if (years) parts.push(`${years} ปี`)
  if (months || !years) parts.push(`${months} เดือน`)
  return parts.join(' ')
}

// "8 ธ.ค. 69"
export function formatThaiShortDate(iso) {
  return parse(iso).toLocaleDateString('th-TH', {
    day: 'numeric',
    month: 'short',
    year: '2-digit',
  })
}
