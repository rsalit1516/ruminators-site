import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { CONTACT_LIMITS } from '@/lib/contact/form'
import { contactMessageSchema, getContactConfig, sendContactEmail, verifyTurnstile } from '@/lib/contact/server'

const fetchMock = vi.fn()

beforeEach(() => {
  fetchMock.mockReset()
  vi.stubGlobal('fetch', fetchMock)
  vi.spyOn(console, 'error').mockImplementation(() => {})
  vi.spyOn(console, 'warn').mockImplementation(() => {})
})
afterEach(() => {
  vi.unstubAllGlobals()
  vi.restoreAllMocks()
})

const sentBody = () => JSON.parse(fetchMock.mock.calls[0][1].body)

describe('contactMessageSchema', () => {
  const valid = { name: 'Ann', email: 'ann@example.com', message: 'Hi' }

  it('trims values and allows an empty name', () => {
    expect(contactMessageSchema.parse({ name: ' ', email: ' ann@example.com ', message: ' Hi ' })).toEqual({
      ...valid,
      name: '',
    })
  })

  it('puts the name on one line', () => {
    expect(contactMessageSchema.parse({ ...valid, name: 'Ann\r\nBcc: x' }).name).toBe('Ann Bcc: x')
  })

  it.each([
    ['a missing email', { email: '' }],
    ['a bad email', { email: 'ann' }],
    ['an empty message', { message: '  ' }],
    ['a long name', { name: 'a'.repeat(CONTACT_LIMITS.name + 1) }],
    ['a long message', { message: 'a'.repeat(CONTACT_LIMITS.message + 1) }],
  ])('rejects %s', (_, change) => {
    expect(contactMessageSchema.safeParse({ ...valid, ...change }).success).toBe(false)
  })
})

describe('getContactConfig', () => {
  const env = { RESEND_API_KEY: 'k', TURNSTILE_SECRET_KEY: 's', CONTACT_RECIPIENTS: ' a@example.com, ,b@example.com ' }

  it('splits the recipients and defaults to the test sender', () => {
    expect(getContactConfig(env)).toEqual({
      resendApiKey: 'k',
      turnstileSecret: 's',
      recipients: ['a@example.com', 'b@example.com'],
      from: expect.stringContaining('onboarding@resend.dev'),
    })
  })

  it('uses CONTACT_FROM when set', () => {
    expect(getContactConfig({ ...env, CONTACT_FROM: 'Band <x@example.com>' })?.from).toBe('Band <x@example.com>')
  })

  it.each(Object.keys(env))('returns null and logs the name when %s is missing', (key) => {
    expect(getContactConfig({ ...env, [key]: ' ' })).toBeNull()
    expect(console.error).toHaveBeenCalledWith(expect.stringContaining(key))
  })
})

describe('verifyTurnstile', () => {
  it('accepts a token Cloudflare confirms', async () => {
    fetchMock.mockResolvedValue(Response.json({ success: true }))
    expect(await verifyTurnstile('token', 'secret')).toBe(true)
    expect(sentBody()).toEqual({ secret: 'secret', response: 'token' })
  })

  it('rejects a missing token without calling Cloudflare', async () => {
    expect(await verifyTurnstile('', 'secret')).toBe(false)
    expect(fetchMock).not.toHaveBeenCalled()
  })

  it('rejects a refused token, and anything it cannot check', async () => {
    fetchMock.mockResolvedValueOnce(Response.json({ success: false, 'error-codes': ['timeout-or-duplicate'] }))
    expect(await verifyTurnstile('token', 'secret')).toBe(false)
    fetchMock.mockRejectedValueOnce(new Error('offline'))
    expect(await verifyTurnstile('token', 'secret')).toBe(false)
  })
})

describe('sendContactEmail', () => {
  const config = { resendApiKey: 'key', turnstileSecret: 's', recipients: ['a@example.com', 'b@example.com'], from: 'Site <s@example.com>' }
  const message = { name: 'Ann', email: 'ann@example.com', message: 'Play my party' }

  it('emails every recipient with replies going to the sender', async () => {
    fetchMock.mockResolvedValue(Response.json({ id: '1' }))
    expect(await sendContactEmail(message, config)).toBe(true)
    expect(fetchMock.mock.calls[0][0]).toBe('https://api.resend.com/emails')
    expect(fetchMock.mock.calls[0][1].headers.Authorization).toBe('Bearer key')
    expect(sentBody()).toEqual({
      from: 'Site <s@example.com>',
      to: ['a@example.com', 'b@example.com'],
      reply_to: 'ann@example.com',
      subject: 'Website message from Ann',
      text: 'From: Ann <ann@example.com>\n\nPlay my party',
    })
  })

  it('falls back to the email when there is no name', async () => {
    fetchMock.mockResolvedValue(Response.json({ id: '1' }))
    await sendContactEmail({ ...message, name: '' }, config)
    expect(sentBody()).toMatchObject({
      subject: 'Website message from ann@example.com',
      text: 'From: ann@example.com\n\nPlay my party',
    })
  })

  it('reports failure without logging Resend’s message, which can hold an address', async () => {
    fetchMock.mockResolvedValueOnce(
      Response.json({ name: 'validation_error', message: 'only owner@example.com' }, { status: 403 }),
    )
    expect(await sendContactEmail(message, config)).toBe(false)
    expect(console.error).toHaveBeenCalledWith('Resend refused a contact message: 403 validation_error')
    fetchMock.mockRejectedValueOnce(new Error('offline'))
    expect(await sendContactEmail(message, config)).toBe(false)
  })
})
