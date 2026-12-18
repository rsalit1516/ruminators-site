import { act, render } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { Turnstile } from '@/components/contact/turnstile'

const script = vi.hoisted(() => ({ onReady: () => {} }))
vi.mock('next/script', () => ({
  default: ({ onReady }: { onReady: () => void }) => {
    script.onReady = onReady
    return null
  },
}))

describe('Turnstile', () => {
  const api = { render: vi.fn(), remove: vi.fn() }

  beforeEach(() => {
    let n = 0
    api.render.mockReset().mockImplementation(() => `widget-${++n}`)
    api.remove.mockReset()
    window.turnstile = api
  })
  afterEach(() => {
    delete window.turnstile
  })

  it('waits for the script, then swaps in a fresh widget when resetKey changes', () => {
    const { rerender, unmount } = render(<Turnstile siteKey="key" resetKey={1} />)
    expect(api.render).not.toHaveBeenCalled()
    act(() => script.onReady())
    expect(api.render).toHaveBeenCalledTimes(1)
    expect(api.render.mock.calls[0][1]).toMatchObject({ sitekey: 'key' })
    rerender(<Turnstile siteKey="key" resetKey={2} />)
    expect(api.remove).toHaveBeenCalledWith('widget-1')
    expect(api.render).toHaveBeenCalledTimes(2)
    unmount()
    expect(api.remove).toHaveBeenLastCalledWith('widget-2')
  })
})
