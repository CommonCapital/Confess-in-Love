'use client'

import { type Theme } from '@/lib/themes'
import { motion } from 'framer-motion'
import dynamic from 'next/dynamic'

const ParticleCanvas = dynamic(() => import('../editor/ParticleCanvas'), { ssr: false })

interface ConfessionCardProps {
  message: string
  senderName?: string | null
  theme: Theme
  animate?: boolean
  fontFamily?: string
}

export default function ConfessionCard({
  message,
  senderName,
  theme,
  animate = true,
  fontFamily,
}: ConfessionCardProps) {
  const containerStyle = {
    background: theme.background.includes('var') ? undefined : theme.background,
    color: theme.textColor.includes('var') ? undefined : theme.textColor,
    fontFamily: 'var(--font-jakarta)',
  }

  const messageFont = (() => {
    if (fontFamily === 'sans') return 'var(--font-jakarta)'
    if (fontFamily === 'playfair') return 'var(--font-serif-playfair)'
    if (fontFamily === 'garamond') return 'var(--font-serif-garamond)'
    if (fontFamily === 'lora') return 'var(--font-serif-lora)'
    return 'var(--font-serif-instrument)'
  })()


  return (
    <div 
      className={`relative flex h-full min-h-screen w-full flex-col items-center justify-center overflow-hidden p-8 text-center sm:p-12 md:p-16 lg:p-24 ${
        theme.className || ''
      } ${
        'texture' in theme && theme.texture === 'paper' ? 'texture-paper' : ''
      }`}
      style={containerStyle}
    >
      {theme.particleType && (
        <ParticleCanvas type={theme.particleType} count={20} isLight={theme.isLight} />
      )}



      <motion.div
        initial={animate ? { opacity: 0, y: 20 } : { opacity: 1, y: 0 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut', delay: 0.3 }}
        className="relative z-10 max-w-4xl"
      >
        <p 
          className={`text-xs font-black uppercase tracking-[0.4em] mb-12 ${theme.isLight ? 'text-black/30' : 'text-white/40'}`}
        >
          💌 A whisper for you
        </p>


        
        <h2 
          className={`text-4xl font-normal leading-[1.2] sm:text-5xl md:text-6xl lg:text-7xl tracking-tight ${theme.isLight ? 'text-black/80' : 'text-white/90'}`}
          style={{ fontFamily: messageFont }}
        >
          {message || "Your message will appear here..."}
        </h2>



        {senderName && (
          <p className={`mt-16 text-2xl font-medium italic sm:text-3xl tracking-wide ${theme.isLight ? 'text-black/60' : 'text-white/70'}`}>
            — {senderName}
          </p>
        )}
      </motion.div>
    </div>
  )
}
