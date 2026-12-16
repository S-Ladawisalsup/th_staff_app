import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import hospital from '../data/hospital'
import { THAI_MONTHS, payrollInfo } from '../data/mockSalary'

// A4 page drawn at 1 CSS px = 1 pt; the viewer scales it.
export const PAGE_W = 595
export const PAGE_H = 842

const money = (n) => n.toLocaleString('th-TH', { minimumFractionDigits: 2, maximumFractionDigits: 2 })

const cell = { px: 1.25, py: 0.6, fontSize: 11 }

function AmountTable({ title, rows, totalLabel, total, accent }) {
  return (
    <Box sx={{ flex: 1, border: '1px solid #cfd8dc' }}>
      <Box sx={{ ...cell, display: 'flex', justifyContent: 'space-between', bgcolor: accent, color: '#fff', fontWeight: 600 }}>
        <span>{title}</span>
        <span>จำนวนเงิน (บาท)</span>
      </Box>
      <Box sx={{ minHeight: 150 }}>
        {rows.map((r) => (
          <Box key={r.label} sx={{ ...cell, display: 'flex', justifyContent: 'space-between', borderBottom: '1px dashed #eceff1' }}>
            <span>{r.label}</span>
            <span>{money(r.amount)}</span>
          </Box>
        ))}
      </Box>
      <Box sx={{ ...cell, display: 'flex', justifyContent: 'space-between', fontWeight: 600, borderTop: '1px solid #cfd8dc', bgcolor: '#f5f7fa' }}>
        <span>{totalLabel}</span>
        <span>{money(total)}</span>
      </Box>
    </Box>
  )
}

function InfoRow({ label, value }) {
  return (
    <Box sx={{ display: 'flex', fontSize: 11, py: 0.25 }}>
      <Box sx={{ width: 92, color: '#607d8b' }}>{label}</Box>
      <Box sx={{ fontWeight: 500 }}>{value}</Box>
    </Box>
  )
}

export default function PayslipDocument({ slip, user }) {
  return (
    <Box
      sx={{
        width: PAGE_W,
        height: PAGE_H,
        bgcolor: '#fff',
        color: '#263238',
        p: '36px 40px',
        boxSizing: 'border-box',
        position: 'relative',
        fontFamily: '"Kanit", sans-serif',
        overflow: 'hidden',
      }}
    >
      {/* Watermark */}
      <Typography
        sx={{
          position: 'absolute',
          top: '42%',
          left: '50%',
          transform: 'translate(-50%, -50%) rotate(-30deg)',
          fontSize: 64,
          fontWeight: 700,
          color: 'rgba(13, 71, 161, 0.05)',
          whiteSpace: 'nowrap',
          pointerEvents: 'none',
        }}
      >
        CONFIDENTIAL
      </Typography>

      {/* Letterhead */}
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, pb: 1.5, borderBottom: '2px solid #2563b8' }}>
        <Box component="img" src={hospital.logoUrl} alt="" sx={{ width: 44, height: 44 }} />
        <Box sx={{ flex: 1 }}>
          <Typography sx={{ fontSize: 16, fontWeight: 600, color: '#1e3a8a', lineHeight: 1.2 }}>
            {hospital.nameTh}
          </Typography>
          <Typography sx={{ fontSize: 9, letterSpacing: 1.5, color: '#2563b8' }}>{hospital.nameEn}</Typography>
        </Box>
        <Box sx={{ textAlign: 'right' }}>
          <Typography sx={{ fontSize: 15, fontWeight: 600, lineHeight: 1.2 }}>ใบแจ้งเงินเดือน</Typography>
          <Typography sx={{ fontSize: 9, color: '#607d8b', letterSpacing: 1 }}>PAY SLIP</Typography>
        </Box>
      </Box>

      {/* Employee / period */}
      <Box sx={{ display: 'flex', gap: 3, mt: 1.5, mb: 2 }}>
        <Box sx={{ flex: 1 }}>
          <InfoRow label="รหัสพนักงาน" value={user.employeeId} />
          <InfoRow label="ชื่อ-นามสกุล" value={user.name} />
          <InfoRow label="ตำแหน่ง" value={user.position} />
          <InfoRow label="แผนก" value={user.department} />
        </Box>
        <Box sx={{ flex: 1 }}>
          <InfoRow label="งวดเดือน" value={`${THAI_MONTHS[slip.monthIndex]} ${slip.year}`} />
          <InfoRow label="วันที่จ่าย" value={slip.payDate} />
          <InfoRow label="ธนาคาร" value={payrollInfo.bank} />
          <InfoRow label="เลขที่บัญชี" value={payrollInfo.account} />
        </Box>
      </Box>

      {/* Earnings / deductions */}
      <Box sx={{ display: 'flex', gap: 1.5 }}>
        <AmountTable title="รายได้" rows={slip.earnings} totalLabel="รวมรายได้" total={slip.gross} accent="#2563b8" />
        <AmountTable
          title="รายการหัก"
          rows={slip.deductions}
          totalLabel="รวมรายการหัก"
          total={slip.totalDeductions}
          accent="#c62828"
        />
      </Box>

      {/* Net pay */}
      <Box
        sx={{
          mt: 2,
          px: 2,
          py: 1.5,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          bgcolor: '#e8f1fc',
          border: '1px solid #2563b8',
        }}
      >
        <Typography sx={{ fontSize: 13, fontWeight: 600 }}>เงินได้สุทธิ (NET PAY)</Typography>
        <Typography sx={{ fontSize: 20, fontWeight: 700, color: '#1e3a8a' }}>฿ {money(slip.net)}</Typography>
      </Box>

      {/* Footer */}
      <Box sx={{ position: 'absolute', left: 40, right: 40, bottom: 32 }}>
        <Box sx={{ display: 'flex', justifyContent: 'flex-end', mb: 3 }}>
          <Box sx={{ width: 170, textAlign: 'center', fontSize: 10 }}>
            <Box sx={{ borderBottom: '1px solid #90a4ae', height: 28, mb: 0.5 }} />
            ฝ่ายทรัพยากรบุคคล
          </Box>
        </Box>
        <Typography sx={{ fontSize: 8.5, color: '#90a4ae', borderTop: '1px solid #eceff1', pt: 0.75 }}>
          เอกสารนี้ออกโดยระบบอัตโนมัติ ใช้เป็นหลักฐานแสดงรายได้ได้โดยไม่ต้องลงนาม · ข้อมูลเป็นความลับเฉพาะบุคคล
          · ตัวอย่างเพื่อการสาธิต (mockup)
        </Typography>
      </Box>
    </Box>
  )
}
