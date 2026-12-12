import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { SiteNav } from '@/components/layout/site-nav'
import { navItems } from '@/lib/site'

const pathname = vi.hoisted(() => ({ current: '/' }))
vi.mock('next/navigation', () => ({ usePathname: () => pathname.current }))

function renderNav() {
  render(<SiteNav items={navItems} />)
  return {
    toggle: screen.getByRole('button', { name: 'Menu' }),
    list: screen.getByRole('list'),
  }
}

describe('SiteNav', () => {
  beforeEach(() => {
    pathname.current = '/'
  })

  it('renders every nav item as a link', () => {
    renderNav()
    for (const item of navItems) {
      expect(screen.getByRole('link', { name: item.label })).toHaveAttribute('href', item.href)
    }
  })

  it('marks the current section with aria-current', () => {
    pathname.current = '/events'
    renderNav()
    expect(screen.getByRole('link', { name: 'Events' })).toHaveAttribute('aria-current', 'page')
    expect(screen.getByRole('link', { name: 'Home' })).not.toHaveAttribute('aria-current')
  })

  it('starts with the mobile menu closed and toggles it open and shut', async () => {
    const user = userEvent.setup()
    const { toggle, list } = renderNav()
    expect(toggle).toHaveAttribute('aria-expanded', 'false')
    expect(toggle).toHaveAttribute('aria-controls', list.id)
    expect(list).toHaveAttribute('data-state', 'closed')

    await user.click(toggle)
    expect(toggle).toHaveAttribute('aria-expanded', 'true')
    expect(list).toHaveAttribute('data-state', 'open')

    await user.click(toggle)
    expect(toggle).toHaveAttribute('aria-expanded', 'false')
    expect(list).toHaveAttribute('data-state', 'closed')
  })

  it('closes on Escape and returns focus to the toggle', async () => {
    const user = userEvent.setup()
    const { toggle, list } = renderNav()
    await user.click(toggle)
    await user.tab()
    expect(screen.getByRole('link', { name: 'Home' })).toHaveFocus()

    await user.keyboard('{Escape}')
    expect(list).toHaveAttribute('data-state', 'closed')
    expect(toggle).toHaveFocus()
  })

  it('closes when a link is chosen', async () => {
    const user = userEvent.setup()
    const { toggle, list } = renderNav()
    await user.click(toggle)
    await user.click(screen.getByRole('link', { name: 'Music' }))
    expect(list).toHaveAttribute('data-state', 'closed')
  })
})
