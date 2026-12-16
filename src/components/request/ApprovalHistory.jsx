import { useState } from 'react'
import Box from '@mui/material/Box'
import ButtonBase from '@mui/material/ButtonBase'
import Chip from '@mui/material/Chip'
import Collapse from '@mui/material/Collapse'
import Paper from '@mui/material/Paper'
import Typography from '@mui/material/Typography'
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded'
import CancelRoundedIcon from '@mui/icons-material/CancelRounded'
import ReplayCircleFilledRoundedIcon from '@mui/icons-material/ReplayCircleFilledRounded'
import HourglassTopRoundedIcon from '@mui/icons-material/HourglassTopRounded'
import RadioButtonUncheckedRoundedIcon from '@mui/icons-material/RadioButtonUncheckedRounded'
import ExpandMoreRoundedIcon from '@mui/icons-material/ExpandMoreRounded'
import InboxRoundedIcon from '@mui/icons-material/InboxRounded'
import { requestStatus } from '../../data/requestForms'
import { formatThaiShortDate } from '../../utils/date'

const stepIcon = {
  done: { icon: CheckCircleRoundedIcon, color: 'success.main' },
  current: { icon: HourglassTopRoundedIcon, color: 'warning.main' },
  rejected: { icon: CancelRoundedIcon, color: 'error.main' },
  returned: { icon: ReplayCircleFilledRoundedIcon, color: 'info.main' },
  waiting: { icon: RadioButtonUncheckedRoundedIcon, color: 'text.disabled' },
  skipped: { icon: RadioButtonUncheckedRoundedIcon, color: 'text.disabled' },
}

function Timeline({ steps }) {
  return (
    <Box sx={{ pt: 1 }}>
      {steps.map((step, i) => {
        const { icon: Icon, color } = stepIcon[step.status]
        const last = i === steps.length - 1
        const muted = step.status === 'waiting' || step.status === 'skipped'
        return (
          <Box key={`${step.by}-${i}`} sx={{ display: 'flex', gap: 1.25 }}>
            <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <Icon sx={{ fontSize: 20, color }} />
              {!last && <Box sx={{ flex: 1, width: 2, my: 0.25, bgcolor: 'divider', minHeight: 14 }} />}
            </Box>
            <Box sx={{ pb: last ? 0 : 1.25, minWidth: 0, flex: 1, opacity: muted ? 0.6 : 1 }}>
              <Box sx={{ display: 'flex', gap: 1, alignItems: 'baseline' }}>
                <Typography variant="body2" sx={{ fontWeight: 500, flex: 1 }}>
                  {step.action}
                  {step.status === 'current' && ' (กำลังดำเนินการ)'}
                </Typography>
                {step.date && (
                  <Typography variant="caption" color="text.secondary" sx={{ flexShrink: 0 }}>
                    {formatThaiShortDate(step.date)}
                  </Typography>
                )}
              </Box>
              <Typography variant="caption" color="text.secondary" sx={{ display: 'block' }}>
                {step.by}
              </Typography>
              {step.comment && (
                <Typography
                  variant="caption"
                  sx={{ display: 'block', mt: 0.5, px: 1, py: 0.5, borderRadius: 1.5, bgcolor: 'action.hover' }}
                >
                  “{step.comment}”
                </Typography>
              )}
            </Box>
          </Box>
        )
      })}
    </Box>
  )
}

function HistoryItem({ item, defaultOpen }) {
  const [open, setOpen] = useState(defaultOpen)
  const status = requestStatus[item.status]
  return (
    <Paper elevation={0} sx={{ mb: 1.5, border: 1, borderColor: 'divider', borderRadius: 3, overflow: 'hidden' }}>
      <ButtonBase
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        sx={{ width: '100%', textAlign: 'left', display: 'block', px: 1.75, py: 1.25 }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Typography variant="caption" color="text.secondary" sx={{ flex: 1 }}>
            {item.id} · {formatThaiShortDate(item.submittedAt)}
          </Typography>
          <Chip label={status.label} color={status.color} size="small" sx={{ height: 22, fontSize: 11.5 }} />
        </Box>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 0.25 }}>
          <Typography variant="body2" sx={{ fontWeight: 500, flex: 1 }}>
            {item.summary}
          </Typography>
          <ExpandMoreRoundedIcon
            sx={{ fontSize: 20, color: 'text.secondary', transform: open ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }}
          />
        </Box>
      </ButtonBase>
      <Collapse in={open}>
        <Box sx={{ px: 1.75, pb: 1.5, borderTop: 1, borderColor: 'divider' }}>
          <Timeline steps={item.steps} />
        </Box>
      </Collapse>
    </Paper>
  )
}

export default function ApprovalHistory({ items }) {
  if (items.length === 0) {
    return (
      <Box sx={{ py: 6, textAlign: 'center', color: 'text.secondary' }}>
        <InboxRoundedIcon sx={{ fontSize: 52, color: 'text.disabled' }} />
        <Typography variant="body2" sx={{ mt: 1 }}>
          ยังไม่มีประวัติคำขอ
        </Typography>
      </Box>
    )
  }
  return items.map((item, i) => <HistoryItem key={item.id} item={item} defaultOpen={i === 0} />)
}
