'use client'

import { useActionState, useEffect, useRef, type ComponentProps } from 'react'
import { sendContactMessage } from '@/app/contact/actions'
import { Turnstile } from '@/components/contact/turnstile'
import { Button } from '@/components/ui/button'
import { CONTACT_LIMITS, HONEYPOT_FIELD, type ContactField, type ContactFormState } from '@/lib/contact/form'
import { cn } from '@/lib/utils'

const INITIAL: ContactFormState = { status: 'idle' }

const CONTROL =
  'w-full rounded-lg border border-subtle-foreground bg-background px-3.5 py-2.5 text-base text-foreground aria-invalid:border-destructive'

type FieldProps = {
  name: ContactField
  label: string
  optional?: boolean
  error?: string
} & Pick<ComponentProps<'input'>, 'type' | 'autoComplete' | 'required' | 'defaultValue'>

function Field({ name, label, optional, error, type = 'text', ...control }: FieldProps) {
  const id = `contact-${name}`
  const shared = {
    id,
    name,
    maxLength: CONTACT_LIMITS[name],
    'aria-invalid': error ? true : undefined,
    'aria-describedby': error ? `${id}-error` : undefined,
    ...control,
  }
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="font-semibold">
        {label}
        {optional && <span className="font-normal text-muted-foreground"> (optional)</span>}
      </label>
      {name === 'message' ? (
        <textarea {...shared} rows={6} className={cn(CONTROL, 'resize-y')} />
      ) : (
        <input {...shared} type={type} className={cn(CONTROL, 'min-h-12')} />
      )}
      {error && (
        <p id={`${id}-error`} className="m-0 text-[15px] text-destructive">
          {error}
        </p>
      )}
    </div>
  )
}

export function ContactForm({ turnstileSiteKey }: { turnstileSiteKey: string }) {
  const [state, formAction, pending] = useActionState(sendContactMessage, INITIAL)
  const successRef = useRef<HTMLDivElement>(null)

  // The form is replaced by the confirmation, so move focus there instead of losing it.
  useEffect(() => {
    if (state.status === 'success') successRef.current?.focus()
  }, [state])

  if (state.status === 'success') {
    return (
      <div ref={successRef} role="status" tabIndex={-1} className="flex flex-col gap-2 outline-none">
        <p className="m-0 font-display text-[28px] leading-[1.15] font-medium italic">Got it. Thanks for writing!</p>
        <p className="m-0 text-[17px] text-muted-foreground">We’ll mull it over and write back to your email.</p>
      </div>
    )
  }

  const error = state.status === 'error' ? state : undefined
  return (
    <form action={formAction} className="flex flex-col gap-5">
      <Field name="name" label="Name" optional autoComplete="name" defaultValue={error?.values.name} error={error?.fieldErrors?.name} />
      <Field name="email" label="Email" type="email" required autoComplete="email" defaultValue={error?.values.email} error={error?.fieldErrors?.email} />
      <Field name="message" label="Message" required defaultValue={error?.values.message} error={error?.fieldErrors?.message} />
      <div aria-hidden="true" className="absolute -left-[9999px]">
        <label>
          Leave this empty
          <input type="text" name={HONEYPOT_FIELD} tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <Turnstile siteKey={turnstileSiteKey} resetKey={state} />
      {error && !pending && (
        <p role="alert" className="m-0 text-destructive">
          {error.message}
        </p>
      )}
      <Button type="submit" size="lg" disabled={pending} className="self-start">
        {pending ? 'Sending…' : 'Send message'}
      </Button>
    </form>
  )
}
