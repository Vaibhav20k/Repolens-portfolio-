// Server-side OpenRouter proxy for the portfolio terminal.
// The API key lives only in the server environment (OPENROUTER_API_KEY, no VITE_ prefix),
// so it never reaches the browser bundle. Used by api/chat.js on Vercel and by the Vite dev server.
// The leading underscore keeps Vercel from exposing this file as its own route.

import { Readable } from 'node:stream'

const UPSTREAM = 'https://openrouter.ai/api/v1/chat/completions'
const DEFAULT_CHAT_MODEL = 'nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free'
const CLASSIFIER_MODEL = 'openrouter/free'

const LIMITS = {
  messages: 30,         // messages per request
  chars: 30000,         // total characters per request
  bodyBytes: 200000,    // raw request body
  windowMs: 10 * 60 * 1000,
  perWindow: 30,        // requests per IP per window (one question = 2 requests)
}

// Best-effort limiter: memory is per serverless instance, so treat it as a speed bump, not a guarantee.
const hits = new Map()
function rateLimited(ip) {
  const now = Date.now()
  const rec = hits.get(ip)
  if (!rec || now > rec.reset) {
    hits.set(ip, { count: 1, reset: now + LIMITS.windowMs })
    if (hits.size > 5000) for (const [k, v] of hits) if (now > v.reset) hits.delete(k)
    return false
  }
  rec.count += 1
  return rec.count > LIMITS.perWindow
}

const clientIp = (req) =>
  (req.headers['x-forwarded-for'] || '').split(',')[0].trim() || req.socket?.remoteAddress || 'unknown'

function send(res, status, obj) {
  res.statusCode = status
  res.setHeader('Content-Type', 'application/json')
  res.setHeader('Cache-Control', 'no-store')
  res.end(JSON.stringify(obj))
}

async function readJson(req) {
  if (req.body !== undefined && req.body !== null) {
    return typeof req.body === 'string' ? JSON.parse(req.body) : req.body
  }
  let size = 0
  const chunks = []
  for await (const c of req) {
    size += c.length
    if (size > LIMITS.bodyBytes) throw new Error('too large')
    chunks.push(c)
  }
  return JSON.parse(Buffer.concat(chunks).toString('utf8'))
}

function validMessages(messages) {
  if (!Array.isArray(messages) || messages.length === 0 || messages.length > LIMITS.messages) return false
  let chars = 0
  for (const m of messages) {
    if (!m || typeof m.content !== 'string' || !['system', 'user', 'assistant'].includes(m.role)) return false
    chars += m.content.length
  }
  return chars <= LIMITS.chars
}

export async function handleChat(req, res, env) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return send(res, 405, { error: 'Method not allowed' })
  }

  const key = env.OPENROUTER_API_KEY
  if (!key) return send(res, 503, { error: 'AI is not configured on the server.' })

  // Same-origin only: a page on another site cannot use this endpoint from a browser.
  const origin = req.headers.origin
  if (origin) {
    let host = ''
    try { host = new URL(origin).host } catch { /* fall through */ }
    if (host !== req.headers.host) return send(res, 403, { error: 'Forbidden' })
  }

  if (rateLimited(clientIp(req))) {
    return send(res, 429, { error: 'Too many questions. Please try again in a few minutes.' })
  }

  let body
  try { body = await readJson(req) } catch { return send(res, 400, { error: 'Invalid request' }) }
  const { kind, messages } = body || {}
  if ((kind !== 'chat' && kind !== 'classify') || !validMessages(messages)) {
    return send(res, 400, { error: 'Invalid request' })
  }

  // The server, not the browser, decides model and limits.
  const payload = kind === 'chat'
    ? { model: env.OPENROUTER_MODEL || DEFAULT_CHAT_MODEL, messages, temperature: 0.5, max_tokens: 1200, stream: true }
    : { model: CLASSIFIER_MODEL, messages, temperature: 0, max_tokens: 10 }

  const abort = new AbortController()
  res.on('close', () => abort.abort())

  let upstream
  try {
    upstream = await fetch(UPSTREAM, {
      method: 'POST',
      signal: abort.signal,
      headers: {
        Authorization: `Bearer ${key}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': env.SITE_URL || 'https://vaibhavos.indevs.in',
        'X-Title': 'RepoLens AI Portfolio',
      },
      body: JSON.stringify(payload),
    })
  } catch {
    return send(res, 502, { error: 'Could not reach the AI service.' })
  }

  if (!upstream.ok) {
    // never forward upstream details (they can mention the key or account)
    return send(res, upstream.status === 429 ? 429 : 502, {
      error: upstream.status === 429 ? 'The AI service is busy. Please try again shortly.' : 'The AI service returned an error.',
    })
  }

  res.statusCode = 200
  res.setHeader('Content-Type', upstream.headers.get('content-type') || 'application/json')
  res.setHeader('Cache-Control', 'no-store')
  Readable.fromWeb(upstream.body).pipe(res)
}
