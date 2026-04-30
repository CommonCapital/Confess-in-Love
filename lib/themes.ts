export interface Theme {
  id: string
  name: string
  background: string
  textColor: string
  particleType: 'petals' | 'stars' | 'sparkles'
  className?: string
  isLight?: boolean
}

export const themes: Theme[] = [
  { id: 'classic', name: 'Classic Letter', background: '#ffffff', textColor: '#1a1a1a', particleType: 'petals', className: 'theme-classic is-light', isLight: true },
  { id: 'silk', name: 'Silk White', background: '#f8f9fa', textColor: '#212529', particleType: 'sparkles', className: 'theme-silk is-light', isLight: true },
  { id: 'cream', name: 'Warm Cream', background: '#fdfbf7', textColor: '#2c1810', particleType: 'petals', className: 'theme-cream is-light', isLight: true },
  { id: 'mint-light', name: 'Mint Fresh', background: '#f0fff4', textColor: '#065f46', particleType: 'petals', className: 'theme-mint-light is-light', isLight: true },
  { id: 'sky', name: 'Morning Sky', background: '#f0f9ff', textColor: '#075985', particleType: 'stars', className: 'theme-sky is-light', isLight: true },
  { id: 'rose-light', name: 'Blush Pink', background: '#fff1f2', textColor: '#9f1239', particleType: 'petals', className: 'theme-rose-light is-light', isLight: true },
  { id: 'lavender-light', name: 'Soft Lavender', background: '#f5f3ff', textColor: '#5b21b6', particleType: 'sparkles', className: 'theme-lavender-light is-light', isLight: true },
  { id: 'lemon', name: 'Lemon Sorbet', background: '#fefce8', textColor: '#854d0e', particleType: 'sparkles', className: 'theme-lemon is-light', isLight: true },
  { id: 'peach-light', name: 'Soft Peach', background: '#fff7ed', textColor: '#9a3412', particleType: 'petals', className: 'theme-peach-light is-light', isLight: true },
  { id: 'pearl', name: 'Oyster Pearl', background: '#f1f5f9', textColor: '#1e293b', particleType: 'stars', className: 'theme-pearl is-light', isLight: true },
  { id: 'sage', name: 'Sage Garden', background: '#f1f5f1', textColor: '#166534', particleType: 'petals', className: 'theme-sage is-light', isLight: true },
  { id: 'sand', name: 'Desert Breeze', background: '#fffcf2', textColor: '#403d39', particleType: 'stars', className: 'theme-sand is-light', isLight: true },
  
  { id: 'rose', name: 'Rose Aura', background: 'var(--background)', textColor: 'white', particleType: 'petals', className: 'theme-rose aura-bg' },
  { id: 'gold', name: 'Golden Hour', background: 'var(--background)', textColor: 'white', particleType: 'sparkles', className: 'theme-gold aura-bg' },
  { id: 'burgundy', name: 'Burgundy Noir', background: 'var(--background)', textColor: 'white', particleType: 'sparkles', className: 'theme-burgundy aura-bg' },
  { id: 'emerald', name: 'Emerald Forest', background: 'var(--background)', textColor: 'white', particleType: 'petals', className: 'theme-emerald aura-bg' },
  { id: 'ocean', name: 'Deep Ocean', background: 'var(--background)', textColor: 'white', particleType: 'stars', className: 'theme-ocean aura-bg' },
  { id: 'lavender', name: 'Lavender Mist', background: 'var(--background)', textColor: 'white', particleType: 'sparkles', className: 'theme-lavender aura-bg' },
  { id: 'midnight', name: 'Midnight Neon', background: 'var(--background)', textColor: 'white', particleType: 'stars', className: 'theme-midnight aura-bg' },
  { id: 'sunset', name: 'Sunset Silk', background: 'var(--background)', textColor: 'white', particleType: 'sparkles', className: 'theme-sunset aura-bg' },
  { id: 'matcha', name: 'Matcha Zen', background: 'var(--background)', textColor: 'white', particleType: 'petals', className: 'theme-matcha aura-bg' },
  { id: 'ruby', name: 'Ruby Velvet', background: 'var(--background)', textColor: 'white', particleType: 'sparkles', className: 'theme-ruby aura-bg' },
  { id: 'sapphire', name: 'Sapphire Night', background: 'var(--background)', textColor: 'white', particleType: 'stars', className: 'theme-sapphire aura-bg' },
  { id: 'cyber', name: 'Cyberpunk', background: 'var(--background)', textColor: 'white', particleType: 'stars', className: 'theme-cyber aura-bg' },
]

export const getTheme = (id: string): Theme => {
  return themes.find((t) => t.id === id) || themes[0]
}
