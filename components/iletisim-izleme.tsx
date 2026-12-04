'use client'

import { useEffect } from 'react'
import { baglantiOlayi, olayGonder } from '@/lib/analytics'

/**
 * Sitedeki tüm telefon, WhatsApp, e-posta ve harita bağlantılarına tıklanmasını
 * tek bir dinleyiciyle yakalar; her bileşene ayrı ayrı izleme eklemek gerekmez.
 */
export function IletisimIzleme() {
  useEffect(() => {
    function tikla(e: MouseEvent) {
      const a = (e.target as Element | null)?.closest?.('a[href]')
      if (!a) return
      const href = a.getAttribute('href') ?? ''
      const olay = baglantiOlayi(href)
      if (olay) olayGonder(olay, { baglanti: href.slice(0, 100) })
    }
    // Yakalama evresinde dinle: bağlantı sayfadan ayrılsa da olay önce gider.
    document.addEventListener('click', tikla, true)
    return () => document.removeEventListener('click', tikla, true)
  }, [])

  return null
}
