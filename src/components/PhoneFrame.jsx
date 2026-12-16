import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'

// Portrait phone mockup (~iPhone 14 logical size: 390 x 844).
// On a real phone-sized screen the frame is dropped and the content fills the viewport.
const SCREEN_W = 390
const SCREEN_H = 844

function StatusBar() {
  return (
    <Box
      sx={{
        height: 44,
        px: 3,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexShrink: 0,
      }}
    >
      <Typography variant="body2" fontWeight={500}>
        9:41
      </Typography>
      <Typography variant="caption" sx={{ letterSpacing: 2 }}>
        ▂▄▆ ▮
      </Typography>
    </Box>
  )
}

export default function PhoneFrame({ children }) {
  return (
    <Box
      sx={{
        minHeight: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        bgcolor: 'background.default',
        p: { xs: 0, sm: 4 },
      }}
    >
      <Box
        sx={{
          position: 'relative',
          width: { xs: '100%', sm: SCREEN_W + 24 },
          height: { xs: '100dvh', sm: SCREEN_H + 24 },
          p: { xs: 0, sm: '12px' },
          bgcolor: { xs: 'transparent', sm: '#111' },
          borderRadius: { xs: 0, sm: '52px' },
          boxShadow: { xs: 'none', sm: '0 24px 60px rgba(0,0,0,0.35)' },
        }}
      >
        {/* Notch */}
        <Box
          sx={{
            display: { xs: 'none', sm: 'block' },
            position: 'absolute',
            top: 22,
            left: '50%',
            transform: 'translateX(-50%)',
            width: 120,
            height: 32,
            bgcolor: '#111',
            borderRadius: 16,
            zIndex: 2,
          }}
        />
        {/* Screen */}
        <Box
          sx={{
            width: '100%',
            height: '100%',
            bgcolor: 'background.paper',
            borderRadius: { xs: 0, sm: '40px' },
            overflow: 'hidden',
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          <StatusBar />
          <Box sx={{ flex: 1, overflowY: 'auto', position: 'relative' }}>
            {children}
          </Box>
          {/* Home indicator */}
          <Box
            sx={{
              height: 28,
              display: { xs: 'none', sm: 'flex' },
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <Box sx={{ width: 134, height: 5, borderRadius: 3, bgcolor: '#111' }} />
          </Box>
        </Box>
      </Box>
    </Box>
  )
}
