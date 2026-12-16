import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import useMediaQuery from '@mui/material/useMediaQuery'
import useFitScale from '../hooks/useFitScale'

// Portrait phone mockup (~iPhone 14 logical size: 390 x 844).
// On desktop the whole device is scaled down to fit the browser window.
// On a real phone-sized screen the frame is dropped and the content fills the viewport.
const SCREEN_W = 390
const SCREEN_H = 844
const BEZEL = 12
const DEVICE_W = SCREEN_W + BEZEL * 2
const DEVICE_H = SCREEN_H + BEZEL * 2

function StatusBar({ color = 'text.primary' }) {
  return (
    <Box
      sx={{
        height: 44,
        px: 3.5,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexShrink: 0,
        color,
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

function Screen({ children, framed }) {
  return (
    <Box
      sx={{
        width: '100%',
        height: '100%',
        bgcolor: 'background.default',
        borderRadius: framed ? '40px' : 0,
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {framed && <StatusBar />}
      <Box sx={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column' }}>
        {children}
      </Box>
      {framed && (
        <Box
          sx={{
            height: 24,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
            bgcolor: 'background.paper',
          }}
        >
          <Box sx={{ width: 134, height: 5, borderRadius: 3, bgcolor: '#111' }} />
        </Box>
      )}
    </Box>
  )
}

export default function PhoneFrame({ children }) {
  const isPhone = useMediaQuery(`(max-width:${DEVICE_W}px)`)
  const scale = useFitScale(DEVICE_W, DEVICE_H, 16)

  if (isPhone) {
    return (
      <Box sx={{ height: '100dvh' }}>
        <Screen framed={false}>{children}</Screen>
      </Box>
    )
  }

  return (
    <Box
      sx={{
        height: '100dvh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        bgcolor: '#cfd8dc',
      }}
    >
      {/* Outer box takes the scaled size so centering stays exact */}
      <Box sx={{ width: DEVICE_W * scale, height: DEVICE_H * scale, flexShrink: 0 }}>
        <Box
          sx={{
            position: 'relative',
            width: DEVICE_W,
            height: DEVICE_H,
            p: `${BEZEL}px`,
            bgcolor: '#111',
            borderRadius: '52px',
            boxShadow: '0 24px 60px rgba(0,0,0,0.35)',
            transform: `scale(${scale})`,
            transformOrigin: 'top left',
          }}
        >
          {/* Notch */}
          <Box
            sx={{
              position: 'absolute',
              top: BEZEL + 8,
              left: '50%',
              transform: 'translateX(-50%)',
              width: 120,
              height: 30,
              bgcolor: '#111',
              borderRadius: 15,
              zIndex: 2,
            }}
          />
          <Screen framed>{children}</Screen>
        </Box>
      </Box>
    </Box>
  )
}
