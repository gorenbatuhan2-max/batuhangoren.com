/**
 * Google Analytics'e olay gönderir. gtag yalnızca üretimde yüklendiği için
 * geliştirme ortamında sessizce hiçbir şey yapmaz.
 *
 * Buradaki olay adları GA4'te "Önemli etkinlik" (key event) olarak işaretlenir;
 * adları değiştirirsen GA yönetim panelindeki işaretleri de güncellemen gerekir.
 */
export type IletisimOlayi =
  | 'telefon_tiklama'
  | 'whatsapp_tiklama'
  | 'eposta_tiklama'
  | 'yol_tarifi_tiklama'
  | 'form_gonderimi'

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void
  }
}

export function olayGonder(ad: IletisimOlayi, parametreler: Record<string, string> = {}) {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') return
  window.gtag('event', ad, { sayfa: window.location.pathname, ...parametreler })
}

/** Bir bağlantı adresinin hangi iletişim kanalına gittiğini bulur. */
export function baglantiOlayi(href: string): IletisimOlayi | null {
  if (href.startsWith('tel:')) return 'telefon_tiklama'
  if (href.startsWith('mailto:')) return 'eposta_tiklama'
  if (/^https?:\/\/(wa\.me|api\.whatsapp\.com)\//.test(href)) return 'whatsapp_tiklama'
  if (/^https?:\/\/(www\.)?google\.[a-z.]+\/maps|^https?:\/\/maps\.(google|app\.goo)\./.test(href))
    return 'yol_tarifi_tiklama'
  return null
}
