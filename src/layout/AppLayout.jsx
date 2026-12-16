import Box from '@mui/material/Box'
import Fab from '@mui/material/Fab'
import SettingsRoundedIcon from '@mui/icons-material/SettingsRounded'
import AppHeader from './AppHeader'

function SettingsFab() {
  // Visual only for now: not clickable yet.
  return (
    <Fab
      aria-label="ตั้งค่า"
      sx={{
        position: 'absolute',
        right: 20,
        bottom: 20,
        zIndex: 2,
        color: 'common.white',
        bgcolor: 'header.main',
        backgroundImage: (t) =>
          `linear-gradient(135deg, ${t.palette.header.main} 0%, ${t.palette.header.dark} 100%)`,
        boxShadow: '0 6px 16px rgba(37, 99, 184, 0.45)',
        '&:hover': { bgcolor: 'header.dark' },
      }}
    >
      <SettingsRoundedIcon />
    </Fab>
  )
}

// Header is always shown; only `children` (the current screen) changes and scrolls.
// The settings button floats over the bottom-right of the screen and does not scroll.
export default function AppLayout({ user, children }) {
  return (
    <Box
      sx={{ position: 'relative', flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column' }}
    >
      <AppHeader user={user} />
      <Box
        component="main"
        sx={{ flex: 1, minHeight: 0, overflowY: 'auto', p: 2, pb: 12 /* keep content clear of the button */ }}
      >
        {children}
      </Box>
      <SettingsFab />
    </Box>
  )
}
