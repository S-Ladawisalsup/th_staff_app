// Mock medical-benefit data (fictional). Amounts in THB.
// Used amounts are computed from `visits` (see utils/benefit.js), so the
// gauges and the list always agree. `fund` says which balance a visit's
// claimable amount was paid from: 'annual' (default) or 'carry' (brought forward).
const mockBenefit = {
  fiscalYear: 2569, // Buddhist year shown in the UI
  annualLimit: 80000,
  carryOver: 12000, // brought forward from last year
  visits: [
    {
      id: 'V-6912-001',
      date: '2026-12-08',
      department: 'อายุรกรรม',
      doctor: 'นพ. ธนากร ศรีสุข',
      note: 'ไข้หวัด ตรวจเลือด',
      claimable: 1850,
      notClaimable: 0,
    },
    {
      id: 'V-6911-002',
      date: '2026-11-19',
      department: 'ทันตกรรม',
      doctor: 'ทพญ. ปิยะนุช แก้วมณี',
      note: 'ขูดหินปูน อุดฟัน 2 ซี่',
      claimable: 2400,
      notClaimable: 800,
    },
    {
      id: 'V-6910-003',
      date: '2026-10-02',
      department: 'จักษุวิทยา',
      doctor: 'พญ. อรวรรณ ทองดี',
      note: 'ตรวจสายตา ตัดแว่น',
      claimable: 1500,
      notClaimable: 2300,
    },
    {
      id: 'V-6908-004',
      fund: 'carry',
      date: '2026-08-14',
      department: 'ศัลยกรรมกระดูก',
      doctor: 'นพ. วีระพงษ์ มั่นคง',
      note: 'ข้อเท้าแพลง เอกซเรย์ กายภาพบำบัด',
      claimable: 6200,
      notClaimable: 0,
    },
    {
      id: 'V-6906-005',
      date: '2026-06-23',
      department: 'กุมารเวชกรรม',
      doctor: 'พญ. สุดารัตน์ ใจงาม',
      note: 'บุตร: ด.ญ. ใจใส ใจดี ฉีดวัคซีน',
      claimable: 3200,
      notClaimable: 450,
    },
    {
      id: 'V-6904-006',
      fund: 'carry',
      date: '2026-04-11',
      department: 'ผิวหนัง',
      doctor: 'พญ. กมลชนก วงศ์ไทย',
      note: 'ผื่นแพ้ ยาทา',
      claimable: 1100,
      notClaimable: 1200,
    },
    {
      id: 'V-6902-007',
      date: '2026-02-27',
      department: 'ศัลยกรรมทั่วไป',
      doctor: 'นพ. ภาณุวัฒน์ เพชรรัตน์',
      note: 'ผ่าตัดเล็ก ตัดก้อนไขมัน',
      claimable: 14500,
      notClaimable: 0,
    },
    {
      id: 'V-6901-008',
      date: '2026-01-09',
      department: 'ตรวจสุขภาพ',
      doctor: 'นพ. ธนากร ศรีสุข',
      note: 'ตรวจสุขภาพประจำปี',
      claimable: 3500,
      notClaimable: 1500,
    },
  ],
}

export default mockBenefit
