import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'

const baht = (n) => `฿${n.toLocaleString('th-TH')}`

export default function Price({ price, salePrice, size = 'small' }) {
  const big = size === 'large'
  return (
    <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 0.75, flexWrap: 'wrap' }}>
      <Typography sx={{ fontSize: big ? 26 : 16, fontWeight: 600, color: '#d81b60', lineHeight: 1.2 }}>
        {baht(salePrice)}
      </Typography>
      {price > salePrice && (
        <Typography
          sx={{ fontSize: big ? 15 : 12, color: 'text.disabled', textDecoration: 'line-through' }}
        >
          {baht(price)}
        </Typography>
      )}
    </Box>
  )
}
