import Box from '@mui/material/Box'
import AppHeader from './AppHeader'

// Header is always shown; only `children` (the current screen) changes and scrolls.
export default function AppLayout({ user, children }) {
  return (
    <Box sx={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column' }}>
      <AppHeader user={user} />
      <Box component="main" sx={{ flex: 1, minHeight: 0, overflowY: 'auto', p: 2 }}>
        {children}
      </Box>
    </Box>
  )
}
