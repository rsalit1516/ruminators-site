import { z } from 'zod'
import { CONTACT_LIMITS } from '@/lib/contact/form'

type Env = Record<string, string | undefined>

const TIMEOUT_MS = 10_000
// Resend's shared test sender. It only delivers to the Resend account owner's own address.
const TEST_SENDER = 'The Ruminators website <onboarding@resend.dev>'

export const contactMessageSchema = z.object({
  name: z
    .string()
    .transform((s) => s.replace(/\s+/g, ' ').trim())
    .pipe(z.string().max(CONTACT_LIMITS.name, `Keep your name under ${CONTACT_LIMITS.name} characters.`)),
  email: z
    .string()
    .trim()
    .min(1, 'Enter your email so we can write back.')
    .max(CONTACT_LIMITS.email, 'That email address is too long.')
    .pipe(z.email('Enter an email address like name@example.com.')),
  message: z
    .string()
    .trim()
    .min(1, 'Write us a message.')
    .max(CONTACT_LIMITS.message, `Keep your message under ${CONTACT_LIMITS.message} characters.`),
})

export type ContactMessage = z.output<typeof contactMessageSchema>

export type ContactConfig = {
  resendApiKey: string
  turnstileSecret: string
  recipients: string[]
  from: string
}

/** Reads the app settings; returns null and logs which are missing if the form can't work. */
export function getContactConfig(env: Env = process.env): ContactConfig | null {
  const resendApiKey = env.RESEND_API_KEY?.trim() ?? ''
  const turnstileSecret = env.TURNSTILE_SECRET_KEY?.trim() ?? ''
  const recipients = (env.CONTACT_RECIPIENTS ?? '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean)
  const missing = [
    !resendApiKey && 'RESEND_API_KEY',
    !turnstileSecret && 'TURNSTILE_SECRET_KEY',
    recipients.length === 0 && 'CONTACT_RECIPIENTS',
  ].filter(Boolean)
  if (missing.length > 0) {
    console.error(`Contact form is not configured: missing ${missing.join(', ')}`)
    return null
  }
  return { resendApiKey, turnstileSecret, recipients, from: env.CONTACT_FROM?.trim() || TEST_SENDER }
}

/** True only when Cloudflare confirms the token; any failure to check counts as false. */
export async function verifyTurnstile(token: string, secret: string): Promise<boolean> {
  if (!token) return false
  try {
    const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ secret, response: token }),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    })
    const result: { success?: boolean; 'error-codes'?: string[] } = await res.json()
    if (result.success === true) return true
    console.warn('Turnstile rejected a contact message:', result['error-codes'])
    return false
  } catch (error) {
    console.error('Turnstile check failed:', error)
    return false
  }
}

/** Sends one plain-text email to every recipient. Replying goes to the person who wrote. */
export async function sendContactEmail(message: ContactMessage, config: ContactConfig): Promise<boolean> {
  const { name, email, message: text } = message
  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${config.resendApiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: config.from,
        to: config.recipients,
        reply_to: email,
        subject: `Website message from ${name || email}`,
        text: `From: ${name ? `${name} <${email}>` : email}\n\n${text}`,
      }),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    })
    if (res.ok) return true
    // Resend's error message can contain an email address, so log only its type.
    const body: { name?: string } = await res.json().catch(() => ({}))
    console.error(`Resend refused a contact message: ${res.status} ${body.name ?? ''}`)
    return false
  } catch (error) {
    console.error('Sending a contact message failed:', error)
    return false
  }
}
