import Avatar from '@mui/material/Avatar'
import Box from '@mui/material/Box'
import Badge from '@mui/material/Badge'
import Typography from '@mui/material/Typography'
import MailOutlineRoundedIcon from '@mui/icons-material/MailOutlineRounded'
import hospital from '../data/hospital'

function initials(name) {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
}

function MailIcon({ unread = 0 }) {
  // Visual only for now: not clickable yet.
  return (
    <Box
      aria-label={`จดหมาย ${unread} ฉบับที่ยังไม่อ่าน`}
      sx={{
        position: 'absolute',
        right: 12,
        top: '50%',
        transform: 'translateY(-50%)',
        width: 40,
        height: 40,
        borderRadius: '50%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: 'primary.main',
        bgcolor: 'rgba(21, 101, 192, 0.08)',
      }}
    >
      <Badge badgeContent={unread} color="error" max={99}>
        <MailOutlineRoundedIcon />
      </Badge>
    </Box>
  )
}

function HospitalLogo({ unreadMail }) {
  return (
    <Box
      sx={{
        position: 'relative',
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
        <Typography sx={{ fontSize: 20, fontWeight: 600, color: 'primary.dark', lineHeight: 1.15 }}>
          {hospital.nameTh}
        </Typography>
        <Typography
          sx={{ fontSize: 10.5, fontWeight: 500, letterSpacing: 2.2, color: 'primary.main', lineHeight: 1.2 }}
        >
          {hospital.nameEn}
        </Typography>
      </Box>
      <MailIcon unread={unreadMail} />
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
// `showProfile` hides the profile bar on screens that already show the profile.
export default function AppHeader({ user, showProfile = true }) {
  return (
    <Box component="header" sx={{ flexShrink: 0, boxShadow: 2, zIndex: 1 }}>
      <HospitalLogo unreadMail={user.unreadMail} />
      {showProfile && <ProfileBar user={user} />}
    </Box>
  )
}
