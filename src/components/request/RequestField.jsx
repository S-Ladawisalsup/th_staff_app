import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import FormControlLabel from '@mui/material/FormControlLabel'
import MenuItem from '@mui/material/MenuItem'
import Radio from '@mui/material/Radio'
import RadioGroup from '@mui/material/RadioGroup'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'
import AttachFileRoundedIcon from '@mui/icons-material/AttachFileRounded'

function Label({ field }) {
  return (
    <Typography variant="body2" sx={{ fontWeight: 500, mb: 0.5 }}>
      {field.label}
      {field.required && (
        <Box component="span" sx={{ color: 'error.main' }}>
          {' '}*
        </Box>
      )}
    </Typography>
  )
}

// Renders one field from a form definition (see data/requestForms.js).
export default function RequestField({ field, value, onChange }) {
  const label = `${field.label}${field.required ? ' *' : ''}`

  switch (field.type) {
    case 'select':
      return (
        <TextField select size="small" label={label} value={value} onChange={(e) => onChange(e.target.value)}>
          {field.options.map((o) => (
            <MenuItem key={o} value={o}>
              {o}
            </MenuItem>
          ))}
        </TextField>
      )
    case 'radio':
      return (
        <Box>
          <Label field={field} />
          <RadioGroup row value={value} onChange={(e) => onChange(e.target.value)}>
            {field.options.map((o) => (
              <FormControlLabel
                key={o}
                value={o}
                control={<Radio size="small" />}
                label={<Typography variant="body2">{o}</Typography>}
              />
            ))}
          </RadioGroup>
        </Box>
      )
    case 'file':
      // Visual only: shows a mock file name after tapping.
      return (
        <Box>
          <Label field={field} />
          <Button
            variant="outlined"
            size="small"
            startIcon={<AttachFileRoundedIcon />}
            onClick={() => onChange(value ? '' : 'receipt_scan.pdf')}
            sx={{ borderStyle: 'dashed', borderRadius: 2, fontFamily: 'inherit' }}
          >
            {value || 'เลือกไฟล์'}
          </Button>
        </Box>
      )
    case 'textarea':
      return (
        <TextField multiline minRows={3} label={label} value={value} onChange={(e) => onChange(e.target.value)} />
      )
    case 'date':
      return (
        <TextField
          type="date"
          size="small"
          label={label}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          slotProps={{ inputLabel: { shrink: true } }}
        />
      )
    case 'number':
      return (
        <TextField
          type="number"
          size="small"
          label={label}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          slotProps={{ htmlInput: { min: 0, inputMode: 'decimal' } }}
        />
      )
    default:
      return (
        <TextField
          size="small"
          label={label}
          placeholder={field.placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
      )
  }
}
