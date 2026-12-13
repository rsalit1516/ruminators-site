// Shared by the form (browser) and the Server Action. Keep zod and secrets out of this file.

export const CONTACT_LIMITS = { name: 100, email: 254, message: 5000 }

/** Hidden from people; only bots fill it in. Not a name browsers autofill. */
export const HONEYPOT_FIELD = 'topic'

/** The hidden input Turnstile adds to the form. */
export const TURNSTILE_FIELD = 'cf-turnstile-response'

export type ContactField = 'name' | 'email' | 'message'

export type ContactFormState =
  | { status: 'idle' | 'success' }
  | {
      status: 'error'
      message: string
      fieldErrors?: Partial<Record<ContactField, string>>
      /** What was typed, so a failed submit doesn't empty the form. */
      values: Record<ContactField, string>
    }
