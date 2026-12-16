// Totals per balance. Each visit's claimable amount is charged to its `fund`:
// 'carry' (brought forward from last year) or 'annual' (default).
export function summarizeBenefit({ annualLimit, carryOver, visits }) {
  const usedFrom = (fund) =>
    visits.filter((v) => (v.fund ?? 'annual') === fund).reduce((sum, v) => sum + v.claimable, 0)
  const annualUsed = Math.min(annualLimit, usedFrom('annual'))
  const carryUsed = Math.min(carryOver, usedFrom('carry'))
  return {
    annual: { total: annualLimit, used: annualUsed, remaining: annualLimit - annualUsed },
    carry: { total: carryOver, used: carryUsed, remaining: carryOver - carryUsed },
  }
}

export function formatBaht(amount) {
  return `฿${amount.toLocaleString('th-TH')}`
}
