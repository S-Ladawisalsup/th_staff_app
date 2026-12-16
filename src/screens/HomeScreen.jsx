import MenuGrid from '../components/MenuGrid'
import menus from '../data/menus'

// Menus that already have a screen.
const ENABLED_MENUS = ['staff-info', 'staff-benefit', 'survey', 'salary', 'request-form', 'online-shop']

export default function HomeScreen({ onNavigate }) {
  return <MenuGrid items={menus} enabledIds={ENABLED_MENUS} onSelect={onNavigate} />
}
