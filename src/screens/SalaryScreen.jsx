import { useEffect, useRef, useState } from 'react'
import Box from '@mui/material/Box'
import ButtonBase from '@mui/material/ButtonBase'
import Collapse from '@mui/material/Collapse'
import IconButton from '@mui/material/IconButton'
import Typography from '@mui/material/Typography'
import ExpandMoreRoundedIcon from '@mui/icons-material/ExpandMoreRounded'
import FolderRoundedIcon from '@mui/icons-material/FolderRounded'
import FolderOpenRoundedIcon from '@mui/icons-material/FolderOpenRounded'
import PictureAsPdfRoundedIcon from '@mui/icons-material/PictureAsPdfRounded'
import DownloadRoundedIcon from '@mui/icons-material/DownloadRounded'
import ZoomInRoundedIcon from '@mui/icons-material/ZoomInRounded'
import ZoomOutRoundedIcon from '@mui/icons-material/ZoomOutRounded'
import ReceiptLongRoundedIcon from '@mui/icons-material/ReceiptLongRounded'
import PayslipDocument, { PAGE_H, PAGE_W } from '../components/PayslipDocument'
import { THAI_MONTHS_SHORT, salaryYears } from '../data/mockSalary'

const TREE_W = 116
const BOTTOM_SPACE = 96 // keep the last items clear of the floating buttons

// ---------- Left: year / month tree ----------

function YearNode({ year, months, open, onToggle, selectedId, onSelect }) {
  const FolderIcon = open ? FolderOpenRoundedIcon : FolderRoundedIcon
  return (
    <Box>
      <ButtonBase
        onClick={onToggle}
        aria-expanded={open}
        sx={{ width: '100%', justifyContent: 'flex-start', gap: 0.5, px: 1, py: 0.9 }}
      >
        <ExpandMoreRoundedIcon
          sx={{
            fontSize: 18,
            color: 'text.secondary',
            transform: open ? 'none' : 'rotate(-90deg)',
            transition: 'transform 0.2s',
          }}
        />
        <FolderIcon sx={{ fontSize: 18, color: '#f59e0b' }} />
        <Typography variant="body2" sx={{ fontWeight: 600 }}>
          {year}
        </Typography>
      </ButtonBase>
      <Collapse in={open}>
        {[...months].reverse().map((slip) => {
          const selected = slip.id === selectedId
          return (
            <ButtonBase
              key={slip.id}
              onClick={() => onSelect(slip)}
              aria-current={selected ? 'true' : undefined}
              sx={{
                width: '100%',
                justifyContent: 'flex-start',
                gap: 0.75,
                pl: 3.5,
                pr: 1,
                py: 0.7,
                color: selected ? 'primary.dark' : 'text.primary',
                bgcolor: selected ? 'rgba(59,130,214,0.14)' : 'transparent',
                borderRight: 3,
                borderColor: selected ? 'primary.main' : 'transparent',
              }}
            >
              <PictureAsPdfRoundedIcon sx={{ fontSize: 15, color: selected ? 'error.main' : 'text.disabled' }} />
              <Typography variant="body2" sx={{ fontWeight: selected ? 600 : 400 }}>
                {THAI_MONTHS_SHORT[slip.monthIndex]}
              </Typography>
            </ButtonBase>
          )
        })}
      </Collapse>
    </Box>
  )
}

function SlipTree({ selectedId, onSelect }) {
  // Latest year starts expanded; nothing is selected until the user picks a month.
  const [openYears, setOpenYears] = useState(() => new Set([salaryYears[0].year]))
  const toggle = (year) =>
    setOpenYears((prev) => {
      const next = new Set(prev)
      if (next.has(year)) next.delete(year)
      else next.add(year)
      return next
    })

  return (
    <Box
      component="nav"
      aria-label="เลือกปีและเดือน"
      sx={{
        width: TREE_W,
        flexShrink: 0,
        overflowY: 'auto',
        borderRight: 1,
        borderColor: 'divider',
        bgcolor: 'background.paper',
        pb: `${BOTTOM_SPACE}px`,
      }}
    >
      <Typography
        variant="caption"
        color="text.secondary"
        sx={{ display: 'block', px: 1.5, pt: 1.5, pb: 0.5, fontWeight: 500 }}
      >
        สลิปเงินเดือน
      </Typography>
      {salaryYears.map(({ year, months }) => (
        <YearNode
          key={year}
          year={year}
          months={months}
          open={openYears.has(year)}
          onToggle={() => toggle(year)}
          selectedId={selectedId}
          onSelect={onSelect}
        />
      ))}
    </Box>
  )
}

// ---------- Right: PDF-style viewer ----------

function useElementWidth() {
  const ref = useRef(null)
  const [width, setWidth] = useState(0)
  useEffect(() => {
    if (!ref.current) return undefined
    const observer = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width))
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])
  return [ref, width]
}

const ZOOM_STEPS = [1, 1.5, 2.5] // multiples of "fit to width"

function EmptyViewer() {
  return (
    <Box
      sx={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        px: 2,
        pb: `${BOTTOM_SPACE}px`,
        color: 'text.secondary',
      }}
    >
      <ReceiptLongRoundedIcon sx={{ fontSize: 56, color: 'text.disabled' }} />
      <Typography variant="body2" sx={{ mt: 1, fontWeight: 500 }}>
        ยังไม่ได้เลือกสลิป
      </Typography>
      <Typography variant="caption">เลือกปีและเดือนทางซ้าย เพื่อแสดงสลิปเงินเดือน</Typography>
    </Box>
  )
}

function SlipViewer({ slip, user }) {
  const [pageRef, areaWidth] = useElementWidth()
  const [zoomIndex, setZoomIndex] = useState(0)
  const PADDING = 12
  const fit = areaWidth ? (areaWidth - PADDING * 2) / PAGE_W : 0
  const scale = fit * ZOOM_STEPS[zoomIndex]
  const fileName = `payslip_${slip.id}.pdf`

  return (
    <Box sx={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column' }}>
      {/* Toolbar (download is visual only) */}
      <Box
        sx={{
          height: 40,
          flexShrink: 0,
          px: 1,
          display: 'flex',
          alignItems: 'center',
          gap: 0.5,
          color: 'common.white',
          bgcolor: '#37474f',
        }}
      >
        <PictureAsPdfRoundedIcon sx={{ fontSize: 18, color: '#ff8a80' }} />
        <Typography variant="caption" noWrap sx={{ flex: 1, minWidth: 0 }}>
          {fileName}
        </Typography>
        <IconButton
          size="small"
          color="inherit"
          aria-label="ย่อ"
          disabled={zoomIndex === 0}
          onClick={() => setZoomIndex((i) => i - 1)}
          sx={{ p: 0.25, '&.Mui-disabled': { color: 'rgba(255,255,255,0.3)' } }}
        >
          <ZoomOutRoundedIcon fontSize="small" />
        </IconButton>
        <IconButton
          size="small"
          color="inherit"
          aria-label="ขยาย"
          disabled={zoomIndex === ZOOM_STEPS.length - 1}
          onClick={() => setZoomIndex((i) => i + 1)}
          sx={{ p: 0.25, '&.Mui-disabled': { color: 'rgba(255,255,255,0.3)' } }}
        >
          <ZoomInRoundedIcon fontSize="small" />
        </IconButton>
        <IconButton size="small" color="inherit" aria-label="ดาวน์โหลด" sx={{ p: 0.25 }}>
          <DownloadRoundedIcon fontSize="small" />
        </IconButton>
      </Box>

      {/* Page area */}
      <Box ref={pageRef} sx={{ flex: 1, minHeight: 0, overflow: 'auto', bgcolor: '#78909c' }}>
        {scale > 0 && (
          <Box sx={{ p: `${PADDING}px`, pb: `${BOTTOM_SPACE}px`, width: 'max-content' }}>
            <Box
              sx={{
                width: PAGE_W * scale,
                height: PAGE_H * scale,
                boxShadow: '0 4px 14px rgba(0,0,0,0.35)',
                overflow: 'hidden',
              }}
            >
              <Box sx={{ transform: `scale(${scale})`, transformOrigin: 'top left' }}>
                <PayslipDocument slip={slip} user={user} />
              </Box>
            </Box>
          </Box>
        )}
      </Box>
    </Box>
  )
}

// ---------- Screen ----------

export default function SalaryScreen({ user }) {
  const [selected, setSelected] = useState(null) // no slip shown until a month is picked

  return (
    <Box sx={{ flex: 1, minWidth: 0, display: 'flex', bgcolor: 'background.default' }}>
      <SlipTree selectedId={selected?.id} onSelect={setSelected} />
      {selected ? (
        <SlipViewer key={selected.id} slip={selected} user={user} />
      ) : (
        <EmptyViewer />
      )}
    </Box>
  )
}
