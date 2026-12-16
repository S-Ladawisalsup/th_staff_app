import { useState } from 'react'
import PhoneFrame from './components/PhoneFrame'
import AppLayout from './layout/AppLayout'
import HomeScreen from './screens/HomeScreen'
import StaffInfoScreen from './screens/StaffInfoScreen'
import StaffBenefitScreen from './screens/StaffBenefitScreen'
import SurveyScreen from './screens/SurveyScreen'
import SalaryScreen from './screens/SalaryScreen'
import RequestFormScreen from './screens/RequestFormScreen'
import OnlineShopScreen from './screens/OnlineShopScreen'
import mockUser from './data/mockUser'

// Screens reachable from the home menu. `showProfile: false` hides the header's
// profile bar on screens that already show the profile.
const SCREENS = {
  'staff-info': { component: StaffInfoScreen, showProfile: false },
  'staff-benefit': { component: StaffBenefitScreen, showProfile: true },
  survey: { component: SurveyScreen, showProfile: true },
  salary: { component: SalaryScreen, showProfile: true, fullHeight: true },
  'request-form': { component: RequestFormScreen, showProfile: true },
  'online-shop': { component: OnlineShopScreen, showProfile: true },
}

export default function App() {
  const [screen, setScreen] = useState('home')
  const goHome = () => setScreen('home')
  const current = SCREENS[screen]

  return (
    <PhoneFrame>
      {/* The header stays; the screen inside AppLayout changes per menu. */}
      <AppLayout
        user={mockUser}
        screenKey={screen}
        showProfile={current ? current.showProfile : true}
        fullHeight={current?.fullHeight ?? false}
        onBack={current ? goHome : undefined}
      >
        {current ? (
          <current.component user={mockUser} />
        ) : (
          <HomeScreen onNavigate={setScreen} />
        )}
      </AppLayout>
    </PhoneFrame>
  )
}
