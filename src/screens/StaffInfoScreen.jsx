import Avatar from '@mui/material/Avatar'
import Box from '@mui/material/Box'
import Chip from '@mui/material/Chip'
import Divider from '@mui/material/Divider'
import Paper from '@mui/material/Paper'
import Typography from '@mui/material/Typography'
import PersonRoundedIcon from '@mui/icons-material/PersonRounded'
import WorkRoundedIcon from '@mui/icons-material/WorkRounded'
import FamilyRestroomRoundedIcon from '@mui/icons-material/FamilyRestroomRounded'
import { formatElapsed, formatThaiDate } from '../utils/date'

function ProfileHero({ user }) {
  return (
    <Box
      sx={{
        mx: -2,
        mt: -2,
        mb: 2,
        pt: 3,
        pb: 3,
        px: 2,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        textAlign: 'center',
        color: 'common.white',
        backgroundImage: (t) =>
          `linear-gradient(160deg, ${t.palette.header.main} 0%, ${t.palette.header.dark} 100%)`,
        borderBottomLeftRadius: 28,
        borderBottomRightRadius: 28,
      }}
    >
      <Avatar
        src={user.avatarUrl || undefined}
        alt={user.name}
        sx={{
          width: 120,
          height: 120,
          fontSize: 40,
          border: '4px solid rgba(255,255,255,0.9)',
          boxShadow: '0 8px 20px rgba(0,0,0,0.2)',
        }}
      />
      <Typography variant="h5" sx={{ mt: 1.5, fontWeight: 500, lineHeight: 1.3 }}>
        {user.name}
      </Typography>
      <Typography variant="body2" sx={{ opacity: 0.9 }}>
        {user.position}
      </Typography>
      <Chip
        label={`รหัสพนักงาน ${user.employeeId}`}
        size="small"
        sx={{ mt: 1.25, color: 'common.white', bgcolor: 'rgba(255,255,255,0.18)', fontWeight: 500 }}
      />
    </Box>
  )
}

function Section({ title, icon: Icon, children }) {
  return (
    <Paper elevation={0} sx={{ mb: 2, border: 1, borderColor: 'divider', borderRadius: 4, overflow: 'hidden' }}>
      <Box sx={{ px: 2, py: 1.25, display: 'flex', alignItems: 'center', gap: 1, bgcolor: 'rgba(59,130,214,0.08)' }}>
        <Icon sx={{ fontSize: 20, color: 'primary.main' }} />
        <Typography sx={{ fontWeight: 500, color: 'primary.dark' }}>{title}</Typography>
      </Box>
      <Box sx={{ px: 2 }}>{children}</Box>
    </Paper>
  )
}

function Row({ label, value, sub, last = false }) {
  return (
    <>
      <Box sx={{ py: 1.25, display: 'flex', gap: 2, alignItems: 'flex-start' }}>
        <Typography variant="body2" color="text.secondary" sx={{ width: 104, flexShrink: 0 }}>
          {label}
        </Typography>
        <Box sx={{ minWidth: 0, flex: 1 }}>
          <Typography variant="body2" sx={{ fontWeight: 500, wordBreak: 'break-word' }}>
            {value}
          </Typography>
          {/* `sub` may be one line or an array of lines */}
          {[].concat(sub ?? []).map((line) => (
            <Typography key={line} variant="caption" color="text.secondary" sx={{ display: 'block' }}>
              {line}
            </Typography>
          ))}
        </Box>
      </Box>
      {!last && <Divider />}
    </>
  )
}

// National ID and phone lines for a family member ("-" when missing).
function familyDetails(person) {
  return [`เลขบัตร ปชช. ${person.nationalId || '-'}`, `โทร ${person.phone || '-'}`]
}

export default function StaffInfoScreen({ user }) {
  const children = user.children ?? []
  return (
    <>
      <ProfileHero user={user} />

      <Section title="ข้อมูลส่วนตัว" icon={PersonRoundedIcon}>
        <Row label="รหัสพนักงาน" value={user.employeeId} />
        <Row label="ชื่อ-นามสกุล" value={user.name} />
        <Row label="เลขบัตรประชาชน" value={user.nationalId} />
        <Row label="วันเกิด" value={formatThaiDate(user.birthDate)} sub={`อายุ ${formatElapsed(user.birthDate)}`} />
        <Row label="เบอร์โทร" value={user.phone} last />
      </Section>

      <Section title="ข้อมูลการทำงาน" icon={WorkRoundedIcon}>
        <Row label="สายงาน" value={user.jobLine} />
        <Row label="แผนก" value={user.department} />
        <Row label="ตำแหน่ง" value={user.position} />
        <Row label="วันที่เริ่มงาน" value={formatThaiDate(user.startDate)} />
        <Row label="อายุงาน" value={formatElapsed(user.startDate)} />
        <Row label="หัวหน้างาน" value={user.supervisor.name} sub={user.supervisor.position} last />
      </Section>

      <Section title="ข้อมูลครอบครัว" icon={FamilyRestroomRoundedIcon}>
        <Row label="บิดา" value={user.father.name} sub={familyDetails(user.father)} />
        <Row
          label="มารดา"
          value={user.mother.name}
          sub={familyDetails(user.mother)}
          last={children.length === 0}
        />
        {children.length === 0 && <Row label="บุตร" value="-" last />}
        {children.map((child, i) => (
          <Row
            key={child.name}
            label={i === 0 ? `บุตร (${children.length} คน)` : ''}
            value={child.name}
            sub={[`เกิด ${formatThaiDate(child.birthDate)}`, ...familyDetails(child)]}
            last={i === children.length - 1}
          />
        ))}
      </Section>
    </>
  )
}
