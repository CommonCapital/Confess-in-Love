export interface Theme {
  id: string
  name: string
  background: string
  textColor: string
  particleType: 'petals' | 'stars' | 'sparkles'
  className?: string
}

export const themes: Theme[] = [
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
  { id: 'champagne', name: 'Champagne Toast', background: 'var(--background)', textColor: 'white', particleType: 'sparkles', className: 'theme-champagne aura-bg' },
  { id: 'mint', name: 'Frosted Mint', background: 'var(--background)', textColor: 'white', particleType: 'stars', className: 'theme-mint aura-bg' },
  { id: 'solar', name: 'Solar Flare', background: 'var(--background)', textColor: 'white', particleType: 'sparkles', className: 'theme-solar aura-bg' },
  { id: 'indigo', name: 'Indigo Twilight', background: 'var(--background)', textColor: 'white', particleType: 'stars', className: 'theme-indigo aura-bg' },
  { id: 'peach', name: 'Peachy Keen', background: 'var(--background)', textColor: 'white', particleType: 'petals', className: 'theme-peach aura-bg' },
  { id: 'arctic', name: 'Arctic Ice', background: 'var(--background)', textColor: 'white', particleType: 'stars', className: 'theme-arctic aura-bg' },
  { id: 'autumn', name: 'Autumn Leaf', background: 'var(--background)', textColor: 'white', particleType: 'petals', className: 'theme-autumn aura-bg' },
  { id: 'violet', name: 'Electric Violet', background: 'var(--background)', textColor: 'white', particleType: 'sparkles', className: 'theme-violet aura-bg' },
  { id: 'desert', name: 'Desert Sand', background: 'var(--background)', textColor: 'white', particleType: 'stars', className: 'theme-desert aura-bg' },
  { id: 'storm', name: 'Stormy Sky', background: 'var(--background)', textColor: 'white', particleType: 'stars', className: 'theme-storm aura-bg' },
  { id: 'lime', name: 'Limelight', background: 'var(--background)', textColor: 'white', particleType: 'sparkles', className: 'theme-lime aura-bg' },
  { id: 'cyber', name: 'Cyberpunk', background: 'var(--background)', textColor: 'white', particleType: 'stars', className: 'theme-cyber aura-bg' },
  { id: 'mono', name: 'Monochrome', background: 'var(--background)', textColor: 'white', particleType: 'sparkles', className: 'theme-mono aura-bg' },
]

export const getTheme = (id: string): Theme => {
  return themes.find((t) => t.id === id) || themes[0]
}
