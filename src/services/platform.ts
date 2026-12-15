import { supabase } from '../supabaseClient'

// Bridge unico per Storage, Notifiche, Condivisione e Calendario.
// Quando passerai a Capacitor (iOS / Android nativi), aggiornerai solo questo file.

export const isNativeApp = () =>
  typeof window !== 'undefined' && Boolean((window as any).Capacitor?.isNativePlatform?.())

export const storage = {
  get(key: string): string | null {
    try {
      return localStorage.getItem(key)
    } catch {
      return null
    }
  },
  set(key: string, value: string) {
    try {
      localStorage.setItem(key, value)
    } catch {
      // ignore
    }
  },
  remove(key: string) {
    try {
      localStorage.removeItem(key)
    } catch {
      // ignore
    }
  },
  getJson<T>(key: string, fallback: T): T {
    try {
      const raw = localStorage.getItem(key)
      return raw ? (JSON.parse(raw) as T) : fallback
    } catch {
      return fallback
    }
  },
  setJson(key: string, value: unknown) {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch {
      // ignore
    }
  },
}

export function getNotifyPermission(): string {
  if (typeof Notification === 'undefined') return 'unsupported'
  return Notification.permission
}

export async function requestNotifyPermission(): Promise<string> {
  if (typeof Notification === 'undefined') return 'unsupported'
  return await Notification.requestPermission()
}

export async function sendAppNotification(title: string, body: string, onClick?: () => void) {
  if (typeof Notification === 'undefined' || Notification.permission !== 'granted') return
  try {
    if ('serviceWorker' in navigator) {
      const reg = await navigator.serviceWorker.getRegistration()
      if (reg && 'showNotification' in reg) {
        await reg.showNotification(title, {
          body,
          icon: '/logo.png',
          badge: '/logo.png',
          tag: 'bananometro-checkin',
          renotify: true,
        } as NotificationOptions)
        return
      }
    }
  } catch {
    // Fallback
  }
  const n = new Notification(title, { body, icon: '/logo.png' })
  if (onClick) {
    n.onclick = () => {
      window.focus()
      onClick()
    }
  }
}

function urlBase64ToUint8Array(base64String: string) {
  const padding = '='.repeat((4 - (base64String.length % 4)) % 4)
  const base64 = (base64String + padding).replace(/-/g, '+').replace(/_/g, '/')
  const rawData = atob(base64)
  return Uint8Array.from([...rawData].map((char) => char.charCodeAt(0)))
}

export async function subscribeDeviceToWebPush(
  userId: string
): Promise<{ ok: boolean; reason?: string }> {
  const vapidPublicKey = (import.meta.env.VITE_VAPID_PUBLIC_KEY || '').trim()
  if (!vapidPublicKey) {
    return { ok: false, reason: 'Manca VITE_VAPID_PUBLIC_KEY nella build (fai Redeploy su Vercel)' }
  }
  if (!('serviceWorker' in navigator)) {
    return { ok: false, reason: 'Service Worker non supportato' }
  }
  if (!('PushManager' in window)) {
    return { ok: false, reason: 'Apri l’app dall’icona sulla Home per le Push' }
  }

  try {
    const reg = await navigator.serviceWorker.ready
    let sub = await reg.pushManager.getSubscription()
    if (!sub) {
      sub = await reg.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey: urlBase64ToUint8Array(vapidPublicKey),
      })
    }

    const json = sub.toJSON()
    if (!json.endpoint || !json.keys?.p256dh || !json.keys?.auth) {
      return { ok: false, reason: 'Token Push incompleto dal dispositivo' }
    }

    const { error } = await supabase.from('push_subscriptions').upsert(
      {
        user_id: userId,
        endpoint: json.endpoint,
        p256dh: json.keys.p256dh,
        auth: json.keys.auth,
      },
      { onConflict: 'user_id,endpoint' }
    )

    if (error) {
      return { ok: false, reason: `Errore DB: ${error.message}` }
    }

    return { ok: true }
  } catch (err: any) {
    return { ok: false, reason: err?.message || 'Errore registrazione Push' }
  }
}
export async function unsubscribeDeviceFromWebPush(userId: string): Promise<void> {
  try {
    if ('serviceWorker' in navigator) {
      const reg = await navigator.serviceWorker.getRegistration()
      const sub = await reg?.pushManager?.getSubscription()
      if (sub) {
        const endpoint = sub.endpoint
        await sub.unsubscribe()
        await supabase
          .from('push_subscriptions')
          .delete()
          .eq('user_id', userId)
          .eq('endpoint', endpoint)
      }
    }
  } catch {
    // Ignora eventuali errori di disiscrizione locale
  }
}

export async function shareOrCopyInvite(title: string, text: string, url: string): Promise<'shared' | 'copied'> {
  if (typeof navigator !== 'undefined' && navigator.share && isNativeApp()) {
    try {
      await navigator.share({ title, text, url })
      return 'shared'
    } catch {
      // fallback clipboard
    }
  }
  await navigator.clipboard.writeText(`${text}\nLink: ${url}`)
  return 'copied'
}

export function openDailyCalendarReminder(timeStr = '08:30', originUrl = window.location.origin) {
  const [hh, mm] = timeStr.split(':')
  const now = new Date()
  const pad = (n: number | string) => String(n).padStart(2, '0')
  const datePart = `${now.getFullYear()}${pad(now.getMonth() + 1)}${pad(now.getDate())}`
  const startTime = `${datePart}T${pad(hh)}${pad(mm)}00`
  const endMin = Math.min(59, Number(mm) + 10)
  const endTime = `${datePart}T${pad(hh)}${pad(endMin)}00`

  const icsContent = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Bananometro//Checkin//IT',
    'BEGIN:VEVENT',
    `UID:bananometro-daily-${Date.now()}@bananometro`,
    `DTSTAMP:${datePart}T000000Z`,
    `DTSTART:${startTime}`,
    `DTEND:${endTime}`,
    'RRULE:FREQ=DAILY',
    'SUMMARY:🍌 Check-in Bananometro: quante banane hai oggi?',
    `DESCRIPTION:Apri Bananometro (${originUrl}) e segna le tue banane di oggi!`,
    'BEGIN:VALARM',
    'TRIGGER:-PT0M',
    'ACTION:DISPLAY',
    'DESCRIPTION:🍌 Check-in Bananometro!',
    'END:VALARM',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n')

  const dataUri = `data:text/calendar;charset=utf-8,${encodeURIComponent(icsContent)}`
  window.open(dataUri, '_blank')
}