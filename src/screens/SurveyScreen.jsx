import { useState } from 'react'
import Alert from '@mui/material/Alert'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Checkbox from '@mui/material/Checkbox'
import Chip from '@mui/material/Chip'
import FormControlLabel from '@mui/material/FormControlLabel'
import MenuItem from '@mui/material/MenuItem'
import Paper from '@mui/material/Paper'
import Radio from '@mui/material/Radio'
import RadioGroup from '@mui/material/RadioGroup'
import Rating from '@mui/material/Rating'
import TextField from '@mui/material/TextField'
import ToggleButton from '@mui/material/ToggleButton'
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup'
import Typography from '@mui/material/Typography'
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded'
import LockRoundedIcon from '@mui/icons-material/LockRounded'
import PollRoundedIcon from '@mui/icons-material/PollRounded'
import SendRoundedIcon from '@mui/icons-material/SendRounded'
import {
  departments,
  feedbackTypes,
  positionLevels,
  satisfactionLabels,
  topics,
  urgencyLevels,
} from '../data/surveyOptions'

const DETAIL_MAX = 1000

const emptyForm = {
  department: 'ไม่ระบุ',
  positionLevel: 'ไม่ระบุ',
  type: 'complaint',
  topic: '',
  satisfaction: 0,
  subject: '',
  detail: '',
  urgency: 'normal',
  confirmed: false,
}

function Zone({ title, icon: Icon, children }) {
  return (
    <Paper elevation={0} sx={{ mb: 2, border: 1, borderColor: 'divider', borderRadius: 4, overflow: 'hidden' }}>
      {title && (
        <Box
          sx={{ px: 2, py: 1.25, display: 'flex', alignItems: 'center', gap: 1, bgcolor: 'rgba(59,130,214,0.08)' }}
        >
          <Icon sx={{ fontSize: 20, color: 'primary.main' }} />
          <Typography sx={{ fontWeight: 500, color: 'primary.dark' }}>{title}</Typography>
        </Box>
      )}
      <Box sx={{ p: 2, display: 'flex', flexDirection: 'column', gap: 2 }}>{children}</Box>
    </Paper>
  )
}

function FieldLabel({ children, required, hint }) {
  return (
    <Typography variant="body2" sx={{ fontWeight: 500, mb: 0.75 }}>
      {children}
      {required && (
        <Box component="span" sx={{ color: 'error.main' }}>
          {' '}*
        </Box>
      )}
      {hint && (
        <Typography component="span" variant="caption" color="text.secondary">
          {' '}
          ({hint})
        </Typography>
      )}
    </Typography>
  )
}

// Mock reference code so the person can follow up without revealing who they are.
function makeReference() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
  let code = ''
  for (let i = 0; i < 8; i += 1) code += chars[Math.floor(Math.random() * chars.length)]
  return `SV-${code.slice(0, 4)}-${code.slice(4)}`
}

function SubmittedView({ reference, onReset }) {
  return (
    <Zone>
      <Box sx={{ py: 3, textAlign: 'center' }}>
        <CheckCircleRoundedIcon sx={{ fontSize: 72, color: 'success.main' }} />
        <Typography variant="h6" sx={{ mt: 1, fontWeight: 500 }}>
          ส่งแบบสำรวจเรียบร้อยแล้ว
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
          ขอบคุณสำหรับความคิดเห็น ข้อมูลของคุณจะถูกส่งถึงคณะกรรมการแบบไม่ระบุตัวตน
        </Typography>
        <Box sx={{ mt: 2.5, p: 1.5, borderRadius: 3, bgcolor: 'rgba(59,130,214,0.08)' }}>
          <Typography variant="caption" color="text.secondary">
            รหัสอ้างอิงสำหรับติดตามเรื่อง
          </Typography>
          <Typography variant="h6" sx={{ fontWeight: 600, letterSpacing: 1.5, color: 'primary.dark' }}>
            {reference}
          </Typography>
        </Box>
        <Button variant="outlined" onClick={onReset} sx={{ mt: 3, borderRadius: 6, px: 3 }}>
          ส่งเรื่องใหม่
        </Button>
      </Box>
    </Zone>
  )
}

export default function SurveyScreen() {
  const [form, setForm] = useState(emptyForm)
  const [showErrors, setShowErrors] = useState(false)
  const [reference, setReference] = useState(null)

  const set = (field) => (value) => setForm((f) => ({ ...f, [field]: value }))
  const errors = {
    topic: !form.topic,
    detail: form.detail.trim().length < 10,
    confirmed: !form.confirmed,
  }
  const hasErrors = Object.values(errors).some(Boolean)

  const submit = () => {
    if (hasErrors) {
      setShowErrors(true)
      return
    }
    // Mockup: nothing is sent anywhere.
    setReference(makeReference())
  }

  const reset = () => {
    setForm(emptyForm)
    setShowErrors(false)
    setReference(null)
  }

  if (reference) return <SubmittedView reference={reference} onReset={reset} />

  return (
    <>
      <Alert
        icon={<LockRoundedIcon fontSize="inherit" />}
        severity="info"
        sx={{ mb: 2, borderRadius: 3 }}
      >
        <Typography variant="body2" sx={{ fontWeight: 500 }}>
          แบบสำรวจนี้ไม่ระบุตัวตน
        </Typography>
        <Typography variant="caption">
          ระบบไม่บันทึกชื่อหรือรหัสพนักงาน ระบุได้เฉพาะแผนกและตำแหน่ง (ไม่บังคับ)
        </Typography>
      </Alert>

      <Zone title="แบบสำรวจ / ร้องเรียนภายในองค์กร" icon={PollRoundedIcon}>
        <Box>
          <FieldLabel>ประเภท</FieldLabel>
          <ToggleButtonGroup
            exclusive
            fullWidth
            size="small"
            color="primary"
            value={form.type}
            onChange={(_, v) => v && set('type')(v)}
          >
            {feedbackTypes.map((t) => (
              <ToggleButton key={t.value} value={t.value} sx={{ fontFamily: 'inherit' }}>
                {t.label}
              </ToggleButton>
            ))}
          </ToggleButtonGroup>
        </Box>

        <Box sx={{ display: 'flex', gap: 1.5 }}>
          <TextField
            select
            size="small"
            label="แผนก"
            value={form.department}
            onChange={(e) => set('department')(e.target.value)}
            sx={{ flex: 1, minWidth: 0 }}
          >
            {departments.map((d) => (
              <MenuItem key={d} value={d}>
                {d}
              </MenuItem>
            ))}
          </TextField>
          <TextField
            select
            size="small"
            label="ตำแหน่ง"
            value={form.positionLevel}
            onChange={(e) => set('positionLevel')(e.target.value)}
            sx={{ flex: 1, minWidth: 0 }}
          >
            {positionLevels.map((p) => (
              <MenuItem key={p} value={p}>
                {p}
              </MenuItem>
            ))}
          </TextField>
        </Box>

        <Box>
          <FieldLabel required>หมวดหมู่เรื่อง</FieldLabel>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.75 }}>
            {topics.map((t) => (
              <Chip
                key={t}
                label={t}
                size="small"
                clickable
                color={form.topic === t ? 'primary' : 'default'}
                variant={form.topic === t ? 'filled' : 'outlined'}
                onClick={() => set('topic')(t)}
              />
            ))}
          </Box>
          {showErrors && errors.topic && (
            <Typography variant="caption" color="error">
              กรุณาเลือกหมวดหมู่
            </Typography>
          )}
        </Box>

        <Box>
          <FieldLabel hint="ไม่บังคับ">ความพึงพอใจในเรื่องนี้โดยรวม</FieldLabel>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <Rating
              value={form.satisfaction}
              onChange={(_, v) => set('satisfaction')(v ?? 0)}
              size="large"
            />
            <Typography variant="body2" color="text.secondary">
              {satisfactionLabels[form.satisfaction] ?? ''}
            </Typography>
          </Box>
        </Box>

        <TextField
          size="small"
          label="หัวข้อเรื่อง (ไม่บังคับ)"
          value={form.subject}
          onChange={(e) => set('subject')(e.target.value)}
          slotProps={{ htmlInput: { maxLength: 100 } }}
        />

        <TextField
          multiline
          minRows={4}
          label="รายละเอียด *"
          placeholder="อธิบายเหตุการณ์ สถานที่ ช่วงเวลา หรือข้อเสนอแนะ (ไม่ต้องระบุชื่อบุคคล)"
          value={form.detail}
          onChange={(e) => set('detail')(e.target.value)}
          error={showErrors && errors.detail}
          helperText={
            showErrors && errors.detail
              ? 'กรุณากรอกรายละเอียดอย่างน้อย 10 ตัวอักษร'
              : `${form.detail.length}/${DETAIL_MAX}`
          }
          slotProps={{ htmlInput: { maxLength: DETAIL_MAX }, formHelperText: { sx: { textAlign: 'right', mx: 0 } } }}
        />

        <Box>
          <FieldLabel>ความเร่งด่วน</FieldLabel>
          <RadioGroup row value={form.urgency} onChange={(e) => set('urgency')(e.target.value)}>
            {urgencyLevels.map((u) => (
              <FormControlLabel
                key={u.value}
                value={u.value}
                control={<Radio size="small" />}
                label={<Typography variant="body2">{u.label}</Typography>}
              />
            ))}
          </RadioGroup>
        </Box>

        <Box>
          <FormControlLabel
            sx={{ alignItems: 'flex-start', mr: 0 }}
            control={
              <Checkbox
                size="small"
                checked={form.confirmed}
                onChange={(e) => set('confirmed')(e.target.checked)}
                sx={{ pt: 0.25 }}
              />
            }
            label={
              <Typography variant="body2" color={showErrors && errors.confirmed ? 'error' : 'text.primary'}>
                ข้าพเจ้ายืนยันว่าข้อมูลเป็นความจริง และเข้าใจว่าแบบสำรวจนี้ไม่ระบุตัวตน
              </Typography>
            }
          />
        </Box>

        <Button
          variant="contained"
          size="large"
          endIcon={<SendRoundedIcon />}
          onClick={submit}
          sx={{
            borderRadius: 6,
            py: 1.25,
            fontFamily: 'inherit',
            backgroundImage: (t) =>
              `linear-gradient(135deg, ${t.palette.header.main} 0%, ${t.palette.header.dark} 100%)`,
          }}
        >
          ส่งแบบสำรวจ
        </Button>
      </Zone>
    </>
  )
}
