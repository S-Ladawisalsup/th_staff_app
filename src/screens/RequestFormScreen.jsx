import { useState } from 'react'
import Alert from '@mui/material/Alert'
import Badge from '@mui/material/Badge'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import ButtonBase from '@mui/material/ButtonBase'
import IconButton from '@mui/material/IconButton'
import Paper from '@mui/material/Paper'
import Snackbar from '@mui/material/Snackbar'
import Tab from '@mui/material/Tab'
import Tabs from '@mui/material/Tabs'
import Typography from '@mui/material/Typography'
import { alpha } from '@mui/material/styles'
import ArrowBackIosNewRoundedIcon from '@mui/icons-material/ArrowBackIosNewRounded'
import ChevronRightRoundedIcon from '@mui/icons-material/ChevronRightRounded'
import EditNoteRoundedIcon from '@mui/icons-material/EditNoteRounded'
import HistoryRoundedIcon from '@mui/icons-material/HistoryRounded'
import SendRoundedIcon from '@mui/icons-material/SendRounded'
import PersonRoundedIcon from '@mui/icons-material/PersonRounded'
import RequestField from '../components/request/RequestField'
import { initialValues, todayIso } from '../utils/requestForm'
import ApprovalHistory from '../components/request/ApprovalHistory'
import requestForms from '../data/requestForms'

const blueGradient = (t) =>
  `linear-gradient(135deg, ${t.palette.header.main} 0%, ${t.palette.header.dark} 100%)`

// ---------- Step 1: pick a form ----------

function FormPicker({ onPick }) {
  return (
    <>
      <Typography variant="subtitle1" sx={{ fontWeight: 500, mb: 0.25 }}>
        เลือกประเภทแบบฟอร์ม
      </Typography>
      <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 1.5 }}>
        เลือกแบบฟอร์มที่ต้องการยื่น หรือดูประวัติการอนุมัติ
      </Typography>
      {requestForms.map((form) => {
        const Icon = form.icon
        const pending = form.history.filter((h) => h.status === 'pending').length
        return (
          <Paper
            key={form.id}
            elevation={0}
            sx={{ mb: 1.25, border: 1, borderColor: 'divider', borderRadius: 3, overflow: 'hidden' }}
          >
            <ButtonBase
              onClick={() => onPick(form)}
              sx={{ width: '100%', p: 1.5, gap: 1.5, justifyContent: 'flex-start', textAlign: 'left' }}
            >
              <Box
                sx={{
                  width: 46,
                  height: 46,
                  flexShrink: 0,
                  borderRadius: '14px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: form.color,
                  bgcolor: alpha(form.color, 0.12),
                }}
              >
                <Icon />
              </Box>
              <Box sx={{ flex: 1, minWidth: 0 }}>
                <Typography variant="body2" sx={{ fontWeight: 600 }}>
                  {form.title}
                </Typography>
                <Typography variant="caption" color="text.secondary" sx={{ display: 'block' }}>
                  {form.description}
                </Typography>
                {pending > 0 && (
                  <Typography variant="caption" sx={{ color: 'warning.dark', fontWeight: 500 }}>
                    รออนุมัติ {pending} รายการ
                  </Typography>
                )}
              </Box>
              <ChevronRightRoundedIcon sx={{ color: 'text.disabled' }} />
            </ButtonBase>
          </Paper>
        )
      })}
    </>
  )
}

// ---------- Step 2: fill in / history tabs ----------

function ApplicantCard({ user }) {
  return (
    <Box sx={{ p: 1.5, borderRadius: 3, display: 'flex', gap: 1.25, alignItems: 'center', bgcolor: 'rgba(59,130,214,0.08)' }}>
      <PersonRoundedIcon sx={{ color: 'primary.main' }} />
      <Box sx={{ minWidth: 0 }}>
        <Typography variant="caption" color="text.secondary" sx={{ display: 'block', lineHeight: 1.3 }}>
          ผู้ยื่นคำขอ
        </Typography>
        <Typography variant="body2" sx={{ fontWeight: 500 }} noWrap>
          {user.name} · {user.employeeId}
        </Typography>
        <Typography variant="caption" color="text.secondary" noWrap sx={{ display: 'block' }}>
          {user.position} · {user.department}
        </Typography>
      </Box>
    </Box>
  )
}

function FillInTab({ form, user, onSubmit }) {
  const [values, setValues] = useState(() => initialValues(form.fields))
  const set = (name) => (v) => setValues((prev) => ({ ...prev, [name]: v }))

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
      <ApplicantCard user={user} />
      {form.fields.map((field) => (
        <RequestField key={field.name} field={field} value={values[field.name]} onChange={set(field.name)} />
      ))}
      <Alert severity="info" icon={false} sx={{ borderRadius: 3, py: 0.25 }}>
        <Typography variant="caption">
          ลำดับการอนุมัติ: {form.approvers.join(' → ')}
        </Typography>
      </Alert>
      <Button
        variant="contained"
        size="large"
        endIcon={<SendRoundedIcon />}
        onClick={() => onSubmit(values)}
        sx={{ borderRadius: 6, py: 1.25, fontFamily: 'inherit', backgroundImage: blueGradient }}
      >
        ยื่นคำขอ
      </Button>
    </Box>
  )
}

function FormDetail({ form, user, onClose }) {
  const [tab, setTab] = useState(0)
  const [history, setHistory] = useState(form.history)
  const [snack, setSnack] = useState(false)
  const pending = history.filter((h) => h.status === 'pending').length
  const Icon = form.icon

  // Mockup: "submitting" just adds a pending item to the history list.
  const submit = (values) => {
    const today = todayIso()
    const summary =
      form.fields
        .filter((f) => ['select', 'text', 'number'].includes(f.type) && values[f.name])
        .slice(0, 2)
        .map((f) => values[f.name])
        .join(' · ') || form.title
    const id = `RQ-NEW-${String(history.length + 1).padStart(3, '0')}`
    const steps = [
      { by: user.name, action: 'ยื่นคำขอ', status: 'done', date: today },
      ...form.approvers.map((by, i) => ({ by, action: 'พิจารณา', status: i === 0 ? 'current' : 'waiting' })),
    ]
    setHistory((h) => [{ id, submittedAt: today, summary, status: 'pending', steps }, ...h])
    setTab(1)
    setSnack(true)
  }

  return (
    <>
      {/* Form title bar with in-screen back to the form list */}
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
        <IconButton size="small" aria-label="กลับไปเลือกแบบฟอร์ม" onClick={onClose} sx={{ ml: -0.75 }}>
          <ArrowBackIosNewRoundedIcon fontSize="small" />
        </IconButton>
        <Icon sx={{ color: form.color }} />
        <Typography variant="subtitle1" sx={{ fontWeight: 500, lineHeight: 1.3 }}>
          {form.title}
        </Typography>
      </Box>

      <Paper elevation={0} sx={{ border: 1, borderColor: 'divider', borderRadius: 4, overflow: 'hidden' }}>
        <Tabs
          value={tab}
          onChange={(_, v) => setTab(v)}
          variant="fullWidth"
          sx={{ borderBottom: 1, borderColor: 'divider', bgcolor: 'rgba(59,130,214,0.06)' }}
        >
          <Tab
            icon={<EditNoteRoundedIcon fontSize="small" />}
            iconPosition="start"
            label="กรอกข้อมูล"
            sx={{ minHeight: 48, fontFamily: 'inherit' }}
          />
          <Tab
            icon={
              <Badge badgeContent={pending} color="warning" sx={{ '& .MuiBadge-badge': { right: -4 } }}>
                <HistoryRoundedIcon fontSize="small" />
              </Badge>
            }
            iconPosition="start"
            label="ประวัติอนุมัติ"
            sx={{ minHeight: 48, fontFamily: 'inherit' }}
          />
        </Tabs>
        <Box sx={{ p: 2 }}>
          {tab === 0 ? (
            <FillInTab form={form} user={user} onSubmit={submit} />
          ) : (
            <ApprovalHistory items={history} />
          )}
        </Box>
      </Paper>

      <Snackbar
        open={snack}
        autoHideDuration={2500}
        onClose={() => setSnack(false)}
        anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
        sx={{ position: 'absolute' }}
      >
        <Alert severity="success" variant="filled" sx={{ borderRadius: 3 }}>
          ยื่นคำขอแล้ว (ตัวอย่าง)
        </Alert>
      </Snackbar>
    </>
  )
}

// ---------- Screen ----------

export default function RequestFormScreen({ user }) {
  const [form, setForm] = useState(null)
  return form ? (
    <FormDetail key={form.id} form={form} user={user} onClose={() => setForm(null)} />
  ) : (
    <FormPicker onPick={setForm} />
  )
}
