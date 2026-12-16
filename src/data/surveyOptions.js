// Options for the anonymous survey / complaint form (mockup).
export const departments = [
  'ไม่ระบุ',
  'แผนกผู้ป่วยใน',
  'แผนกผู้ป่วยนอก',
  'แผนกฉุกเฉิน',
  'แผนกห้องผ่าตัด',
  'แผนกเภสัชกรรม',
  'แผนกรังสีวิทยา',
  'แผนกห้องปฏิบัติการ',
  'ฝ่ายการเงินและบัญชี',
  'ฝ่ายทรัพยากรบุคคล',
  'ฝ่ายเทคโนโลยีสารสนเทศ',
  'ฝ่ายบริการทั่วไป',
]

export const positionLevels = [
  'ไม่ระบุ',
  'แพทย์ / ทันตแพทย์',
  'พยาบาล',
  'สหวิชาชีพ',
  'เจ้าหน้าที่สนับสนุน',
  'หัวหน้างาน / ผู้บริหาร',
]

export const topics = [
  'สภาพแวดล้อมการทำงาน',
  'ภาระงาน / ตารางเวร',
  'หัวหน้างาน / เพื่อนร่วมงาน',
  'สวัสดิการ / ค่าตอบแทน',
  'ความปลอดภัยในการทำงาน',
  'การสื่อสารในองค์กร',
  'อุปกรณ์ / เครื่องมือ',
  'อื่น ๆ',
]

export const feedbackTypes = [
  { value: 'complaint', label: 'ร้องเรียน' },
  { value: 'suggestion', label: 'เสนอแนะ' },
  { value: 'compliment', label: 'ชมเชย' },
]

export const urgencyLevels = [
  { value: 'normal', label: 'ปกติ' },
  { value: 'urgent', label: 'ด่วน' },
  { value: 'critical', label: 'ด่วนมาก' },
]

export const satisfactionLabels = {
  1: 'ไม่พอใจมาก',
  2: 'ไม่พอใจ',
  3: 'เฉย ๆ',
  4: 'พอใจ',
  5: 'พอใจมาก',
}
