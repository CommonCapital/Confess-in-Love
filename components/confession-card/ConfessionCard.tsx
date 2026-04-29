'use client'

import { type Theme } from '@/lib/themes'
import { motion } from 'framer-motion'
import dynamic from 'next/dynamic'

const ParticleCanvas = dynamic(() => import('../editor/ParticleCanvas'), { ssr: false })

interface ConfessionCardProps {
  message: string
  senderName: string | null
  theme: Theme
  fontFamily: string
  animate?: boolean
}

export default function ConfessionCard({
  message,
  senderName,
  theme,
  fontFamily: fontOverride,
  animate = false,
}: ConfessionCardProps) {
  const containerStyle = {
    background: theme.background,
    color: theme.textColor,
    fontFamily: fontOverride === 'serif' ? 'var(--font-fraunces)' : 
                fontOverride === 'mono' ? 'var(--font-space-mono)' : 
                fontOverride === 'sans' ? 'var(--font-syne)' : 
                fontOverride === 'elegant' ? 'var(--font-cormorant)' : theme.fontFamily,
  }

  return (
    <div 
      className={`relative flex h-full w-full flex-col items-center justify-center overflow-hidden p-8 text-center sm:p-12 md:p-16 lg:p-24 ${
        'texture' in theme && theme.texture === 'paper' ? 'texture-paper' : ''
      }`}
      style={containerStyle}
    >
      {/* Texture Overlays */}
      {'texture' in theme && theme.texture === 'paper' && (
        <div className="absolute inset-0 z-0 opacity-40 pointer-events-none mix-blend-multiply" 
             style={{ backgroundImage: 'url("https://www.transparenttextures.com/patterns/natural-paper.png")' }} />
      )}
      
      {theme.id === 'vaporwave' && (
        <div className="absolute inset-0 z-0 opacity-10 pointer-events-none" 
             style={{ backgroundImage: 'url("https://www.transparenttextures.com/patterns/skulls.png")' }} />
      )}
      {theme.particles && (
        <ParticleCanvas type={theme.particles.type} count={theme.particles.count} />
      )}

      <motion.div
        initial={animate ? { opacity: 0, y: 20 } : { opacity: 1, y: 0 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut', delay: 0.3 }}
        className="relative z-10 max-w-4xl"
      >
        <p 
          className="text-xs font-black uppercase tracking-[0.3em] opacity-50 mb-12"
          style={{ fontFamily: 'var(--font-syne)' }}
        >
          💌 A confession for you
        </p>
        
        <h2 className="text-3xl font-medium leading-[1.4] sm:text-4xl md:text-5xl lg:text-6xl tracking-tight">
          {message || "Your message will appear here..."}
        </h2>

        {senderName && (
          <p className="mt-12 text-xl font-medium opacity-70 italic sm:text-2xl">
            — {senderName}
          </p>
        )}
      </motion.div>
    </div>
  )
}
