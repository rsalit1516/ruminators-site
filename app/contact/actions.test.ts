import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { sendContactMessage } from '@/app/contact/actions'
import { HONEYPOT_FIELD, TURNSTILE_FIELD } from '@/lib/contact/form'

const TURNSTILE_HOST = 'https://challenges.cloudflare.com'
const RESEND_URL = 'https://api.resend.com/emails'

let turnstileOk = true
let resendStatus = 200
const fetchMock = vi.fn(async (url: string, init: RequestInit) => {
  void init
  return url.startsWith(TURNSTILE_HOST)
    ? Response.json({ success: turnstileOk })
    : Response.json({ id: '1' }, { status: resendStatus })
})

const resendCalls = () => fetchMock.mock.calls.filter(([url]) => url === RESEND_URL)

function submit(fields: Record<string, string> = {}) {
  const formData = new FormData()
  const all = { name: 'Ann', email: 'ann@example.com', message: 'Play my party', [TURNSTILE_FIELD]: 'token', ...fields }
  for (const [key, value] of Object.entries(all)) formData.set(key, value)
  return sendContactMessage({ status: 'idle' }, formData)
}

beforeEach(() => {
  turnstileOk = true
  resendStatus = 200
  fetchMock.mockClear()
  vi.stubGlobal('fetch', fetchMock)
  vi.stubEnv('RESEND_API_KEY', 'key')
  vi.stubEnv('TURNSTILE_SECRET_KEY', 'secret')
  vi.stubEnv('CONTACT_RECIPIENTS', 'a@example.com,b@example.com')
  vi.spyOn(console, 'error').mockImplementation(() => {})
  vi.spyOn(console, 'warn').mockImplementation(() => {})
})
afterEach(() => {
  vi.unstubAllGlobals()
  vi.unstubAllEnvs()
  vi.restoreAllMocks()
})

describe('sendContactMessage', () => {
  it('sends a valid message to every recipient', async () => {
    expect(await submit()).toEqual({ status: 'success' })
    expect(resendCalls()).toHaveLength(1)
    expect(JSON.parse(String(resendCalls()[0][1].body)).to).toEqual(['a@example.com', 'b@example.com'])
  })

  it('returns field errors and what was typed, without calling anyone', async () => {
    const state = await submit({ email: 'nope', message: '' })
    expect(state).toMatchObject({
      status: 'error',
      fieldErrors: { email: expect.any(String), message: expect.any(String), name: undefined },
      values: { name: 'Ann', email: 'nope', message: '' },
    })
    expect(fetchMock).not.toHaveBeenCalled()
  })

  it('pretends to succeed when the honeypot is filled, and sends nothing', async () => {
    expect(await submit({ [HONEYPOT_FIELD]: 'buy now' })).toEqual({ status: 'success' })
    expect(fetchMock).not.toHaveBeenCalled()
  })

  it('sends nothing when Turnstile fails', async () => {
    turnstileOk = false
    expect(await submit()).toMatchObject({ status: 'error', values: { message: 'Play my party' } })
    expect(resendCalls()).toHaveLength(0)
  })

  it('reports an error when Resend refuses', async () => {
    resendStatus = 500
    expect(await submit()).toMatchObject({ status: 'error', values: { message: 'Play my party' } })
  })

  it('reports an error when the settings are missing', async () => {
    vi.stubEnv('RESEND_API_KEY', '')
    expect(await submit()).toMatchObject({ status: 'error' })
    expect(fetchMock).not.toHaveBeenCalled()
  })
})
