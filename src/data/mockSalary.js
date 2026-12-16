// Mock payslips (fictional). Amounts in THB, years are Buddhist years.
// Slips are generated from a few yearly figures so every month looks different
// but stays consistent.

export const THAI_MONTHS = [
  'มกราคม', 'กุมภาพันธ์', 'มีนาคม', 'เมษายน', 'พฤษภาคม', 'มิถุนายน',
  'กรกฎาคม', 'สิงหาคม', 'กันยายน', 'ตุลาคม', 'พฤศจิกายน', 'ธันวาคม',
]
export const THAI_MONTHS_SHORT = [
  'ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.',
  'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.',
]

const BASE_SALARY = { 2567: 29800, 2568: 31200, 2569: 32700 }
// Per-month variation (index 0 = January)
const NIGHT_SHIFTS = [6, 5, 7, 8, 6, 5, 7, 6, 8, 7, 6, 9]
const OT_HOURS = [12, 8, 16, 20, 10, 6, 14, 12, 18, 16, 10, 22]

const SHIFT_RATE = 600 // per night shift
const OT_RATE = 210 // per hour
const POSITION_ALLOWANCE = 3500
const SOCIAL_SECURITY = 750
const COOP_LOAN = 1500

function buildSlip(year, monthIndex) {
  const base = BASE_SALARY[year]
  const earnings = [
    { label: 'เงินเดือน', amount: base },
    { label: 'เงินประจำตำแหน่ง', amount: POSITION_ALLOWANCE },
    { label: `ค่าเวรบ่าย/ดึก (${NIGHT_SHIFTS[monthIndex]} เวร)`, amount: NIGHT_SHIFTS[monthIndex] * SHIFT_RATE },
    { label: `ค่าล่วงเวลา (${OT_HOURS[monthIndex]} ชม.)`, amount: OT_HOURS[monthIndex] * OT_RATE },
  ]
  const gross = earnings.reduce((s, e) => s + e.amount, 0)
  const deductions = [
    { label: 'ภาษีเงินได้หัก ณ ที่จ่าย', amount: Math.round((gross - 15000) * 0.05) },
    { label: 'ประกันสังคม', amount: SOCIAL_SECURITY },
    { label: 'กองทุนสำรองเลี้ยงชีพ (5%)', amount: Math.round(base * 0.05) },
    { label: 'ชำระเงินกู้สหกรณ์', amount: COOP_LOAN },
  ]
  const totalDeductions = deductions.reduce((s, d) => s + d.amount, 0)
  const lastDay = new Date(year - 543, monthIndex + 1, 0).getDate()
  return {
    id: `${year}-${String(monthIndex + 1).padStart(2, '0')}`,
    year,
    monthIndex,
    payDate: `${lastDay} ${THAI_MONTHS[monthIndex]} ${year}`,
    earnings,
    deductions,
    gross,
    totalDeductions,
    net: gross - totalDeductions,
  }
}

// Months with a slip: the current month is not paid yet (mock "today" = Dec 2569).
const AVAILABLE = { 2569: 11, 2568: 12, 2567: 12 }

// [{ year, months: [slip, ...] }] newest year first, months Jan -> latest
export const salaryYears = Object.keys(AVAILABLE)
  .map(Number)
  .sort((a, b) => b - a)
  .map((year) => ({
    year,
    months: Array.from({ length: AVAILABLE[year] }, (_, m) => buildSlip(year, m)),
  }))

export const payrollInfo = {
  bank: 'ธนาคารสมมติไทย',
  account: 'xxx-x-x4521-x',
}
