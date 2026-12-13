'use server'

import { z } from 'zod'
import { HONEYPOT_FIELD, TURNSTILE_FIELD, type ContactFormState } from '@/lib/contact/form'
import { contactMessageSchema, getContactConfig, sendContactEmail, verifyTurnstile } from '@/lib/contact/server'

const SEND_FAILED = 'Your message didn’t go through. Try again in a few minutes, or message us on Facebook or Instagram.'

function text(formData: FormData, field: string): string {
  const value = formData.get(field)
  return typeof value === 'string' ? value : ''
}

export async function sendContactMessage(_prev: ContactFormState, formData: FormData): Promise<ContactFormState> {
  // Look like a success so a bot has nothing to learn from.
  if (text(formData, HONEYPOT_FIELD)) return { status: 'success' }

  const values = { name: text(formData, 'name'), email: text(formData, 'email'), message: text(formData, 'message') }
  const parsed = contactMessageSchema.safeParse(values)
  if (!parsed.success) {
    const { fieldErrors } = z.flattenError(parsed.error)
    return {
      status: 'error',
      message: 'Check the highlighted fields and send it again.',
      fieldErrors: {
        name: fieldErrors.name?.[0],
        email: fieldErrors.email?.[0],
        message: fieldErrors.message?.[0],
      },
      values,
    }
  }

  const config = getContactConfig()
  if (!config) return { status: 'error', message: SEND_FAILED, values }

  if (!(await verifyTurnstile(text(formData, TURNSTILE_FIELD), config.turnstileSecret))) {
    return {
      status: 'error',
      message: 'We couldn’t confirm you’re not a robot. Wait for the check above the button to finish, then send again.',
      values,
    }
  }

  const sent = await sendContactEmail(parsed.data, config)
  return sent ? { status: 'success' } : { status: 'error', message: SEND_FAILED, values }
}
