import { createTheme } from '@mui/material/styles'

const theme = createTheme({
  typography: {
    fontFamily: '"Kanit", "Roboto", "Helvetica", "Arial", sans-serif',
  },
  palette: {
    mode: 'light',
    primary: { main: '#1565c0' },
    background: { default: '#eceff1', paper: '#ffffff' },
  },
  shape: { borderRadius: 12 },
})

export default theme
