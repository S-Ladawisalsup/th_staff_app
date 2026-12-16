import Box from '@mui/material/Box'
import Chip from '@mui/material/Chip'
import LinearProgress, { linearProgressClasses } from '@mui/material/LinearProgress'
import Paper from '@mui/material/Paper'
import Typography from '@mui/material/Typography'
import { alpha } from '@mui/material/styles'
import AccountBalanceWalletRoundedIcon from '@mui/icons-material/AccountBalanceWalletRounded'
import HistoryRoundedIcon from '@mui/icons-material/HistoryRounded'
import ReceiptLongRoundedIcon from '@mui/icons-material/ReceiptLongRounded'
import LocalHospitalRoundedIcon from '@mui/icons-material/LocalHospitalRounded'
import mockBenefit from '../data/mockBenefit'
import { formatBaht, summarizeBenefit } from '../utils/benefit'
import { formatThaiShortDate } from '../utils/date'

const USED_COLOR = '#2563b8'
const CARRY_COLOR = '#f59e0b'
const OK_COLOR = '#2e7d32'
const NOT_OK_COLOR = '#d32f2f'

function Zone({ title, icon: Icon, action, children }) {
  return (
    <Paper elevation={0} sx={{ mb: 2, border: 1, borderColor: 'divider', borderRadius: 4, overflow: 'hidden' }}>
      <Box
        sx={{ px: 2, py: 1.25, display: 'flex', alignItems: 'center', gap: 1, bgcolor: 'rgba(59,130,214,0.08)' }}
      >
        <Icon sx={{ fontSize: 20, color: 'primary.main' }} />
        <Typography sx={{ fontWeight: 500, color: 'primary.dark', flex: 1 }}>{title}</Typography>
        {action}
      </Box>
      <Box sx={{ p: 2 }}>{children}</Box>
    </Paper>
  )
}

function Gauge({ label, icon: Icon, color, total, used, remaining }) {
  const percent = total ? (used / total) * 100 : 0
  return (
    <Box>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.75 }}>
        <Icon sx={{ fontSize: 18, color }} />
        <Typography variant="body2" sx={{ fontWeight: 500, flex: 1 }}>
          {label}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          เต็ม {formatBaht(total)}
        </Typography>
      </Box>
      <LinearProgress
        variant="determinate"
        value={percent}
        aria-label={`${label} ใช้ไป ${Math.round(percent)}%`}
        sx={{
          height: 14,
          borderRadius: 7,
          bgcolor: alpha(color, 0.15),
          [`& .${linearProgressClasses.bar}`]: { borderRadius: 7, bgcolor: color },
        }}
      />
      <Box sx={{ mt: 0.75, display: 'flex', justifyContent: 'space-between' }}>
        <Box>
          <Typography variant="caption" color="text.secondary" sx={{ display: 'block', lineHeight: 1.2 }}>
            ใช้ไปแล้ว ({Math.round(percent)}%)
          </Typography>
          <Typography variant="body2" sx={{ fontWeight: 600, color }}>
            {formatBaht(used)}
          </Typography>
        </Box>
        <Box sx={{ textAlign: 'right' }}>
          <Typography variant="caption" color="text.secondary" sx={{ display: 'block', lineHeight: 1.2 }}>
            คงเหลือ
          </Typography>
          <Typography variant="body2" sx={{ fontWeight: 600 }}>
            {formatBaht(remaining)}
          </Typography>
        </Box>
      </Box>
    </Box>
  )
}

function Amount({ label, value, color }) {
  return (
    <Box sx={{ flex: 1, minWidth: 0 }}>
      <Typography variant="caption" color="text.secondary" sx={{ display: 'block', lineHeight: 1.2 }}>
        {label}
      </Typography>
      <Typography variant="body2" sx={{ fontWeight: 600, color }}>
        {formatBaht(value)}
      </Typography>
    </Box>
  )
}

function VisitItem({ visit }) {
  return (
    <Box sx={{ py: 1.5, '&:not(:last-of-type)': { borderBottom: 1, borderColor: 'divider' } }}>
      <Box sx={{ display: 'flex', gap: 1.5 }}>
        <Box
          sx={{
            width: 40,
            height: 40,
            flexShrink: 0,
            borderRadius: '12px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'primary.main',
            bgcolor: 'rgba(59,130,214,0.1)',
          }}
        >
          <LocalHospitalRoundedIcon sx={{ fontSize: 22 }} />
        </Box>
        <Box sx={{ flex: 1, minWidth: 0 }}>
          <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 1 }}>
            <Typography variant="body2" sx={{ fontWeight: 600, flex: 1 }} noWrap>
              {visit.department}
            </Typography>
            <Typography variant="caption" color="text.secondary" sx={{ flexShrink: 0 }}>
              {formatThaiShortDate(visit.date)}
            </Typography>
          </Box>
          <Typography variant="caption" color="text.secondary" sx={{ display: 'block' }} noWrap>
            {visit.doctor}
          </Typography>
          {visit.fund === 'carry' && (
            <Chip
              label="ใช้ยอดยกมา"
              size="small"
              sx={{ mt: 0.5, height: 20, fontSize: 11, color: '#b45309', bgcolor: alpha(CARRY_COLOR, 0.15) }}
            />
          )}
          {visit.note && (
            <Typography variant="caption" sx={{ display: 'block' }} noWrap>
              {visit.note}
            </Typography>
          )}
          <Box sx={{ mt: 1, display: 'flex', gap: 1 }}>
            <Amount label="ค่ารักษารวม" value={visit.claimable + visit.notClaimable} />
            <Amount label="เบิกได้" value={visit.claimable} color={OK_COLOR} />
            <Amount
              label="เบิกไม่ได้"
              value={visit.notClaimable}
              color={visit.notClaimable ? NOT_OK_COLOR : 'text.secondary'}
            />
          </Box>
        </Box>
      </Box>
    </Box>
  )
}

export default function StaffBenefitScreen({ benefit = mockBenefit }) {
  const { annual, carry } = summarizeBenefit(benefit)
  const visits = [...benefit.visits].sort((a, b) => b.date.localeCompare(a.date))

  return (
    <>
      <Zone
        title="สิทธิ์ค่ารักษาพยาบาล"
        icon={AccountBalanceWalletRoundedIcon}
        action={<Chip label={`ปี ${benefit.fiscalYear}`} size="small" color="primary" variant="outlined" />}
      >
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
          <Gauge label="วงเงินประจำปี" icon={AccountBalanceWalletRoundedIcon} color={USED_COLOR} {...annual} />
          <Gauge label="ยอดยกมาจากปีก่อน" icon={HistoryRoundedIcon} color={CARRY_COLOR} {...carry} />
        </Box>
      </Zone>

      <Zone
        title="ประวัติการใช้สิทธิ์"
        icon={ReceiptLongRoundedIcon}
        action={
          <Typography variant="caption" color="text.secondary">
            {visits.length} รายการ
          </Typography>
        }
      >
        <Box sx={{ my: -1.5 }}>
          {visits.map((visit) => (
            <VisitItem key={visit.id} visit={visit} />
          ))}
        </Box>
      </Zone>
    </>
  )
}
