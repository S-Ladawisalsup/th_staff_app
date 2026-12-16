import { useEffect, useState } from 'react'

function fitScale(width, height, margin) {
  return Math.min(
    1,
    (window.innerWidth - margin * 2) / width,
    (window.innerHeight - margin * 2) / height,
  )
}

// Returns a scale (<= 1) so a box of width x height fits inside the viewport
// with the given margin on each side.
export default function useFitScale(width, height, margin = 16) {
  const [scale, setScale] = useState(() => fitScale(width, height, margin))

  useEffect(() => {
    const onResize = () => setScale(fitScale(width, height, margin))
    onResize()
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [width, height, margin])

  return scale
}
