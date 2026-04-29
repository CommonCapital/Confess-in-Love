// lib/rate-limit.ts

const cache = new Map<string, { count: number; expires: number }>()

export function rateLimit(ip: string, limit: number, windowMs: number) {
  const now = Date.now()
  const key = `${ip}`
  const record = cache.get(key)

  if (!record || now > record.expires) {
    cache.set(key, { count: 1, expires: now + windowMs })
    return true
  }

  if (record.count >= limit) {
    return false
  }

  record.count++
  return true
}
