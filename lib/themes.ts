// lib/themes.ts
export const THEMES = [
  {
    id:         'rose-petals',
    name:       'Rose petals',
    background: 'linear-gradient(135deg, #ff9a9e 0%, #fad0c4 50%, #ffecd2 100%)',
    textColor:  '#7b2d3e',
    particles:  { type: 'petals' as const, count: 18 },
    fontFamily: 'var(--font-fraunces)',
  },
  {
    id:         'midnight-stars',
    name:       'Midnight stars',
    background: 'linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%)',
    textColor:  '#f0e6ff',
    particles:  { type: 'stars' as const, count: 40 },
    fontFamily: 'var(--font-cormorant)',
  },
  {
    id:         'noir-luxury',
    name:       'Midnight Noir',
    background: 'radial-gradient(circle at center, #1a1a1a 0%, #000000 100%)',
    textColor:  '#d4af37', // Gold
    particles:  { type: 'sparkles' as const, count: 15 },
    fontFamily: 'var(--font-cormorant)',
  },
  {
    id:         'vaporwave',
    name:       'Vaporwave Dreams',
    background: 'linear-gradient(45deg, #ff00cc 0%, #3333ff 100%)',
    textColor:  '#00ffff',
    particles:  { type: 'sparkles' as const, count: 30 },
    fontFamily: 'var(--font-syne)',
  },
  {
    id:         'old-letter',
    name:       'Vintage Letter',
    background: 'linear-gradient(to bottom, #fdfcf0 0%, #f1efe0 100%)',
    textColor:  '#2c1810',
    particles:  null,
    fontFamily: 'var(--font-fraunces)',
    texture:    'paper',
  },
  {
    id:         'aurora-borealis',
    name:       'Aurora',
    background: 'linear-gradient(135deg, #004d40 0%, #00acc1 50%, #7e57c2 100%)',
    textColor:  '#e0f7fa',
    particles:  { type: 'sparkles' as const, count: 20 },
    fontFamily: 'var(--font-syne)',
  },
  {
    id:         'minimalist-zen',
    name:       'Minimalist Zen',
    background: '#ffffff',
    textColor:  '#1a1a1a',
    particles:  null,
    fontFamily: 'var(--font-cormorant)',
  },
  {
    id:         'cyber-pulse',
    name:       'Cyber Pulse',
    background: '#0a0a0a',
    textColor:  '#39ff14', // Neon Green
    particles:  { type: 'sparkles' as const, count: 40 },
    fontFamily: 'var(--font-space-mono)',
  }
] as const

export type ThemeId = typeof THEMES[number]['id']
export type Theme   = typeof THEMES[number]

export const getTheme = (id: string): Theme =>
  THEMES.find(t => t.id === id) ?? THEMES[0]
