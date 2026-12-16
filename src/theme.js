import { createTheme } from '@mui/material/styles'

const theme = createTheme({
  typography: {
    fontFamily: '"Kanit", "Roboto", "Helvetica", "Arial", sans-serif',
  },
  palette: {
    mode: 'light',
    primary: { main: '#1565c0' },
    // Dark blue used by the header profile bar
    header: { main: '#3b82d6', dark: '#2563b8' },
    background: { default: '#f4f6f9', paper: '#ffffff' },
  },
  shape: { borderRadius: 12 },
})

export default theme
