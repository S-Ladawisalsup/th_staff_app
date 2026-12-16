import { useEffect, useState } from 'react'

// Returns a scale (<= 1) so a box of width x height fits inside the viewport
// with the given margin on each side.
export default function useFitScale(width, height, margin = 16) {
  const calc = () =>
    Math.min(
      1,
      (window.innerWidth - margin * 2) / width,
      (window.innerHeight - margin * 2) / height,
    )
  const [scale, setScale] = useState(calc)

  useEffect(() => {
    const onResize = () => setScale(calc())
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [width, height, margin])

  return scale
}
