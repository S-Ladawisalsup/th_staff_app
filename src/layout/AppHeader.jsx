import Avatar from '@mui/material/Avatar'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import hospital from '../data/hospital'

function initials(name) {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
}

function HospitalLogo() {
  return (
    <Box
      sx={{
        py: 1,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 1.25,
        bgcolor: 'background.paper',
      }}
    >
      <Box component="img" src={hospital.logoUrl} alt="" sx={{ height: 48, width: 48 }} />
      <Box sx={{ lineHeight: 1 }}>
        <Typography sx={{ fontSize: 20, fontWeight: 600, color: 'header.main', lineHeight: 1.15 }}>
          {hospital.nameTh}
        </Typography>
        <Typography
          sx={{ fontSize: 10.5, fontWeight: 500, letterSpacing: 2.2, color: 'primary.main', lineHeight: 1.2 }}
        >
          {hospital.nameEn}
        </Typography>
      </Box>
    </Box>
  )
}

function ProfileBar({ user }) {
  return (
    <Box
      sx={{
        px: 2.5,
        py: 2,
        display: 'flex',
        alignItems: 'center',
        gap: 2,
        color: 'common.white',
        bgcolor: 'header.main',
        backgroundImage: (t) =>
          `linear-gradient(135deg, ${t.palette.header.main} 0%, ${t.palette.header.dark} 100%)`,
      }}
    >
      <Avatar
        src={user.avatarUrl || undefined}
        alt={user.name}
        sx={{
          width: 64,
          height: 64,
          fontSize: 24,
          bgcolor: 'primary.light',
          border: '3px solid rgba(255,255,255,0.85)',
        }}
      >
        {initials(user.name)}
      </Avatar>
      <Box sx={{ minWidth: 0 }}>
        <Typography variant="caption" sx={{ opacity: 0.8, display: 'block', lineHeight: 1.4 }}>
          รหัสพนักงาน {user.employeeId}
        </Typography>
        <Typography variant="h6" noWrap sx={{ fontWeight: 500, lineHeight: 1.3 }}>
          {user.name}
        </Typography>
        <Typography variant="body2" noWrap sx={{ opacity: 0.9 }}>
          {user.position}
        </Typography>
      </Box>
    </Box>
  )
}

// Fixed header: stays on screen while the content area below changes / scrolls.
export default function AppHeader({ user }) {
  return (
    <Box component="header" sx={{ flexShrink: 0, boxShadow: 2, zIndex: 1 }}>
      <HospitalLogo />
      <ProfileBar user={user} />
    </Box>
  )
}
