import type { Env } from './types'

export function isAuthenticated(request: Request, env: Env): boolean {
  const auth = request.headers.get('Authorization') ?? ''
  if (!auth.startsWith('Bearer ')) return false
  const token = auth.slice(7).trim()
  return timingSafeEqual(token, (env.API_SECRET ?? '').trim())
}

/**
 * Compares two strings without returning early on the first differing byte. It always walks
 * the longer of the two, so the time depends on the secret's length at most, never on how
 * much of a guess is right. An empty secret never matches (an unset API_SECRET must not
 * let an empty token through).
 */
export function timingSafeEqual(a: string, b: string): boolean {
  if (b.length === 0) return false
  const enc = new TextEncoder()
  const x = enc.encode(a)
  const y = enc.encode(b)
  const len = Math.max(x.length, y.length)
  let diff = x.length ^ y.length
  for (let i = 0; i < len; i++) diff |= (x[i] ?? 0) ^ (y[i] ?? 0)
  return diff === 0
}

export function unauthorized(): Response {
  return new Response(JSON.stringify({ error: 'Unauthorized' }), {
    status: 401,
    headers: { 'Content-Type': 'application/json' },
  })
}

export function forbidden(): Response {
  return new Response(JSON.stringify({ error: 'Forbidden' }), {
    status: 403,
    headers: { 'Content-Type': 'application/json' },
  })
}
