import { NextResponse } from 'next/server'
import { RSVP_DAYS } from '@/lib/invitation-data'

const ALLOWED_DAYS = new Set<string>(RSVP_DAYS)
const NAME_MAX_LENGTH = 100
const RATE_LIMIT_WINDOW_MS = 60_000
const RATE_LIMIT_MAX_REQUESTS = 5
const RATE_LIMIT_MAX_ENTRIES = 5_000
const UPSTREAM_TIMEOUT_MS = 10_000

type RateLimitRecord = {
  count: number
  resetAt: number
}

const globalForRateLimit = globalThis as typeof globalThis & {
  rsvpRateLimits?: Map<string, RateLimitRecord>
}
const rateLimits = (globalForRateLimit.rsvpRateLimits ??= new Map<string, RateLimitRecord>())

function getClientKey(request: Request) {
  const forwardedFor = request.headers.get('x-forwarded-for')
  const firstHop = forwardedFor?.split(',')[0]?.trim()
  return firstHop || request.headers.get('x-real-ip')?.trim() || 'unknown'
}

function hitRateLimit(key: string) {
  const now = Date.now()

  if (rateLimits.size > RATE_LIMIT_MAX_ENTRIES) {
    for (const [entryKey, record] of rateLimits) {
      if (record.resetAt <= now) rateLimits.delete(entryKey)
    }
  }

  const record = rateLimits.get(key)
  if (!record || record.resetAt <= now) {
    rateLimits.set(key, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS })
    return { limited: false, retryAfterSeconds: 0 }
  }

  record.count += 1
  if (record.count > RATE_LIMIT_MAX_REQUESTS) {
    return {
      limited: true,
      retryAfterSeconds: Math.max(1, Math.ceil((record.resetAt - now) / 1000)),
    }
  }

  return { limited: false, retryAfterSeconds: 0 }
}

function badRequest(error: string) {
  return NextResponse.json({ error }, { status: 400 })
}

export async function POST(request: Request) {
  const rateLimit = hitRateLimit(getClientKey(request))
  if (rateLimit.limited) {
    return NextResponse.json(
      { error: 'Too many RSVP attempts. Please try again in a moment.' },
      { status: 429, headers: { 'Retry-After': String(rateLimit.retryAfterSeconds) } },
    )
  }

  let payload: unknown
  try {
    payload = await request.json()
  } catch {
    return badRequest('Invalid request body.')
  }

  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
    return badRequest('Invalid request body.')
  }

  const { name, days, website } = payload as Record<string, unknown>

  // Honeypot: respond as if it succeeded so bots get no signal that they were caught.
  if (typeof website === 'string' && website.trim().length > 0) {
    return NextResponse.json({ ok: true })
  }

  if (typeof name !== 'string') {
    return badRequest('Please enter your name.')
  }

  const trimmedName = name.trim()
  if (trimmedName.length === 0 || trimmedName.length > NAME_MAX_LENGTH) {
    return badRequest('Please enter your name (up to 100 characters).')
  }

  if (typeof days !== 'string' || !ALLOWED_DAYS.has(days)) {
    return badRequest('Please select one of the available days.')
  }

  const scriptUrl = process.env.RSVP_SCRIPT_URL?.trim()
  if (!scriptUrl) {
    console.error('[rsvp] RSVP_SCRIPT_URL is not configured')
    return NextResponse.json(
      { error: 'RSVPs are temporarily unavailable.' },
      { status: 503 },
    )
  }

  try {
    const upstream = await fetch(scriptUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: trimmedName, days }),
      redirect: 'follow',
      cache: 'no-store',
      signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS),
    })
    const responseText = await upstream.text()

    console.log('[rsvp] Upstream status:', upstream.status)
    console.log('[rsvp] Final URL:', upstream.url)
    console.log('[rsvp] Response:', responseText)

    if (!upstream.ok) {
      return NextResponse.json(
        { error: 'We could not save your RSVP right now.' },
        { status: 502 },
      )
    }

    let result

    try {
      result = JSON.parse(responseText)
    } catch {
      console.error('[rsvp] Invalid response from Google Apps Script')
      return NextResponse.json(
        { error: 'Invalid response from RSVP service.' },
        { status: 502 },
      )
    }

    if (result.ok !== true) {
      console.error('[rsvp] Google Apps Script rejected the RSVP:', result)
      return NextResponse.json(
        { error: 'RSVP was not saved.' },
        { status: 502 },
      )
    }

    return NextResponse.json({ ok: true })

    return NextResponse.json({ ok: true })
  } catch (error) {
    console.error('[rsvp] Failed to forward RSVP', error)
    return NextResponse.json(
      { error: 'We could not save your RSVP right now.' },
      { status: 502 },
    )
  }
}
