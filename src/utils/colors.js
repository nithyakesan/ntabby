export const PASTEL_PALETTE = [
  '#B5EAD7', // mint green
  '#C7CEEA', // lavender
  '#FFDAC1', // peach
  '#FFB7B2', // salmon pink
  '#E2D5F8', // soft purple
  '#FFF4B8', // butter yellow
  '#B5D5EA', // sky blue
  '#F8D5E2', // blush pink
  '#D5EAB5', // light lime
  '#EAD5B5', // warm sand
]

function hexToHsl(hex) {
  let r = parseInt(hex.slice(1, 3), 16) / 255
  let g = parseInt(hex.slice(3, 5), 16) / 255
  let b = parseInt(hex.slice(5, 7), 16) / 255
  const max = Math.max(r, g, b), min = Math.min(r, g, b)
  let h, s, l = (max + min) / 2
  if (max === min) {
    h = s = 0
  } else {
    const d = max - min
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min)
    switch (max) {
      case r: h = ((g - b) / d + (g < b ? 6 : 0)) / 6; break
      case g: h = ((b - r) / d + 2) / 6; break
      case b: h = ((r - g) / d + 4) / 6; break
    }
  }
  return { h: h * 360, s: s * 100, l: l * 100 }
}

function hslToHex(h, s, l) {
  h /= 360; s /= 100; l /= 100
  let r, g, b
  if (s === 0) {
    r = g = b = l
  } else {
    const hue2rgb = (p, q, t) => {
      if (t < 0) t += 1
      if (t > 1) t -= 1
      if (t < 1/6) return p + (q - p) * 6 * t
      if (t < 1/2) return q
      if (t < 2/3) return p + (q - p) * (2/3 - t) * 6
      return p
    }
    const q = l < 0.5 ? l * (1 + s) : l + s - l * s
    const p = 2 * l - q
    r = hue2rgb(p, q, h + 1/3)
    g = hue2rgb(p, q, h)
    b = hue2rgb(p, q, h - 1/3)
  }
  const toHex = x => Math.round(x * 255).toString(16).padStart(2, '0')
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`
}

// Returns shades for Level 2 tabs: first is darkest, each subsequent is lighter
export function generateShades(baseHex, count) {
  const { h, s, l } = hexToHsl(baseHex)
  return Array.from({ length: count }, (_, i) => {
    // Start darker (-12%) and step +4% lighter per tab
    const newL = Math.min(94, Math.max(40, l - 12 + i * 4))
    return hslToHex(h, s, newL)
  })
}

// Pick a color from the palette not already used
export function pickNextColor(usedColors) {
  const used = new Set(usedColors)
  return PASTEL_PALETTE.find(c => !used.has(c)) || PASTEL_PALETTE[usedColors.length % PASTEL_PALETTE.length]
}

// Derive a readable text color (dark vs light) from background
export function textColor(bgHex) {
  const { l } = hexToHsl(bgHex)
  return l > 60 ? '#4a4a4a' : '#ffffff'
}

// Slightly darker version of a color for active tab border/accent
export function darkenColor(hex, amount = 15) {
  const { h, s, l } = hexToHsl(hex)
  return hslToHex(h, s, Math.max(20, l - amount))
}
