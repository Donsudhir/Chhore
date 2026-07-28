const STORAGE_KEY = 'chhore.waitlist'
const COUNT_KEY = 'chhore.waitlist.count'

export type WaitlistEntry = {
  email: string
  joinedAt: string
}

function readEntries(): WaitlistEntry[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw) as WaitlistEntry[]
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export function getWaitlistCount(seed: number): number {
  try {
    const stored = localStorage.getItem(COUNT_KEY)
    if (stored) {
      const n = Number(stored)
      if (!Number.isNaN(n) && n >= seed) return n
    }
  } catch {
    /* ignore */
  }
  return seed
}

export function hasJoined(email: string): boolean {
  const normalized = email.trim().toLowerCase()
  return readEntries().some((e) => e.email === normalized)
}

export async function joinWaitlist(email: string, seed: number): Promise<{ count: number }> {
  const normalized = email.trim().toLowerCase()
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalized)) {
    throw new Error('invalid')
  }

  const formspreeId = import.meta.env.VITE_FORMSPREE_ID as string | undefined
  if (formspreeId) {
    const res = await fetch(`https://formspree.io/f/${formspreeId}`, {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email: normalized, source: 'chhore-threshold' }),
    })
    if (!res.ok) throw new Error('generic')
  }

  const entries = readEntries()
  const already = entries.some((e) => e.email === normalized)
  if (!already) {
    entries.push({ email: normalized, joinedAt: new Date().toISOString() })
    localStorage.setItem(STORAGE_KEY, JSON.stringify(entries))
  }

  let count = getWaitlistCount(seed)
  if (!already) {
    count += 1
    localStorage.setItem(COUNT_KEY, String(count))
  }

  return { count }
}
