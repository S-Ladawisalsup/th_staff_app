import Avatar from '@mui/material/Avatar'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'

const LOGO_URL = `${import.meta.env.BASE_URL}logo.svg`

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
        flexDirection: 'column',
        alignItems: 'center',
        bgcolor: 'background.paper',
      }}
    >
      <Box component="img" src={LOGO_URL} alt="โลโก้โรงพยาบาล" sx={{ height: 56, width: 'auto' }} />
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
