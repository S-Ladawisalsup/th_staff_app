import Typography from '@mui/material/Typography'
import PhoneFrame from './components/PhoneFrame'
import AppLayout from './layout/AppLayout'
import mockUser from './data/mockUser'

export default function App() {
  return (
    <PhoneFrame>
      <AppLayout user={mockUser}>
        {/* Screen content goes here; it changes per menu while the header stays. */}
        <Typography variant="body2" color="text.secondary" align="center" sx={{ mt: 4 }}>
          พื้นที่แสดงเนื้อหา
        </Typography>
      </AppLayout>
    </PhoneFrame>
  )
}
