import LocalHospitalRoundedIcon from '@mui/icons-material/LocalHospitalRounded'
import VpnKeyRoundedIcon from '@mui/icons-material/VpnKeyRounded'
import ArticleRoundedIcon from '@mui/icons-material/ArticleRounded'
import SchoolRoundedIcon from '@mui/icons-material/SchoolRounded'

// Request form types (mockup). Each form lists its fields; the screen renders
// them generically. Field types: text, textarea, number, date, select, radio, file.
// `history` is mock approval history for that form.

const supervisor = 'วิภาวรรณ รักษ์ดี'
const hr = 'ฝ่ายทรัพยากรบุคคล'
const it = 'ฝ่ายเทคโนโลยีสารสนเทศ'

const requestForms = [
  {
    id: 'medical',
    title: 'ขอเบิกสิทธิ์ค่ารักษาพยาบาล',
    description: 'เบิกค่ารักษาของตนเองและครอบครัว',
    icon: LocalHospitalRoundedIcon,
    color: '#e53935',
    approvers: [`หัวหน้างาน (${supervisor})`, hr],
    fields: [
      {
        name: 'patient',
        label: 'ผู้รับการรักษา',
        type: 'select',
        options: ['ตนเอง', 'บิดา – สมศักดิ์ ใจดี', 'มารดา – สมศรี ใจดี', 'บุตร – ด.ญ. ใจใส ใจดี', 'บุตร – ด.ช. ใจเย็น ใจดี'],
        required: true,
      },
      { name: 'visitType', label: 'ประเภทการรักษา', type: 'radio', options: ['ผู้ป่วยนอก (OPD)', 'ผู้ป่วยใน (IPD)'] },
      { name: 'date', label: 'วันที่เข้ารับการรักษา', type: 'date', required: true },
      { name: 'facility', label: 'สถานพยาบาล', type: 'text', placeholder: 'เช่น โรงพยาบาลฟ้าใส', required: true },
      { name: 'amount', label: 'จำนวนเงินที่ขอเบิก (บาท)', type: 'number', required: true },
      { name: 'receipt', label: 'แนบใบเสร็จ / ใบรับรองแพทย์', type: 'file' },
      { name: 'note', label: 'หมายเหตุ', type: 'textarea' },
    ],
    history: [
      {
        id: 'RQ-MED-6911-014',
        submittedAt: '2026-11-20',
        summary: 'ตนเอง · ทันตกรรม · ฿3,200',
        status: 'pending',
        steps: [
          { by: 'สมชาย ใจดี', action: 'ยื่นคำขอ', status: 'done', date: '2026-11-20' },
          { by: `หัวหน้างาน (${supervisor})`, action: 'อนุมัติ', status: 'done', date: '2026-11-21' },
          { by: hr, action: 'ตรวจสอบเอกสาร', status: 'current' },
        ],
      },
      {
        id: 'RQ-MED-6906-007',
        submittedAt: '2026-06-24',
        summary: 'บุตร ด.ญ. ใจใส · กุมารเวชกรรม · ฿3,650',
        status: 'approved',
        steps: [
          { by: 'สมชาย ใจดี', action: 'ยื่นคำขอ', status: 'done', date: '2026-06-24' },
          { by: `หัวหน้างาน (${supervisor})`, action: 'อนุมัติ', status: 'done', date: '2026-06-25' },
          { by: hr, action: 'อนุมัติจ่าย ฿3,200', status: 'done', date: '2026-06-28', comment: 'ค่าบริการพิเศษ ฿450 เบิกไม่ได้' },
        ],
      },
      {
        id: 'RQ-MED-6904-003',
        submittedAt: '2026-04-12',
        summary: 'ตนเอง · ผิวหนัง · ฿2,300',
        status: 'returned',
        steps: [
          { by: 'สมชาย ใจดี', action: 'ยื่นคำขอ', status: 'done', date: '2026-04-12' },
          { by: `หัวหน้างาน (${supervisor})`, action: 'อนุมัติ', status: 'done', date: '2026-04-13' },
          { by: hr, action: 'ส่งกลับแก้ไข', status: 'returned', date: '2026-04-15', comment: 'กรุณาแนบใบเสร็จฉบับจริง' },
        ],
      },
    ],
  },
  {
    id: 'system-access',
    title: 'ขอสิทธิ์เข้าใช้งานโปรแกรม',
    description: 'ขอใหม่ เพิ่ม หรือยกเลิกสิทธิ์ระบบงาน',
    icon: VpnKeyRoundedIcon,
    color: '#1e88e5',
    approvers: [`หัวหน้างาน (${supervisor})`, it],
    fields: [
      { name: 'requestType', label: 'ประเภทคำขอ', type: 'radio', options: ['ขอใหม่', 'เพิ่มสิทธิ์', 'ยกเลิก'] },
      {
        name: 'system',
        label: 'ระบบงาน',
        type: 'select',
        options: [
          'HIS – ระบบสารสนเทศโรงพยาบาล',
          'LIS – ระบบห้องปฏิบัติการ',
          'PACS – ระบบภาพทางรังสี',
          'ERP – ระบบบัญชีและพัสดุ',
          'e-Office – ระบบสารบรรณ',
        ],
        required: true,
      },
      {
        name: 'role',
        label: 'ระดับสิทธิ์',
        type: 'select',
        options: ['ดูข้อมูลอย่างเดียว', 'บันทึก / แก้ไขข้อมูล', 'อนุมัติรายการ', 'ผู้ดูแลระบบ'],
        required: true,
      },
      { name: 'startDate', label: 'วันที่ต้องการเริ่มใช้งาน', type: 'date' },
      { name: 'reason', label: 'เหตุผลความจำเป็น', type: 'textarea', required: true },
    ],
    history: [
      {
        id: 'RQ-SYS-6912-002',
        submittedAt: '2026-12-10',
        summary: 'PACS · ดูข้อมูลอย่างเดียว',
        status: 'pending',
        steps: [
          { by: 'สมชาย ใจดี', action: 'ยื่นคำขอ', status: 'done', date: '2026-12-10' },
          { by: `หัวหน้างาน (${supervisor})`, action: 'พิจารณา', status: 'current' },
          { by: it, action: 'ดำเนินการ', status: 'waiting' },
        ],
      },
      {
        id: 'RQ-SYS-6903-011',
        submittedAt: '2026-03-05',
        summary: 'HIS · บันทึก / แก้ไขข้อมูล',
        status: 'approved',
        steps: [
          { by: 'สมชาย ใจดี', action: 'ยื่นคำขอ', status: 'done', date: '2026-03-05' },
          { by: `หัวหน้างาน (${supervisor})`, action: 'อนุมัติ', status: 'done', date: '2026-03-05' },
          { by: it, action: 'เปิดสิทธิ์แล้ว', status: 'done', date: '2026-03-06' },
        ],
      },
      {
        id: 'RQ-SYS-6901-004',
        submittedAt: '2026-01-18',
        summary: 'ERP · ผู้ดูแลระบบ',
        status: 'rejected',
        steps: [
          { by: 'สมชาย ใจดี', action: 'ยื่นคำขอ', status: 'done', date: '2026-01-18' },
          { by: `หัวหน้างาน (${supervisor})`, action: 'ไม่อนุมัติ', status: 'rejected', date: '2026-01-19', comment: 'สิทธิ์ไม่ตรงกับหน้าที่งาน' },
          { by: it, action: 'ดำเนินการ', status: 'skipped' },
        ],
      },
    ],
  },
  {
    id: 'salary-cert',
    title: 'ขอหนังสือรับรองเงินเดือน',
    description: 'สำหรับยื่นธนาคาร วีซ่า หรือหน่วยงานอื่น',
    icon: ArticleRoundedIcon,
    color: '#43a047',
    approvers: [hr],
    fields: [
      {
        name: 'purpose',
        label: 'วัตถุประสงค์',
        type: 'select',
        options: ['ยื่นกู้ธนาคาร', 'ยื่นขอวีซ่า', 'สมัครบัตรเครดิต', 'อื่น ๆ'],
        required: true,
      },
      { name: 'language', label: 'ภาษา', type: 'radio', options: ['ภาษาไทย', 'ภาษาอังกฤษ'] },
      { name: 'copies', label: 'จำนวนฉบับ', type: 'number', defaultValue: '1' },
      { name: 'pickup', label: 'การรับเอกสาร', type: 'radio', options: ['รับด้วยตนเอง', 'ไฟล์ PDF ทางอีเมล'] },
    ],
    history: [
      {
        id: 'RQ-CER-6908-021',
        submittedAt: '2026-08-02',
        summary: 'ยื่นกู้ธนาคาร · ภาษาไทย · 2 ฉบับ',
        status: 'approved',
        steps: [
          { by: 'สมชาย ใจดี', action: 'ยื่นคำขอ', status: 'done', date: '2026-08-02' },
          { by: hr, action: 'ออกเอกสารแล้ว', status: 'done', date: '2026-08-04' },
        ],
      },
    ],
  },
  {
    id: 'training',
    title: 'ขออนุมัติไปอบรม / สัมมนา',
    description: 'ขออนุมัติเข้าร่วมและเบิกค่าใช้จ่าย',
    icon: SchoolRoundedIcon,
    color: '#8e24aa',
    approvers: [`หัวหน้างาน (${supervisor})`, 'ผู้อำนวยการฝ่ายการพยาบาล', hr],
    fields: [
      { name: 'course', label: 'ชื่อหลักสูตร', type: 'text', required: true },
      { name: 'organizer', label: 'หน่วยงานผู้จัด', type: 'text' },
      { name: 'startDate', label: 'วันที่เริ่ม', type: 'date', required: true },
      { name: 'endDate', label: 'วันที่สิ้นสุด', type: 'date' },
      { name: 'cost', label: 'ค่าใช้จ่ายโดยประมาณ (บาท)', type: 'number' },
      { name: 'brochure', label: 'แนบรายละเอียดหลักสูตร', type: 'file' },
    ],
    history: [],
  },
]

export const requestStatus = {
  pending: { label: 'รออนุมัติ', color: 'warning' },
  approved: { label: 'อนุมัติแล้ว', color: 'success' },
  rejected: { label: 'ไม่อนุมัติ', color: 'error' },
  returned: { label: 'ส่งกลับแก้ไข', color: 'info' },
}

export default requestForms
