import Box from '@mui/material/Box'
import Fab from '@mui/material/Fab'
import SettingsRoundedIcon from '@mui/icons-material/SettingsRounded'
import ArrowBackRoundedIcon from '@mui/icons-material/ArrowBackRounded'
import AppHeader from './AppHeader'

const blueFab = {
  position: 'absolute',
  bottom: 20,
  zIndex: 2,
  color: 'common.white',
  bgcolor: 'header.main',
  backgroundImage: (t) =>
    `linear-gradient(135deg, ${t.palette.header.main} 0%, ${t.palette.header.dark} 100%)`,
  boxShadow: '0 6px 16px rgba(37, 99, 184, 0.45)',
  '&:hover': { bgcolor: 'header.dark' },
}

// Header is always shown; only `children` (the current screen) changes and scrolls.
// Floating buttons sit over the bottom of the screen and do not scroll:
// settings (bottom-right, visual only for now) and back (bottom-left, when `onBack` is given).
// `fullHeight` screens get the whole content area (no padding, no outer scroll)
// and manage their own scrolling, e.g. split views.
export default function AppLayout({
  user,
  showProfile = true,
  fullHeight = false,
  onBack,
  screenKey,
  children,
}) {
  return (
    <Box
      sx={{ position: 'relative', flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column' }}
    >
      <AppHeader user={user} showProfile={showProfile} />
      <Box
        key={screenKey} // new screen starts scrolled to the top
        component="main"
        sx={
          fullHeight
            ? { flex: 1, minHeight: 0, overflow: 'hidden', display: 'flex' }
            : { flex: 1, minHeight: 0, overflowY: 'auto', p: 2, pb: 12 /* keep content clear of the buttons */ }
        }
      >
        {children}
      </Box>
      {onBack && (
        <Fab aria-label="กลับหน้าหลัก" onClick={onBack} sx={{ ...blueFab, left: 20 }}>
          <ArrowBackRoundedIcon />
        </Fab>
      )}
      <Fab aria-label="ตั้งค่า" sx={{ ...blueFab, right: 20 }}>
        <SettingsRoundedIcon />
      </Fab>
    </Box>
  )
}
