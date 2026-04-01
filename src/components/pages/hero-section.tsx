
'use client'
import React from 'react'
import { Button } from '../ui/button'
import { useTranslations } from 'next-intl' 

export default function HeroSection() {
  const t = useTranslations('HeroSection'); 

  return (
    <section className="relative w-full overflow-hidden h-[45vh] sm:h-[80vh] md:h-[85vh] lg:h-screen">
      <video
        src="/videoplayback.mp4"
        muted
        autoPlay
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover object-center -z-10 pointer-events-none"
      />

      <div className="absolute inset-0 bg-black/50 -z-10 pointer-events-none" />

      <div className="relative z-10 flex flex-col items-center justify-center text-center h-full px-4">
        
        <h1 className="text-white font-bold leading-tight font-poppins text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl">
        
          {t.rich('title', {
            accent: (chunks) => <span className="text-brand-accent">{chunks}</span>
          })}
        </h1>

        <p className="mt-3 text-gray-200 max-w-xl text-sm sm:text-base md:text-lg">
          {t('description')}
        </p>

        <div className="mt-6 flex gap-4 flex-wrap justify-center">
          <Button className="px-6 py-2 bg-brand-accent text-white rounded-full font-medium hover:bg-white hover:text-black transition">
            {t('getStarted')}
          </Button>

          <Button className="px-6 py-2 border bg-brand-primary text-white rounded-full font-medium hover:bg-white hover:text-black transition">
            {t('learnMore')}
          </Button>
        </div>
      </div>
    </section>
  )
}
