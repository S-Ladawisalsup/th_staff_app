import AppsRoundedIcon from '@mui/icons-material/AppsRounded'
import BadgeRoundedIcon from '@mui/icons-material/BadgeRounded'
import CardGiftcardRoundedIcon from '@mui/icons-material/CardGiftcardRounded'
import PollRoundedIcon from '@mui/icons-material/PollRounded'
import PaymentsRoundedIcon from '@mui/icons-material/PaymentsRounded'
import DescriptionRoundedIcon from '@mui/icons-material/DescriptionRounded'
import StorefrontRoundedIcon from '@mui/icons-material/StorefrontRounded'

// Home menu items (shown as a 4 x 2 grid). `color` tints the icon tile.
const menus = [
  { id: 'hospital-app', label: 'Hospital Application', icon: AppsRoundedIcon, color: '#1e88e5' },
  { id: 'staff-info', label: 'Staff Info', icon: BadgeRoundedIcon, color: '#00897b' },
  { id: 'staff-benefit', label: 'Staff Benefit', icon: CardGiftcardRoundedIcon, color: '#e53935' },
  { id: 'survey', label: 'Survey', icon: PollRoundedIcon, color: '#8e24aa' },
  { id: 'salary', label: 'Salary', icon: PaymentsRoundedIcon, color: '#43a047' },
  { id: 'request-form', label: 'Request Form', icon: DescriptionRoundedIcon, color: '#fb8c00' },
  { id: 'online-shop', label: 'Online Shop', icon: StorefrontRoundedIcon, color: '#d81b60' },
]

export default menus
