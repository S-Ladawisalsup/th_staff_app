import { useLayoutEffect, useRef, useState } from 'react'
import Badge from '@mui/material/Badge'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import ButtonBase from '@mui/material/ButtonBase'
import Chip from '@mui/material/Chip'
import Divider from '@mui/material/Divider'
import IconButton from '@mui/material/IconButton'
import Paper from '@mui/material/Paper'
import Rating from '@mui/material/Rating'
import Typography from '@mui/material/Typography'
import AddRoundedIcon from '@mui/icons-material/AddRounded'
import ArrowBackIosNewRoundedIcon from '@mui/icons-material/ArrowBackIosNewRounded'
import CheckRoundedIcon from '@mui/icons-material/CheckRounded'
import LocalShippingRoundedIcon from '@mui/icons-material/LocalShippingRounded'
import RemoveRoundedIcon from '@mui/icons-material/RemoveRounded'
import ShoppingCartRoundedIcon from '@mui/icons-material/ShoppingCartRounded'
import AddShoppingCartRoundedIcon from '@mui/icons-material/AddShoppingCartRounded'
import StarRoundedIcon from '@mui/icons-material/StarRounded'
import Price from '../components/shop/Price'
import products, { discountPercent, shopCategories } from '../data/products'

const MAX_QTY = 10
const blueGradient = (t) =>
  `linear-gradient(135deg, ${t.palette.header.main} 0%, ${t.palette.header.dark} 100%)`

function DiscountBadge({ product, large = false }) {
  const pct = discountPercent(product)
  if (!pct) return null
  return (
    <Box
      sx={{
        position: 'absolute',
        top: large ? 12 : 8,
        left: large ? 12 : 8,
        px: large ? 1.25 : 0.75,
        py: 0.25,
        borderRadius: 1.5,
        bgcolor: '#d81b60',
        color: '#fff',
        fontSize: large ? 14 : 11.5,
        fontWeight: 600,
      }}
    >
      -{pct}%
    </Box>
  )
}

// Cart icon is visual only.
function ShopHeader() {
  return (
    <Box sx={{ display: 'flex', alignItems: 'center', mb: 1.25 }}>
      <Typography variant="subtitle1" sx={{ fontWeight: 500, flex: 1 }}>
        ร้านค้าสวัสดิการพนักงาน
      </Typography>
      <IconButton aria-label="ตะกร้าสินค้า" sx={{ color: 'primary.main' }}>
        <Badge badgeContent={2} color="error">
          <ShoppingCartRoundedIcon />
        </Badge>
      </IconButton>
    </Box>
  )
}

// ---------- List ----------

function ProductCard({ product, onOpen }) {
  return (
    <Paper elevation={0} sx={{ border: 1, borderColor: 'divider', borderRadius: 3, overflow: 'hidden' }}>
      <ButtonBase onClick={() => onOpen(product)} sx={{ display: 'block', width: '100%', textAlign: 'left' }}>
        <Box sx={{ position: 'relative', bgcolor: product.bg, aspectRatio: '1 / 1' }}>
          <Box
            component="img"
            src={product.image}
            alt={product.name}
            sx={{ width: '100%', height: '100%', p: 1.5, objectFit: 'contain', display: 'block' }}
          />
          <DiscountBadge product={product} />
        </Box>
        <Box sx={{ p: 1.25 }}>
          <Typography
            variant="body2"
            sx={{
              fontWeight: 500,
              lineHeight: 1.3,
              minHeight: '2.6em',
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
            }}
          >
            {product.name}
          </Typography>
          <Box sx={{ mt: 0.5 }}>
            <Price price={product.price} salePrice={product.salePrice} />
          </Box>
          <Box sx={{ mt: 0.25, display: 'flex', alignItems: 'center', gap: 0.25, color: 'text.secondary' }}>
            <StarRoundedIcon sx={{ fontSize: 14, color: '#f59e0b' }} />
            <Typography variant="caption">
              {product.rating} · ขายแล้ว {product.sold.toLocaleString('th-TH')}
            </Typography>
          </Box>
        </Box>
      </ButtonBase>
    </Paper>
  )
}

function ProductList({ onOpen }) {
  const [category, setCategory] = useState(shopCategories[0])
  const shown = category === shopCategories[0] ? products : products.filter((p) => p.category === category)

  return (
    <>
      <ShopHeader />
      <Box sx={{ display: 'flex', gap: 0.75, mb: 1.5, overflowX: 'auto', pb: 0.5 }}>
        {shopCategories.map((c) => (
          <Chip
            key={c}
            label={c}
            size="small"
            clickable
            color={c === category ? 'primary' : 'default'}
            variant={c === category ? 'filled' : 'outlined'}
            onClick={() => setCategory(c)}
          />
        ))}
      </Box>
      <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 1.5 }}>
        {shown.map((p) => (
          <ProductCard key={p.id} product={p} onOpen={onOpen} />
        ))}
      </Box>
    </>
  )
}

// ---------- Detail ----------

function OptionChips({ label, options, value, onChange }) {
  return (
    <Box sx={{ mt: 2 }}>
      <Typography variant="body2" sx={{ fontWeight: 500, mb: 0.75 }}>
        {label}
      </Typography>
      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.75 }}>
        {options.map((o) => (
          <Chip
            key={o}
            label={o}
            clickable
            color={o === value ? 'primary' : 'default'}
            variant={o === value ? 'filled' : 'outlined'}
            onClick={() => onChange(o)}
            sx={{ minWidth: 44 }}
          />
        ))}
      </Box>
    </Box>
  )
}

function QuantityStepper({ value, onChange }) {
  return (
    <Box sx={{ display: 'inline-flex', alignItems: 'center', border: 1, borderColor: 'divider', borderRadius: 6 }}>
      <IconButton size="small" aria-label="ลดจำนวน" disabled={value <= 1} onClick={() => onChange(value - 1)}>
        <RemoveRoundedIcon fontSize="small" />
      </IconButton>
      <Typography sx={{ width: 36, textAlign: 'center', fontWeight: 600 }} aria-live="polite">
        {value}
      </Typography>
      <IconButton size="small" aria-label="เพิ่มจำนวน" disabled={value >= MAX_QTY} onClick={() => onChange(value + 1)}>
        <AddRoundedIcon fontSize="small" />
      </IconButton>
    </Box>
  )
}

function ProductDetail({ product, onClose }) {
  const [qty, setQty] = useState(1)
  const [size, setSize] = useState(product.sizes?.[1] ?? product.sizes?.[0])
  const [color, setColor] = useState(product.colors?.[0])
  const total = product.salePrice * qty

  // The list may have been scrolled; open the detail at the top.
  const topRef = useRef(null)
  useLayoutEffect(() => {
    topRef.current?.closest('main')?.scrollTo(0, 0)
  }, [])

  return (
    <>
      <Box ref={topRef} sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mb: 1 }}>
        <IconButton size="small" aria-label="กลับไปหน้ารายการสินค้า" onClick={onClose} sx={{ ml: -0.75 }}>
          <ArrowBackIosNewRoundedIcon fontSize="small" />
        </IconButton>
        <Typography variant="body2" color="text.secondary" sx={{ flex: 1 }}>
          {product.category}
        </Typography>
      </Box>

      {/* Large image */}
      <Box sx={{ position: 'relative', borderRadius: 4, bgcolor: product.bg, aspectRatio: '1 / 1', overflow: 'hidden' }}>
        <Box
          component="img"
          src={product.image}
          alt={product.name}
          sx={{ width: '100%', height: '100%', p: 3, objectFit: 'contain', display: 'block' }}
        />
        <DiscountBadge product={product} large />
      </Box>

      <Box sx={{ mt: 2 }}>
        <Typography variant="h6" sx={{ fontWeight: 500, lineHeight: 1.3 }}>
          {product.name}
        </Typography>
        <Box sx={{ mt: 0.5, display: 'flex', alignItems: 'center', gap: 0.75 }}>
          <Rating value={product.rating} precision={0.1} readOnly size="small" />
          <Typography variant="caption" color="text.secondary">
            {product.rating} · ขายแล้ว {product.sold.toLocaleString('th-TH')} ชิ้น
          </Typography>
        </Box>
        <Box sx={{ mt: 1 }}>
          <Price price={product.price} salePrice={product.salePrice} size="large" />
          {discountPercent(product) > 0 && (
            <Typography variant="caption" sx={{ color: '#d81b60' }}>
              ประหยัด ฿{(product.price - product.salePrice).toLocaleString('th-TH')} (ราคาพิเศษสำหรับพนักงาน)
            </Typography>
          )}
        </Box>

        {product.sizes && <OptionChips label="ขนาด" options={product.sizes} value={size} onChange={setSize} />}
        {product.colors && <OptionChips label="สี" options={product.colors} value={color} onChange={setColor} />}

        <Divider sx={{ my: 2 }} />

        <Typography variant="body2" sx={{ fontWeight: 500, mb: 0.5 }}>
          รายละเอียดสินค้า
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {product.description}
        </Typography>
        <Box component="ul" sx={{ m: 0, mt: 1, p: 0, listStyle: 'none' }}>
          {product.details.map((d) => (
            <Box component="li" key={d} sx={{ display: 'flex', gap: 0.75, alignItems: 'flex-start', py: 0.25 }}>
              <CheckRoundedIcon sx={{ fontSize: 16, mt: 0.25, color: 'success.main' }} />
              <Typography variant="body2">{d}</Typography>
            </Box>
          ))}
        </Box>
        <Box
          sx={{ mt: 1.5, p: 1.25, borderRadius: 2, display: 'flex', gap: 1, alignItems: 'center', bgcolor: 'action.hover' }}
        >
          <LocalShippingRoundedIcon sx={{ fontSize: 20, color: 'primary.main' }} />
          <Typography variant="caption">รับสินค้าที่ฝ่ายสวัสดิการ หรือหักเงินเดือนได้</Typography>
        </Box>

        <Divider sx={{ my: 2 }} />

        {/* Quantity + total */}
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Box>
            <Typography variant="body2" sx={{ fontWeight: 500, mb: 0.5 }}>
              จำนวน
            </Typography>
            <QuantityStepper value={qty} onChange={setQty} />
          </Box>
          <Box sx={{ textAlign: 'right' }}>
            <Typography variant="caption" color="text.secondary">
              ราคารวม
            </Typography>
            <Typography sx={{ fontSize: 22, fontWeight: 600, color: '#d81b60', lineHeight: 1.2 }}>
              ฿{total.toLocaleString('th-TH')}
            </Typography>
          </Box>
        </Box>

        {/* Buttons are visual only for the mockup */}
        <Box sx={{ mt: 2, display: 'flex', gap: 1 }}>
          <Button
            variant="outlined"
            startIcon={<AddShoppingCartRoundedIcon />}
            sx={{ flex: 1, borderRadius: 6, py: 1.1, fontFamily: 'inherit' }}
          >
            ใส่ตะกร้า
          </Button>
          <Button
            variant="contained"
            sx={{ flex: 1, borderRadius: 6, py: 1.1, fontFamily: 'inherit', backgroundImage: blueGradient }}
          >
            สั่งซื้อเลย
          </Button>
        </Box>
      </Box>
    </>
  )
}

// ---------- Screen ----------

export default function OnlineShopScreen() {
  const [product, setProduct] = useState(null)
  return product ? (
    <ProductDetail key={product.id} product={product} onClose={() => setProduct(null)} />
  ) : (
    <ProductList onOpen={setProduct} />
  )
}
