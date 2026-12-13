import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { ContactForm } from '@/components/contact/contact-form'
import type { ContactFormState } from '@/lib/contact/form'

const action = vi.hoisted(() => vi.fn())
vi.mock('@/app/contact/actions', () => ({ sendContactMessage: action }))
vi.mock('@/components/contact/turnstile', () => ({ Turnstile: () => null }))

async function fillAndSend() {
  const user = userEvent.setup()
  render(<ContactForm turnstileSiteKey="key" />)
  await user.type(screen.getByLabelText('Email'), 'ann@example.com')
  await user.type(screen.getByLabelText('Message'), 'Play my party')
  await user.click(screen.getByRole('button', { name: 'Send message' }))
}

describe('ContactForm', () => {
  beforeEach(() => action.mockReset())

  it('disables the button while sending, then confirms and moves focus there', async () => {
    let finish: (state: ContactFormState) => void = () => {}
    action.mockReturnValue(new Promise<ContactFormState>((resolve) => (finish = resolve)))
    await fillAndSend()
    expect(screen.getByRole('button', { name: 'Sending…' })).toBeDisabled()
    finish({ status: 'success' })
    expect(await screen.findByRole('status')).toHaveFocus()
    expect(screen.queryByLabelText('Message')).not.toBeInTheDocument()
  })

  it('shows errors next to their fields and keeps what was typed', async () => {
    action.mockResolvedValue({
      status: 'error',
      message: 'Check the highlighted fields.',
      fieldErrors: { email: 'Bad email.' },
      values: { name: '', email: 'ann@example.com', message: 'Play my party' },
    } satisfies ContactFormState)
    await fillAndSend()
    expect(await screen.findByRole('alert')).toHaveTextContent('Check the highlighted fields.')
    expect(screen.getByLabelText('Email')).toBeInvalid()
    expect(screen.getByLabelText('Email')).toHaveAccessibleDescription('Bad email.')
    expect(screen.getByLabelText('Message')).toHaveValue('Play my party')
  })
})
