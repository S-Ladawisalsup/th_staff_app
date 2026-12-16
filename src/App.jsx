import PhoneFrame from './components/PhoneFrame'
import AppLayout from './layout/AppLayout'
import HomeScreen from './screens/HomeScreen'
import mockUser from './data/mockUser'

export default function App() {
  return (
    <PhoneFrame>
      {/* The header stays; the screen inside AppLayout changes per menu. */}
      <AppLayout user={mockUser}>
        <HomeScreen />
      </AppLayout>
    </PhoneFrame>
  )
}
