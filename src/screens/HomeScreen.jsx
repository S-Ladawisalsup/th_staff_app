import MenuGrid from '../components/MenuGrid'
import menus from '../data/menus'

export default function HomeScreen() {
  return <MenuGrid items={menus} />
}
