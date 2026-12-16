import Box from '@mui/material/Box'
import Paper from '@mui/material/Paper'
import Typography from '@mui/material/Typography'
import { alpha } from '@mui/material/styles'

const COLUMNS = 4
const ROWS = 2

function MenuItem({ label, icon: Icon, color }) {
  // Visual only for now: menu items are not clickable yet.
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 0.75 }}>
      <Box
        sx={{
          width: 52,
          height: 52,
          borderRadius: '16px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color,
          bgcolor: alpha(color, 0.12),
        }}
      >
        <Icon sx={{ fontSize: 28 }} />
      </Box>
      <Typography
        variant="caption"
        align="center"
        sx={{
          fontSize: 11.5,
          lineHeight: 1.25,
          color: 'text.primary',
          minHeight: '2.5em', // room for 2 lines so every row lines up
          display: '-webkit-box',
          WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden',
        }}
      >
        {label}
      </Typography>
    </Box>
  )
}

export default function MenuGrid({ items }) {
  const cells = items.slice(0, COLUMNS * ROWS)
  return (
    <Paper
      elevation={0}
      sx={{ p: 2, border: 1, borderColor: 'divider', borderRadius: 4 }}
    >
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: `repeat(${COLUMNS}, 1fr)`,
          rowGap: 2,
          columnGap: 1,
        }}
      >
        {cells.map((item) => (
          <MenuItem key={item.id} {...item} />
        ))}
      </Box>
    </Paper>
  )
}
